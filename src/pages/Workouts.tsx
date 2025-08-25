import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWorkouts } from "@/hooks/useWorkouts";
import { Play, Clock, Target, RefreshCw } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;
const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const Workouts = () => {
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState(0);
  const { workouts, isLoading, generateWeeklyPlan, isGenerating } = useWorkouts();

  // Get day names for workout lookup
  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const selectedDayName = dayNames[selectedDay];
  
  // Use only AI-generated workouts - no mock data fallback
  const currentWorkout = workouts[selectedDayName];

  return (
    <div className="min-h-screen bg-gray-900 pb-24 lg:pb-8">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 lg:pt-8 lg:px-0">
        <h1 className="text-2xl font-bold text-white">Workouts</h1>
        <p className="text-gray-400">Your weekly training split</p>
      </div>

      <div className="px-6 lg:px-0 space-y-6 lg:grid lg:grid-cols-3 lg:gap-8 lg:space-y-0">
        {/* Weekly Split */}
        <Card className="p-6 bg-gray-800 border border-gray-700 lg:col-span-3">
          <h3 className="font-semibold text-white mb-4">This Week</h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {dayLabels.map((dayLabel, index) => {
              const dayName = dayNames[index];
              const hasWorkout = workouts[dayName] && workouts[dayName].name !== "Rest Day";
              return (
                <button
                  key={index}
                  onClick={() => setSelectedDay(index)}
                  className={`flex-shrink-0 px-4 py-3 rounded-lg border-2 transition-all min-w-[60px] ${
                    selectedDay === index
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-gray-700 bg-gray-800 text-gray-400 hover:border-accent/50"
                  }`}
                >
                  <div className="text-xs font-medium">{dayLabel}</div>
                  {hasWorkout && (
                    <div className="w-2 h-2 bg-accent rounded-full mx-auto mt-1" />
                  )}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Selected Day Workout */}
        {isLoading ? (
          <Card className="p-6 bg-gray-800 border border-gray-700 text-center lg:col-span-2">
            <h3 className="font-semibold text-white mb-2">Generating Workouts...</h3>
            <p className="text-gray-400">Creating your personalized training plan</p>
          </Card>
        ) : !currentWorkout || currentWorkout.name === "Rest Day" ? (
          <Card className="p-6 bg-gray-800 border border-gray-700 text-center lg:col-span-2">
            <h3 className="font-semibold text-white mb-2">Rest Day</h3>
            <p className="text-gray-400">Recovery is just as important as training</p>
          </Card>
        ) : (
          <Card className="p-6 bg-gray-800 border border-gray-700 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-white">{currentWorkout.name}</h3>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1 text-sm text-gray-400">
                    <Clock size={16} />
                    <span>{currentWorkout.duration} min</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-400">
                    <Target size={16} />
                    <span>{currentWorkout.muscleGroup}</span>
                  </div>
                </div>
                {currentWorkout.description && (
                  <p className="text-sm text-gray-400 mt-2">{currentWorkout.description}</p>
                )}
              </div>
              <Button 
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                onClick={() => navigate('/workout-session', { state: { workout: currentWorkout } })}
              >
                <Play size={16} className="mr-2" />
                Start
              </Button>
            </div>

            {/* Exercise List */}
            <div className="space-y-3">
              {currentWorkout.exercises?.map((exercise, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg border border-gray-700 bg-gray-700"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-white">{exercise.name}</h4>
                      <p className="text-sm text-gray-400">
                        {exercise.sets} sets × {exercise.reps} • Rest: {exercise.restTime}
                      </p>
                      {exercise.instructions && (
                        <p className="text-xs text-gray-400 mt-1">{exercise.instructions}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Regenerate Plan */}
        <Card className="p-6 bg-gray-800 border border-gray-700 text-center">
          <h3 className="font-semibold text-white mb-2">Need a new plan?</h3>
          <p className="text-gray-400 mb-4">Generate a fresh workout plan based on your goals</p>
          <Button 
            variant="outline" 
            className="border-accent text-accent hover:bg-accent/10"
            onClick={() => generateWeeklyPlan()}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <RefreshCw size={16} className="mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <RefreshCw size={16} className="mr-2" />
                Regenerate Plan
              </>
            )}
          </Button>
        </Card>
      </div>
    </div>
  );
};