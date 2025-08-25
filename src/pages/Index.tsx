import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Dashboard } from "./Dashboard";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user has completed onboarding
    const onboardingComplete = localStorage.getItem("onboarding_completed");
    
    if (!onboardingComplete) {
      navigate("/onboarding");
    }
  }, [navigate]);

  // If onboarding is complete, show dashboard
  return <Dashboard />;
};

export default Index;
