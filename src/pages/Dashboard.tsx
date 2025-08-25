import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";
import { mockWorkout } from "@/data/mockData";
import { useMacros } from "@/hooks/useMacros";
import { useWorkouts } from "@/hooks/useWorkouts";
import { useNavigate } from "react-router-dom";
import { Play, Plus, Camera, TrendingUp, Apple } from "lucide-react";

export const Dashboard = () => {
  const navigate = useNavigate();
  const { current, targets } = useMacros();
  const { todaysWorkout, isLoading: workoutLoading } = useWorkouts();
  
  const caloriePercentage = (current.calories / targets.calories) * 100;
  const proteinPercentage = (current.protein / targets.protein) * 100;
  const carbsPercentage = (current.carbs / targets.carbs) * 100;
  const fatsPercentage = (current.fats / targets.fats) * 100;

  const displayWorkout = todaysWorkout || mockWorkout;

  return (
    <div className="min-h-screen bg-gray-900 pb-24 lg:pb-8">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 lg:pt-8 lg:px-0">
        <h1 className="text-2xl font-bold text-white">Today</h1>
        <p className="text-gray-400">Keep pushing towards your goals</p>
      </div>

      <div className="px-6 lg:px-0 space-y-6 lg:grid lg:grid-cols-2 lg:gap-8 lg:space-y-0">
        {/* Today's Workout */}
        <Card className="p-6 bg-gray-800 border border-gray-700 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-white mb-1">Today's Workout</h3>
              <p className="text-sm text-gray-400">
                {workoutLoading ? "Generating your workout..." : `${displayWorkout.name} • ${displayWorkout.duration} min • ${displayWorkout.muscleGroup}`}
              </p>
            </div>
            <Button 
              size="sm" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={() => navigate("/workouts")}
            >
              <Play size={16} className="mr-2" />
              Start
            </Button>
          </div>
        </Card>

        {/* Today's Macros */}
        <Card className="p-6 bg-gray-800 border border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-white">Today's Macros</h3>
            <Button variant="ghost" size="sm" className="text-accent">
              <Plus size={16} className="mr-2" />
              Log food
            </Button>
          </div>

          {/* Calories circle */}
          <div className="flex justify-center mb-8">
            <ProgressRing
              percentage={caloriePercentage}
              size={120}
              strokeWidth={8}
              color="hsl(var(--accent))"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{current.calories}</div>
                <div className="text-sm text-gray-400">Calories left</div>
              </div>
            </ProgressRing>
          </div>

          {/* Macro bars */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <ProgressRing
                percentage={proteinPercentage}
                size={60}
                strokeWidth={4}
                color="hsl(var(--accent-protein))"
              >
                <div className="text-xs font-medium text-white">{current.protein}g</div>
              </ProgressRing>
              <p className="text-xs text-gray-400 mt-2">Protein left</p>
            </div>
            <div className="text-center">
              <ProgressRing
                percentage={carbsPercentage}
                size={60}
                strokeWidth={4}
                color="hsl(var(--accent-carbs))"
              >
                <div className="text-xs font-medium text-white">{current.carbs}g</div>
              </ProgressRing>
              <p className="text-xs text-gray-400 mt-2">Carbs left</p>
            </div>
            <div className="text-center">
              <ProgressRing
                percentage={fatsPercentage}
                size={60}
                strokeWidth={4}
                color="hsl(var(--accent-fats))"
              >
                <div className="text-xs font-medium text-white">{current.fats}g</div>
              </ProgressRing>
              <p className="text-xs text-gray-400 mt-2">Fats left</p>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6 bg-gray-800 border border-gray-700">
          <h3 className="font-semibold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-3 gap-4">
            <Button variant="ghost" className="flex flex-col h-20 gap-2 text-gray-400 hover:text-white hover:bg-gray-700">
              <Apple size={24} />
              <span className="text-xs">Add Food</span>
            </Button>
            <Button variant="ghost" className="flex flex-col h-20 gap-2 text-gray-400 hover:text-white hover:bg-gray-700">
              <Play size={24} />
              <span className="text-xs">Log Workout</span>
            </Button>
            <Button variant="ghost" className="flex flex-col h-20 gap-2 text-gray-400 hover:text-white hover:bg-gray-700">
              <Camera size={24} />
              <span className="text-xs">Calculate meal</span>
            </Button>
          </div>
        </Card>

        {/* Insights */}
        <Card className="p-6 bg-gray-800 border border-gray-700 lg:col-span-2">
          <h3 className="font-semibold text-white mb-2">Today's Insight</h3>
          <p className="text-sm text-gray-400">Tip: Hit protein first for easier macro balance.</p>
        </Card>
      </div>
    </div>
  );
};