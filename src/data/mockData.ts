// Mock data kept for components that haven't been updated yet
export const mockUser = {
  name: "Alex",
  weight: 165,
  height: "5'9\"",
  goal: "lose" as const,
  trainingStyle: "bodybuilding" as const,
  photo: "/lovable-uploads/dbf89e1d-8187-4cc6-9d19-98a1666b458c.png",
};

export const mockMacros = {
  calories: { current: 0, target: 2500 },
  protein: { current: 0, target: 140 },
  carbs: { current: 0, target: 280 },
  fats: { current: 0, target: 85 },
};

export const mockWorkout = {
  name: "Push Day",
  duration: 45,
  muscleGroup: "Chest, Shoulders, Triceps",
  exercises: [
    { name: "Incline Bench Press", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Start with warmup set at 50% weight, then 2 working sets to complete failure", rpe: "RPE 10" },
    { name: "Incline Dumbbell Press", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "45-degree angle, squeeze chest at top, control negative", rpe: "RPE 10" },
    { name: "Chest Flies", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Wide arc motion, feel stretch in chest, squeeze at top", rpe: "RPE 10" },
    { name: "Tricep Extensions", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Keep elbows stationary, full range of motion", rpe: "RPE 10" },
  ],
};

export const mockWeeklyPlan = {
  monday: { 
    name: "Push Day", 
    type: "Chest, Shoulders, Triceps",
    duration: 45,
    muscleGroup: "Chest, Shoulders, Triceps",
    description: "Upper body pushing movements targeting chest, shoulders, and triceps",
    exercises: [
      { name: "Incline Bench Press", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Start with warmup set at 50% weight, then 2 working sets to complete failure", rpe: "RPE 10" },
      { name: "Incline Dumbbell Press", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "45-degree angle, squeeze chest at top, control negative", rpe: "RPE 10" },
      { name: "Chest Flies", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Wide arc motion, feel stretch in chest, squeeze at top", rpe: "RPE 10" },
      { name: "Tricep Extensions", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Keep elbows stationary, full range of motion", rpe: "RPE 10" },
      { name: "Close Grip Bench Press", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Hands shoulder-width apart, focus on triceps", rpe: "RPE 10" }
    ]
  },
  tuesday: { 
    name: "Pull Day", 
    type: "Back & Biceps",
    duration: 45,
    muscleGroup: "Back, Biceps",
    description: "Upper body pulling movements targeting back and biceps",
    exercises: [
      { name: "Pull-ups", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Start with assisted or band pull-ups for warmup, then 2 sets to complete failure", rpe: "RPE 10" },
      { name: "Barbell Rows", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Pull to lower chest, squeeze shoulder blades, control negative", rpe: "RPE 10" },
      { name: "Lat Pulldowns", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Pull to upper chest, wide grip, feel lat stretch", rpe: "RPE 10" },
      { name: "Face Pulls", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Pull to face level, external rotation, rear delt focus", rpe: "RPE 10" },
      { name: "Bicep Curls", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Control the weight, full range, squeeze at top", rpe: "RPE 10" }
    ]
  },
  wednesday: { 
    name: "Leg Day", 
    type: "Quadriceps, Hamstrings, Glutes",
    duration: 45,
    muscleGroup: "Quadriceps, Hamstrings, Glutes",
    description: "Lower body strength and power targeting all leg muscles",
    exercises: [
      { name: "Squats", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Warmup with bodyweight or light weight, then 2 working sets to complete failure", rpe: "RPE 10" },
      { name: "Romanian Deadlifts", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Hinge at hips, feel hamstring stretch, control negative", rpe: "RPE 10" },
      { name: "Bulgarian Split Squats", sets: 3, reps: "1 warmup + 2 to failure each leg", restTime: "1-2 minutes", instructions: "Step back and down, front leg focus, balance and control", rpe: "RPE 10" },
      { name: "Leg Press", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Full range of motion, control negative, feet shoulder-width", rpe: "RPE 10" },
      { name: "Calf Raises", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Full range, pause at top, feel calf stretch at bottom", rpe: "RPE 10" }
    ]
  },
  thursday: { name: "Rest", type: "Recovery" },
  friday: { 
    name: "Push Day", 
    type: "Chest, Shoulders, Triceps",
    duration: 45,
    muscleGroup: "Chest, Shoulders, Triceps",
    description: "Upper body pushing movements targeting chest, shoulders, and triceps",
    exercises: [
      { name: "Flat Bench Press", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Start with warmup set at 50% weight, then 2 working sets to complete failure", rpe: "RPE 10" },
      { name: "Overhead Press", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Press straight up, engage core, control negative", rpe: "RPE 10" },
      { name: "Dips", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Control the descent, lean forward slightly for chest focus", rpe: "RPE 10" },
      { name: "Lateral Raises", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Raise to shoulder height, control negative, feel shoulder burn", rpe: "RPE 10" },
      { name: "Overhead Tricep Extension", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Keep elbows close to head, full stretch at bottom", rpe: "RPE 10" }
    ]
  },
  saturday: { 
    name: "Pull Day", 
    type: "Back & Biceps",
    duration: 45,
    muscleGroup: "Back, Biceps",
    description: "Upper body pulling movements targeting back and biceps",
    exercises: [
      { name: "Chin-ups", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Underhand grip, focus on biceps, control negative", rpe: "RPE 10" },
      { name: "T-Bar Rows", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Pull to chest, squeeze shoulder blades, feel lat stretch", rpe: "RPE 10" },
      { name: "Cable Rows", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Pull to lower chest, control negative, squeeze back", rpe: "RPE 10" },
      { name: "Reverse Flies", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Rear delt focus, squeeze shoulder blades together", rpe: "RPE 10" },
      { name: "Hammer Curls", sets: 3, reps: "1 warmup + 2 to failure", restTime: "1-2 minutes", instructions: "Neutral grip, control weight, focus on bicep peak", rpe: "RPE 10" }
    ]
  },
  sunday: { name: "Rest", type: "Recovery" },
};