import { useState, useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { analyzeMealPhoto, MealAnalysis, Meal } from '@/services/api';
import { saveMeal, getMeals, getTodaysMeals, deleteMeal, generateId } from '@/services/storage';
import { toast } from 'sonner';

export const useMeals = () => {
  const queryClient = useQueryClient();

  // Get all meals
  const { data: meals = [], isLoading } = useQuery({
    queryKey: ['meals'],
    queryFn: getMeals,
  });

  // Get today's meals
  const { data: todaysMeals = [] } = useQuery({
    queryKey: ['todaysMeals'],
    queryFn: getTodaysMeals,
  });

  // Add meal mutation
  const addMealMutation = useMutation({
    mutationFn: async (imageFile: File) => {
      const analysis = await analyzeMealPhoto(imageFile);
      
      // Create image URL for display
      const imageUrl = URL.createObjectURL(imageFile);
      
      const meal: Meal = {
        id: generateId(),
        name: analysis.name,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        image: imageUrl,
        calories: analysis.calories,
        protein: analysis.protein,
        carbs: analysis.carbs,
        fats: analysis.fats,
        createdAt: new Date().toISOString(),
      };

      saveMeal(meal);
      return meal;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meals'] });
      queryClient.invalidateQueries({ queryKey: ['todaysMeals'] });
      toast.success('Meal analyzed and added successfully!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to analyze meal');
    },
  });

  // Delete meal mutation
  const deleteMealMutation = useMutation({
    mutationFn: deleteMeal,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meals'] });
      queryClient.invalidateQueries({ queryKey: ['todaysMeals'] });
      toast.success('Meal deleted');
    },
  });

  return {
    meals,
    todaysMeals,
    isLoading,
    addMeal: addMealMutation.mutate,
    deleteMeal: deleteMealMutation.mutate,
    isAddingMeal: addMealMutation.isPending,
  };
};
