export interface UserProfile {
  weight: string;
  height: string;
  age: string;
  gender: string;
  goal: string;
  training: string;
  fitnessLevel: string;
  activityLevel: string;
  activityMultiplier: string;
  equipment: string;
  workoutTime: string;
  focus: string;
}

export interface MacroTargets {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

// Calculate BMR using Mifflin-St Jeor Equation
const calculateBMR = (weight: number, heightStr: string, age: number, gender: string): number => {
  // Parse height properly
  const heightCm = parseHeightToCm(heightStr);
  // Assume weight is in lbs, convert to kg
  const weightKg = weight * 0.453592;
  
  if (gender.toLowerCase() === 'male') {
    return 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else {
    return 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  }
};

// Parse height string like "5'9" to cm
const parseHeightToCm = (height: string): number => {
  const match = height.match(/(\d+)'(\d+)?/);
  if (match) {
    const feet = parseInt(match[1]);
    const inches = parseInt(match[2] || '0');
    return (feet * 12 + inches) * 2.54;
  }
  // Fallback: assume it's already in cm or inches
  const num = parseInt(height);
  return num > 100 ? num : num * 2.54;
};

// Calculate TDEE (Total Daily Energy Expenditure)
const calculateTDEE = (bmr: number, activityMultiplier: number): number => {
  return bmr * activityMultiplier;
};

// Adjust calories based on goal
const adjustCaloriesForGoal = (tdee: number, goal: string): number => {
  switch (goal.toLowerCase()) {
    case 'lose':
      return tdee - 500; // 500 calorie deficit for 1lb/week loss
    case 'gain':
      return tdee + 300; // 300 calorie surplus for lean gains
    default:
      return tdee; // Maintenance
  }
};

// Calculate macro distribution
const calculateMacros = (calories: number, weight: number, goal: string, fitnessLevel: string, focus: string): MacroTargets => {
  // Simple rule: 1g protein per pound of bodyweight regardless of goal
  const protein = Math.round(weight); // 1g per lb
  const proteinCalories = protein * 4;
  
  // Calculate fat calories (25-30% based on goal)
  const fatPercentage = goal === 'lose' ? 0.25 : 0.30;
  const fatCalories = Math.round(calories * fatPercentage);
  const fats = Math.round(fatCalories / 9); // 9 calories per gram
  
  // Remaining calories from carbs
  const remainingCalories = calories - proteinCalories - fatCalories;
  const carbs = Math.max(0, Math.round(remainingCalories / 4)); // Ensure non-negative
  
  return {
    calories,
    protein,
    carbs,
    fats
  };
};

export const calculatePersonalizedMacros = (userProfile: UserProfile): MacroTargets => {
  const weight = parseFloat(userProfile.weight);
  const age = parseInt(userProfile.age);
  const activityMultiplier = parseFloat(userProfile.activityMultiplier);
  
  // Calculate BMR
  const bmr = calculateBMR(weight, userProfile.height, age, userProfile.gender);
  
  // Calculate TDEE
  const tdee = calculateTDEE(bmr, activityMultiplier);
  
  // Adjust for goal
  const targetCalories = adjustCaloriesForGoal(tdee, userProfile.goal);
  
  // Calculate macro distribution
  const macros = calculateMacros(
    targetCalories,
    weight,
    userProfile.goal,
    userProfile.fitnessLevel,
    userProfile.focus
  );
  
  return macros;
};

// Generate AI-powered macro recommendations
export const generateAIMacroRecommendations = async (userProfile: UserProfile): Promise<string> => {
  const macros = calculatePersonalizedMacros(userProfile);
  
  const recommendations = `
Based on your profile:
- Goal: ${userProfile.goal === 'lose' ? 'Weight Loss' : 'Weight Gain'}
- Activity Level: ${userProfile.activityLevel}
- Fitness Level: ${userProfile.fitnessLevel}

Your personalized macro targets:
- Calories: ${macros.calories}
- Protein: ${macros.protein}g (${Math.round((macros.protein * 4 / macros.calories) * 100)}%)
- Carbs: ${macros.carbs}g (${Math.round((macros.carbs * 4 / macros.calories) * 100)}%)
- Fats: ${macros.fats}g (${Math.round((macros.fats * 9 / macros.calories) * 100)}%)

Tips for success:
${userProfile.goal === 'lose' 
  ? '• Focus on high-protein foods to maintain muscle\n• Time carbs around workouts\n• Include healthy fats for satiety'
  : '• Eat protein every 3-4 hours\n• Include complex carbs for energy\n• Don\'t fear healthy fats for hormone production'
}
  `.trim();
  
  return recommendations;
};
