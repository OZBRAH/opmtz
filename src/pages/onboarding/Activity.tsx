import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";

const activityLevels = [
  {
    id: "sedentary",
    title: "Sedentary",
    description: "Desk job, little to no exercise",
    multiplier: 1.2
  },
  {
    id: "lightly_active",
    title: "Lightly Active",
    description: "Light exercise 1-3 days/week",
    multiplier: 1.375
  },
  {
    id: "moderately_active",
    title: "Moderately Active",
    description: "Moderate exercise 3-5 days/week",
    multiplier: 1.55
  },
  {
    id: "very_active",
    title: "Very Active",
    description: "Hard exercise 6-7 days/week",
    multiplier: 1.725
  },
  {
    id: "extremely_active",
    title: "Extremely Active",
    description: "Physical job + exercise daily",
    multiplier: 1.9
  }
];

export const Activity = () => {
  const navigate = useNavigate();
  const [selectedActivity, setSelectedActivity] = useState("");

  const handleContinue = () => {
    const selectedLevel = activityLevels.find(level => level.id === selectedActivity);
    localStorage.setItem("user_activity_level", selectedActivity);
    localStorage.setItem("user_activity_multiplier", selectedLevel?.multiplier.toString() || "1.2");
    navigate("/onboarding/preferences");
  };

  return (
    <div className="min-h-screen bg-gray-900 px-6 py-12">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/onboarding/fitness-level")}
              className="p-2 h-auto text-white hover:bg-gray-800"
            >
              <ArrowLeft size={20} />
            </Button>
            <span className="text-sm text-gray-400">3 of 6</span>
          </div>
          <div className="w-full bg-gray-700 h-1 rounded-full">
            <div className="w-3/6 bg-green-500 h-1 rounded-full" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-4">
              Activity Level
            </h1>
            <p className="text-gray-400">
              How active are you outside of planned workouts?
            </p>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {activityLevels.map((level) => (
              <button
                key={level.id}
                onClick={() => setSelectedActivity(level.id)}
                className={`w-full p-5 rounded-2xl border-2 text-left transition-all ${
                  selectedActivity === level.id
                    ? "border-green-500 bg-green-500/10"
                    : "border-gray-700 bg-gray-800/50 hover:border-gray-600"
                }`}
              >
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-white">
                    {level.title}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {level.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Continue button */}
        <div className="mt-12">
          <Button
            onClick={handleContinue}
            disabled={!selectedActivity}
            className="w-full h-14 text-lg font-semibold bg-green-500 hover:bg-green-600 text-white rounded-xl disabled:bg-gray-700 disabled:text-gray-500"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};
