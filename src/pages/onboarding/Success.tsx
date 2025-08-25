import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { useEffect } from "react";

export const Success = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-redirect after a few seconds if user doesn't click
    const timer = setTimeout(() => {
      navigate("/");
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 via-gray-900 to-gray-900" />
      
      <div className="relative z-10 text-center max-w-sm mx-auto">
        {/* Success icon */}
        <div className="mb-8">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-500" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 mb-12">
          <h2 className="text-3xl font-bold text-white">
            Plan ready
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            We created your weekly split and macros based on your answers.
          </p>
        </div>

        {/* CTA */}
        <Button 
          onClick={() => navigate("/")}
          className="w-full h-14 text-lg font-semibold bg-green-500 hover:bg-green-600 text-white rounded-xl"
        >
          See my dashboard
        </Button>

        <p className="text-sm text-gray-500 mt-6">
          Redirecting automatically in a few seconds...
        </p>
      </div>
    </div>
  );
};