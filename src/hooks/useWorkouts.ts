import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { generateWorkoutPlan, generateWeeklyPlan, WorkoutPlan, UserProfile } from '@/services/workoutAI';

const STORAGE_KEY = 'fitness_workouts';
const USER_PROFILE_KEY = 'user_data';

export const useWorkouts = () => {
  const queryClient = useQueryClient();

  // Get stored workouts (now expects Record<string, WorkoutPlan>)
  const { data: workouts = {}, isLoading } = useQuery({
    queryKey: ['workouts'],
    queryFn: () => {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    },
  });

  // Get today's workout based on current day
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todaysWorkout = workouts[today] || null;

  // Save workouts to localStorage
  const saveWorkouts = (newWorkouts: Record<string, WorkoutPlan>) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newWorkouts));
    queryClient.setQueryData(['workouts'], newWorkouts);
  };

  // Generate AI workout plan
  const generateWorkoutMutation = useMutation({
    mutationFn: async () => {
      const userDataStr = localStorage.getItem(USER_PROFILE_KEY);
      if (!userDataStr) {
        throw new Error('User profile not found. Please complete onboarding first.');
      }

      const userData = JSON.parse(userDataStr) as UserProfile;
      return await generateWorkoutPlan(userData);
    },
    onSuccess: (newWorkout) => {
      const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
      const updatedWorkouts = { ...workouts, [today]: newWorkout };
      saveWorkouts(updatedWorkouts);
    },
  });

  // Generate weekly plan
  const generateWeeklyMutation = useMutation({
    mutationFn: async () => {
      const userDataStr = localStorage.getItem(USER_PROFILE_KEY);
      if (!userDataStr) {
        throw new Error('User profile not found. Please complete onboarding first.');
      }

      const userData = JSON.parse(userDataStr) as UserProfile;
      // Clear existing workouts first to force regeneration
      localStorage.removeItem(STORAGE_KEY);
      queryClient.setQueryData(['workouts'], {});
      return await generateWeeklyPlan(userData);
    },
    onSuccess: (weeklyPlan) => {
      saveWorkouts(weeklyPlan);
    },
  });

  // Force AI workout generation - no mock data fallback
  useEffect(() => {
    const userDataStr = localStorage.getItem(USER_PROFILE_KEY);
    const hasWorkouts = Object.keys(workouts).length > 0;
    
    // Always clear stored workouts to force fresh AI generation
    localStorage.removeItem(STORAGE_KEY);
    queryClient.setQueryData(['workouts'], {});
    
    if (userDataStr && !generateWeeklyMutation.isPending) {
      // Always generate fresh AI workouts based on user profile
      generateWeeklyMutation.mutate();
    }
  }, [generateWeeklyMutation, queryClient]);

  return {
    workouts,
    todaysWorkout,
    isLoading: isLoading || generateWeeklyMutation.isPending,
    generateWorkout: generateWorkoutMutation.mutate,
    generateWeeklyPlan: generateWeeklyMutation.mutate,
    isGenerating: generateWorkoutMutation.isPending || generateWeeklyMutation.isPending,
    error: generateWorkoutMutation.error || generateWeeklyMutation.error,
  };
};
