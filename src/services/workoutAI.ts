import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});

export interface UserProfile {
  goal: string;
  training: string;
  weight: string;
  height: string;
  age: string;
  gender: string;
  fitnessLevel: string;
  activityLevel: string;
  activityMultiplier: string;
  equipment: string;
  workoutTime: string;
  focus: string;
}

export interface WorkoutPlan {
  name: string;
  duration: number;
  muscleGroup: string;
  exercises: Exercise[];
  description: string;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  restTime: string;
  instructions: string;
  rpe?: string;
}

export const generateWorkoutPlan = async (userProfile: UserProfile): Promise<WorkoutPlan> => {
  // Add randomization to ensure different workouts each time
  const randomSeed = Math.random().toString(36).substring(7);
  const timestamp = Date.now();
  
  const prompt = `Create a UNIQUE and VARIED personalized workout plan for a user. Use this random seed for variation: ${randomSeed}-${timestamp}

USER PROFILE:
- Primary Goal: ${userProfile.goal === 'lose' ? 'Weight Loss' : 'Weight Gain'}
- Training Frequency: ${userProfile.training}
- Fitness Level: ${userProfile.fitnessLevel} (${userProfile.fitnessLevel === 'beginner' ? '0-6 months' : userProfile.fitnessLevel === 'intermediate' ? '6 months - 2 years' : '2+ years'} experience)
- Activity Level: ${userProfile.activityLevel}
- Available Equipment: ${userProfile.equipment}
- Preferred Workout Duration: ${userProfile.workoutTime}
- Primary Focus: ${userProfile.focus}
- Demographics: ${userProfile.age} year old ${userProfile.gender}, ${userProfile.weight}lbs, ${userProfile.height}

REQUIREMENTS:
- Design a workout that matches their ${userProfile.fitnessLevel} fitness level
- Use only ${userProfile.equipment} equipment
- Keep workout to approximately ${userProfile.workoutTime?.replace('min', ' minutes')}
- Focus on ${userProfile.focus} as the primary training outcome
- Consider their ${userProfile.goal} goal in exercise selection and intensity
- IMPORTANT: Generate DIFFERENT exercises each time - vary rep ranges, exercise selection, and order
- Include exercise variations and alternatives to keep workouts fresh
- CRITICAL: For ALL exercises use this format: 1 warm-up set + 2 working sets to complete failure
- Rest periods: 1-2 minutes between sets
- RPE 10 (complete failure) for all working sets

CRITICAL MUSCLE GROUP TARGETING:
- If focus is "Push": ONLY include chest, shoulders, and triceps exercises (bench press, push-ups, shoulder press, dips, tricep extensions, etc.)
- If focus is "Pull": ONLY include back and biceps exercises (pull-ups, rows, lat pulldowns, bicep curls, face pulls, etc.)
- If focus is "Legs": ONLY include lower body exercises (squats, lunges, deadlifts, leg press, calf raises, etc.)
- If focus is "Upper Body": Mix of push and pull exercises for upper body only
- If focus is "Lower Body": Only lower body and leg exercises
- If focus is "Full Body": Include exercises from all major muscle groups

Generate a single workout session. Return a JSON object with this exact structure:
{
  "name": "Workout name",
  "duration": ${userProfile.workoutTime?.replace('min', '') || '45'},
  "muscleGroup": "Target muscle groups",
  "description": "Brief description of the workout approach",
  "exercises": [
    {
      "name": "Exercise name",
      "sets": 3,
      "reps": "1 warmup + 2 to failure",
      "restTime": "1-2 minutes",
      "instructions": "Start with warmup set at 50% weight, then 2 working sets to complete failure",
      "rpe": "RPE 10"
    }
  ]
}

Include 4-7 exercises appropriate for their level. For beginners, focus on compound movements and proper form. For advanced, include more complex variations and techniques.`;

    try {
    const response = await openai.chat.completions.create({
      model: "gpt-4-vision-preview",
      messages: [
        {
          role: "system",
          content: "You are a certified personal trainer and fitness expert. Generate safe, effective workout plans based on user profiles. Always return valid JSON only. IMPORTANT: Create different and varied workouts each time - never repeat the same exercises or patterns."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.9  // Increased temperature for more variation
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No workout plan generated');
    }

    // Parse the JSON response
    const workoutPlan = JSON.parse(content) as WorkoutPlan;
    return workoutPlan;
  } catch (error) {
    console.error('Error generating workout plan:', error);
    // Throw error instead of returning fallback - force user to regenerate
    throw new Error('Failed to generate AI workout. Please try regenerating your plan.');
  }
};

export const generateWeeklyPlan = async (userProfile: UserProfile): Promise<Record<string, WorkoutPlan>> => {
  // Add randomization to ensure different weekly plans
  const randomSeed = Math.random().toString(36).substring(7);
  
  const workoutSplits = {
    'bodybuilding': ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs'],
    'powerlifting': ['Squat Focus', 'Bench Focus', 'Deadlift Focus', 'Accessory'],
    'crossfit': ['MetCon', 'Strength', 'Gymnastics', 'Mixed Modal'],
    'endurance': ['Base Run', 'Tempo', 'Intervals', 'Recovery'],
    'calisthenics': ['Upper Push', 'Upper Pull', 'Lower', 'Full Body']
  };

  const split = workoutSplits[userProfile.training as keyof typeof workoutSplits] || 
                ['Upper Body', 'Lower Body', 'Full Body', 'Active Recovery'];

  const weeklyPlan: Record<string, WorkoutPlan> = {};
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  for (let i = 0; i < 7; i++) {
    const day = days[i];
    const workoutType = split[i % split.length];
    
    if (i < 5 || (i === 5 && split.length > 5)) { // Weekdays + Saturday if needed
      const dayProfile = {
        ...userProfile,
        focus: workoutType,
        training: `${userProfile.training} - ${workoutType} - ${randomSeed}` // Add randomization
      };
      
      try {
        const plan = await generateWorkoutPlan(dayProfile);
        weeklyPlan[day] = {
          ...plan,
          name: `${workoutType} Day`,
          muscleGroup: workoutType
        };
        // Add delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
      } catch (error) {
        console.error(`Error generating plan for ${day}:`, error);
        // Skip this day if AI generation fails - no fallback
        continue;
      }
    } else {
      // Rest day
      weeklyPlan[day] = {
        name: "Rest Day",
        duration: 0,
        muscleGroup: "Recovery",
        description: "Active recovery - light walking, stretching, or yoga",
        exercises: []
      };
    }
  }

  return weeklyPlan;
};

const createFallbackWorkout = (workoutType: string): WorkoutPlan => {
  const fallbacks: Record<string, WorkoutPlan> = {
    'Push': {
      name: "Push Day",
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
    'Pull': {
      name: "Pull Day", 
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
    'Legs': {
      name: "Leg Day",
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
    'Upper Push': {
      name: "Upper Push Day",
      duration: 45,
      muscleGroup: "Chest, Shoulders, Triceps",
      description: "Upper body pushing movements",
      exercises: [
        { name: "Push-ups", sets: 3, reps: "10-15", restTime: "60s", instructions: "Keep core tight, full range", rpe: "RPE 7-8" },
        { name: "Pike Push-ups", sets: 3, reps: "8-12", restTime: "60s", instructions: "Target shoulders, feet elevated", rpe: "RPE 8" },
        { name: "Diamond Push-ups", sets: 3, reps: "6-10", restTime: "60s", instructions: "Hands in diamond shape, tricep focus", rpe: "RPE 8-9" },
        { name: "Handstand Push-ups", sets: 3, reps: "3-8", restTime: "90s", instructions: "Wall assisted, full range", rpe: "RPE 9" }
      ]
    },
    'Upper Pull': {
      name: "Upper Pull Day",
      duration: 45,
      muscleGroup: "Back, Biceps",
      description: "Upper body pulling movements",
      exercises: [
        { name: "Pull-ups", sets: 3, reps: "5-10", restTime: "90s", instructions: "Full range, squeeze lats", rpe: "RPE 8-9" },
        { name: "Chin-ups", sets: 3, reps: "6-10", restTime: "90s", instructions: "Underhand grip, bicep focus", rpe: "RPE 8" },
        { name: "Inverted Rows", sets: 3, reps: "10-15", restTime: "60s", instructions: "Body straight, pull chest to bar", rpe: "RPE 7-8" },
        { name: "Archer Pull-ups", sets: 3, reps: "3-6 each side", restTime: "90s", instructions: "One arm emphasis, control negative", rpe: "RPE 9" }
      ]
    }
  };
  
  return fallbacks[workoutType] || fallbacks['Push'];
};
