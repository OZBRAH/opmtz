import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";

const preferences = [
  {
    id: "equipment",
    title: "Available Equipment",
    options: [
      { id: "gym", label: "Full Gym Access" },
      { id: "home_basic", label: "Home (Dumbbells/Resistance Bands)" },
      { id: "home_full", label: "Home Gym Setup" },
      { id: "bodyweight", label: "Bodyweight Only" }
    ]
  },
  {
    id: "time",
    title: "Workout Duration",
    options: [
      { id: "30min", label: "30 minutes" },
      { id: "45min", label: "45 minutes" },
      { id: "60min", label: "60 minutes" },
      { id: "90min", label: "90+ minutes" }
    ]
  },
  {
    id: "focus",
    title: "Primary Focus",
    options: [
      { id: "strength", label: "Build Strength" },
      { id: "muscle", label: "Build Muscle" },
      { id: "endurance", label: "Improve Endurance" },
      { id: "athletic", label: "Athletic Performance" }
    ]
  }
];

export const Preferences = () => {
  const navigate = useNavigate();
  const [selections, setSelections] = useState<Record<string, string>>({});

  const handleSelection = (category: string, value: string) => {
    setSelections(prev => ({ ...prev, [category]: value }));
  };

  const handleContinue = () => {
    localStorage.setItem("user_equipment", selections.equipment || "");
    localStorage.setItem("user_workout_time", selections.time || "");
    localStorage.setItem("user_focus", selections.focus || "");
    navigate("/onboarding/training");
  };

  const isComplete = Object.keys(selections).length === preferences.length;

  return (
    <div className="min-h-screen bg-gray-900 px-6 py-12">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/onboarding/activity")}
              className="p-2 h-auto text-white hover:bg-gray-800"
            >
              <ArrowLeft size={20} />
            </Button>
            <span className="text-sm text-gray-400">4 of 6</span>
          </div>
          <div className="w-full bg-gray-700 h-1 rounded-full">
            <div className="w-4/6 bg-green-500 h-1 rounded-full" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-4">
              Preferences
            </h1>
            <p className="text-gray-400">
              Tell us about your workout preferences
            </p>
          </div>

          {/* Preference Categories */}
          <div className="space-y-8">
            {preferences.map((category) => (
              <div key={category.id} className="space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  {category.title}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {category.options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleSelection(category.id, option.id)}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${
                        selections[category.id] === option.id
                          ? "border-green-500 bg-green-500/10"
                          : "border-gray-700 bg-gray-800/50 hover:border-gray-600"
                      }`}
                    >
                      <span className="text-sm font-medium text-white">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Continue button */}
        <div className="mt-12">
          <Button
            onClick={handleContinue}
            disabled={!isComplete}
            className="w-full h-14 text-lg font-semibold bg-green-500 hover:bg-green-600 text-white rounded-xl disabled:bg-gray-700 disabled:text-gray-500"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};
