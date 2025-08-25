import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Check, Clock, Target } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { WorkoutPlan } from "@/services/workoutAI";

export const WorkoutSession = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const workout = location.state?.workout as WorkoutPlan;
  
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<boolean[]>([]);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [sessionComplete, setSessionComplete] = useState(false);

  useEffect(() => {
    if (workout) {
      setCompletedExercises(new Array(workout.exercises.length).fill(false));
    }
  }, [workout]);

  if (!workout) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-6 bg-card border border-border text-center">
          <h3 className="font-semibold text-foreground mb-2">No Workout Selected</h3>
          <p className="text-muted-foreground mb-4">Please select a workout to start your session</p>
          <Button onClick={() => navigate('/workouts')}>
            Back to Workouts
          </Button>
        </Card>
      </div>
    );
  }

  const handleStartWorkout = () => {
    setSessionStarted(true);
  };

  const handleExerciseDone = () => {
    const newCompleted = [...completedExercises];
    newCompleted[currentExerciseIndex] = true;
    setCompletedExercises(newCompleted);

    if (currentExerciseIndex < workout.exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
    } else {
      setSessionComplete(true);
    }
  };

  const handleFinishWorkout = () => {
    // Save workout completion to localStorage
    const completedWorkouts = JSON.parse(localStorage.getItem('completed_workouts') || '[]');
    completedWorkouts.push({
      workout: workout.name,
      date: new Date().toISOString(),
      exercises: workout.exercises.length
    });
    localStorage.setItem('completed_workouts', JSON.stringify(completedWorkouts));
    
    navigate('/workouts');
  };

  const currentExercise = workout.exercises[currentExerciseIndex];
  const progress = ((completedExercises.filter(Boolean).length) / workout.exercises.length) * 100;

  return (
    <div className="min-h-screen bg-gray-900 pb-24 lg:pb-8">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 lg:pt-8 lg:px-0">
        <div className="flex items-center gap-4 mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/workouts')}
            className="p-2 h-auto text-white hover:bg-gray-700"
          >
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-white">{workout.name}</h1>
            <div className="flex items-center gap-4 mt-1">
              <div className="flex items-center gap-1 text-sm text-gray-400">
                <Clock size={16} />
                <span>{workout.duration} min</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-400">
                <Target size={16} />
                <span>{workout.muscleGroup}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {sessionStarted && (
          <div className="w-full bg-gray-700 h-2 rounded-full">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      <div className="px-6 lg:px-0 space-y-6 lg:grid lg:grid-cols-2 lg:gap-8 lg:space-y-0">
        {!sessionStarted ? (
          /* Pre-workout Overview */
          <div className="space-y-6 lg:col-span-2">
            <Card className="p-6 bg-gray-800 border border-gray-700">
              <h3 className="font-semibold text-white mb-4">Workout Overview</h3>
              <p className="text-gray-400 mb-4">{workout.description}</p>
              <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
                {workout.exercises.map((exercise, index) => (
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gray-700">
                    <div>
                      <h4 className="font-medium text-white">{exercise.name}</h4>
                      <p className="text-sm text-gray-400">
                        {exercise.sets} sets × {exercise.reps}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Button 
              onClick={handleStartWorkout}
              className="w-full h-14 text-lg font-semibold bg-green-500 hover:bg-green-600 text-white lg:max-w-md lg:mx-auto"
            >
              Start Workout
            </Button>
          </div>
        ) : sessionComplete ? (
          /* Workout Complete */
          <Card className="p-6 bg-gray-800 border border-gray-700 text-center lg:col-span-2 lg:max-w-md lg:mx-auto">
            <div className="w-16 h-16 mx-auto bg-green-500 rounded-full flex items-center justify-center mb-4">
              <Check size={32} className="text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Workout Complete!</h3>
            <p className="text-gray-400 mb-6">
              Great job! You completed {workout.exercises.length} exercises in your {workout.name} session.
            </p>
            <Button 
              onClick={handleFinishWorkout}
              className="w-full h-12 bg-green-500 hover:bg-green-600 text-white"
            >
              Finish & Return
            </Button>
          </Card>
        ) : (
          /* Active Workout Session */
          <div className="space-y-6">
            {/* Current Exercise */}
            <Card className="p-6 bg-gray-800 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <Badge variant="secondary">
                  Exercise {currentExerciseIndex + 1} of {workout.exercises.length}
                </Badge>
                <Badge variant="outline" className="text-green-500 border-green-500">
                  {Math.round(progress)}% Complete
                </Badge>
              </div>
              
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  {currentExercise.name}
                </h2>
                <div className="text-lg text-gray-400 mb-4">
                  {currentExercise.sets} sets × {currentExercise.reps}
                </div>
                <div className="flex items-center justify-center gap-4 text-sm text-gray-400 mb-4">
                  <span>Rest: {currentExercise.restTime}</span>
                  {currentExercise.rpe && (
                    <span className="text-orange-500 font-medium">{currentExercise.rpe}</span>
                  )}
                </div>
                {currentExercise.instructions && (
                  <p className="text-sm text-gray-400 bg-gray-700 p-4 rounded-lg">
                    {currentExercise.instructions}
                  </p>
                )}
              </div>

              <Button 
                onClick={handleExerciseDone}
                className="w-full h-14 text-lg font-semibold bg-red-500 hover:bg-red-600 text-white"
              >
                <Check size={20} className="mr-2" />
                Done
              </Button>
            </Card>

            {/* Exercise List with Progress */}
            <Card className="p-6 bg-gray-800 border border-gray-700">
              <h3 className="font-semibold text-white mb-4">Exercise Progress</h3>
              <div className="space-y-2">
                {workout.exercises.map((exercise, index) => (
                  <div 
                    key={index}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      index === currentExerciseIndex
                        ? "border-red-500 bg-red-500/10"
                        : completedExercises[index]
                        ? "border-green-500 bg-green-500/10"
                        : "border-gray-700 bg-gray-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-white">{exercise.name}</h4>
                        <p className="text-sm text-gray-400">
                          {exercise.sets} sets × {exercise.reps}
                        </p>
                      </div>
                      {completedExercises[index] && (
                        <Check size={20} className="text-green-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
