import { useQuery } from '@tanstack/react-query';
import { calculatePersonalizedMacros, UserProfile } from '@/services/macroCalculator';

interface MacroData {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

interface MacroTargets {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export const useMacros = () => {
  // Get current macro intake from meals
  const { data: current = { calories: 0, protein: 0, carbs: 0, fats: 0 } } = useQuery({
    queryKey: ['current-macros'],
    queryFn: () => {
      const meals = JSON.parse(localStorage.getItem('fitness_meals') || '[]');
      return meals.reduce((total: MacroData, meal: any) => ({
        calories: total.calories + (meal.calories || 0),
        protein: total.protein + (meal.protein || 0),
        carbs: total.carbs + (meal.carbs || 0),
        fats: total.fats + (meal.fats || 0),
      }), { calories: 0, protein: 0, carbs: 0, fats: 0 });
    },
  });

  // Get personalized macro targets based on user profile
  const { data: targets = { calories: 2000, protein: 150, carbs: 200, fats: 67 } } = useQuery({
    queryKey: ['macro-targets'],
    queryFn: () => {
      const userDataStr = localStorage.getItem('user_data');
      if (!userDataStr) {
        // Return default targets if no user data
        return { calories: 2000, protein: 150, carbs: 200, fats: 67 };
      }

      try {
        const userData = JSON.parse(userDataStr) as UserProfile;
        const personalizedMacros = calculatePersonalizedMacros(userData);
        
        // Store calculated macros for future reference
        localStorage.setItem('macro_targets', JSON.stringify(personalizedMacros));
        
        return personalizedMacros;
      } catch (error) {
        console.error('Error calculating personalized macros:', error);
        return { calories: 2000, protein: 150, carbs: 200, fats: 67 };
      }
    },
  });

  return { current, targets };
};
