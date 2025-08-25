import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export const Goal = () => {
  const navigate = useNavigate();
  const [selectedGoal, setSelectedGoal] = useState<string>("");

  const goals = [
    { id: "lose", label: "Lose Weight", description: "Reduce body fat and get lean" },
    { id: "maintain", label: "Maintain Weight", description: "Stay at current weight while improving fitness" },
    { id: "gain", label: "Gain Weight", description: "Build muscle and size" },
  ];

  const handleContinue = () => {
    if (selectedGoal) {
      localStorage.setItem("user_goal", selectedGoal);
      navigate("/onboarding/fitness-level");
    }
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
              onClick={() => navigate("/onboarding")}
              className="p-2 h-auto text-white hover:bg-gray-800"
            >
              <ArrowLeft size={20} />
            </Button>
            <span className="text-sm text-gray-400">1 of 6</span>
          </div>
          <div className="w-full bg-gray-700 h-1 rounded-full">
            <div className="w-1/6 bg-green-500 h-1 rounded-full" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-4">
              What's your goal?
            </h1>
            <p className="text-gray-400">
              Pick the outcome you want first.
            </p>
          </div>

          <div className="space-y-4">
            {goals.map((goal) => (
              <button
                key={goal.id}
                className={`w-full p-6 rounded-2xl border-2 text-left transition-all ${
                  selectedGoal === goal.id
                    ? "border-green-500 bg-green-500/10"
                    : "border-gray-700 bg-gray-800/50 hover:border-gray-600"
                }`}
                onClick={() => setSelectedGoal(goal.id)}
              >
                <div className="text-white font-semibold text-lg mb-1">
                  {goal.label}
                </div>
                <div className="text-gray-400 text-sm">
                  {goal.description}
                </div>
              </button>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500">
            You can change this later.
          </p>
        </div>

        {/* Continue button */}
        <div className="mt-12">
          <Button
            onClick={handleContinue}
            disabled={!selectedGoal}
            className="w-full h-14 text-lg font-semibold bg-green-500 hover:bg-green-600 text-white rounded-xl disabled:bg-gray-700 disabled:text-gray-500"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};