import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";

const fitnessLevels = [
  {
    id: "beginner",
    title: "Beginner",
    description: "New to working out or returning after a long break",
    details: "0-6 months of consistent training"
  },
  {
    id: "intermediate",
    title: "Intermediate", 
    description: "Regular workout routine with some experience",
    details: "6 months - 2 years of consistent training"
  },
  {
    id: "advanced",
    title: "Advanced",
    description: "Experienced with various training methods",
    details: "2+ years of consistent training"
  }
];

export const FitnessLevel = () => {
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState("");

  const handleContinue = () => {
    localStorage.setItem("user_fitness_level", selectedLevel);
    navigate("/onboarding/activity");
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
              onClick={() => navigate("/onboarding/goal")}
              className="p-2 h-auto text-white hover:bg-gray-800"
            >
              <ArrowLeft size={20} />
            </Button>
            <span className="text-sm text-gray-400">2 of 6</span>
          </div>
          <div className="w-full bg-gray-700 h-1 rounded-full">
            <div className="w-2/6 bg-green-500 h-1 rounded-full" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-4">
              Fitness Level
            </h1>
            <p className="text-gray-400">
              Help us understand your current experience level
            </p>
          </div>

          {/* Options */}
          <div className="space-y-4">
            {fitnessLevels.map((level) => (
              <button
                key={level.id}
                onClick={() => setSelectedLevel(level.id)}
                className={`w-full p-6 rounded-2xl border-2 text-left transition-all ${
                  selectedLevel === level.id
                    ? "border-green-500 bg-green-500/10"
                    : "border-gray-700 bg-gray-800/50 hover:border-gray-600"
                }`}
              >
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">
                    {level.title}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {level.description}
                  </p>
                  <p className="text-gray-500 text-xs">
                    {level.details}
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
            disabled={!selectedLevel}
            className="w-full h-14 text-lg font-semibold bg-green-500 hover:bg-green-600 text-white rounded-xl disabled:bg-gray-700 disabled:text-gray-500"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};
