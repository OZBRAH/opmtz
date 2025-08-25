import { useState } from "react";

export type Goal = "lose" | "gain";
export type TrainingStyle = "crossfit" | "bodybuilding" | "endurance" | "powerlifting" | "calisthenics";

interface OnboardingData {
  goal?: Goal;
  trainingStyle?: TrainingStyle;
  weight?: number;
  height?: number;
  gender?: "male" | "female" | "other";
  age?: number;
  photo?: string;
}

export const useOnboarding = () => {
  const [data, setData] = useState<OnboardingData>({});
  const [currentStep, setCurrentStep] = useState(0);

  const updateData = (newData: Partial<OnboardingData>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(0, prev - 1));
  };

  const reset = () => {
    setData({});
    setCurrentStep(0);
  };

  return {
    data,
    currentStep,
    updateData,
    nextStep,
    prevStep,
    reset,
  };
};