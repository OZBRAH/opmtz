import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black" />
      
      <div className="relative z-10 text-center max-w-sm mx-auto">
        {/* Logo/Brand */}
        <div className="mb-16">
          <h1 className="text-5xl font-bold text-white mb-3">OPTMZ</h1>
          <div className="w-16 h-1 bg-green-500 mx-auto rounded-full" />
        </div>

        {/* Main content */}
        <div className="space-y-8 mb-16">
          <h2 className="text-3xl font-bold text-white leading-tight">
            Build your dream body.
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Personalized workouts and nutrition tracking that adapts to your goals and lifestyle.
          </p>
        </div>

        {/* CTA */}
        <Button 
          onClick={() => navigate("/onboarding/goal")}
          className="w-full h-14 text-lg font-semibold bg-green-500 hover:bg-green-600 text-white rounded-xl"
        >
          Get started
        </Button>
      </div>
    </div>
  );
};