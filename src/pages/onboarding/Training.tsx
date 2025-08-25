import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export const Training = () => {
  const navigate = useNavigate();
  const [selectedTraining, setSelectedTraining] = useState<string>("");

  const trainingStyles = [
    { id: "crossfit", label: "CrossFit" },
    { id: "bodybuilding", label: "Bodybuilding" },
    { id: "endurance", label: "Endurance" },
    { id: "powerlifting", label: "Powerlifting" },
    { id: "calisthenics", label: "Calisthenics" },
  ];

  const handleContinue = () => {
    if (selectedTraining) {
      localStorage.setItem("user_training", selectedTraining);
      navigate("/onboarding/basics");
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
              onClick={() => navigate("/onboarding/preferences")}
              className="p-2 h-auto text-white hover:bg-gray-800"
            >
              <ArrowLeft size={20} />
            </Button>
            <span className="text-sm text-gray-400">5 of 6</span>
          </div>
          <div className="w-full bg-gray-700 h-1 rounded-full">
            <div className="w-5/6 bg-green-500 h-1 rounded-full" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-4">
              How do you like to train?
            </h1>
            <p className="text-gray-400">
              Choose what you'll stick with.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {trainingStyles.map((style) => (
              <button
                key={style.id}
                className={`p-4 rounded-2xl border-2 text-center transition-all ${
                  selectedTraining === style.id
                    ? "border-green-500 bg-green-500/10"
                    : "border-gray-700 bg-gray-800/50 hover:border-gray-600"
                }`}
                onClick={() => setSelectedTraining(style.id)}
              >
                <div className="text-white font-medium">
                  {style.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Continue button */}
        <div className="mt-12">
          <Button
            onClick={handleContinue}
            disabled={!selectedTraining}
            className="w-full h-14 text-lg font-semibold bg-green-500 hover:bg-green-600 text-white rounded-xl disabled:bg-gray-700 disabled:text-gray-500"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};