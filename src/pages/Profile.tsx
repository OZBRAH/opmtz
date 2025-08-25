import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { 
  Target, 
  Dumbbell, 
  Ruler, 
  Bell, 
  Download, 
  Info,
  ChevronRight,
  RefreshCw,
  LogOut,
  User
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const settingsItems = [
  { icon: Target, label: "Edit Goal", description: "Change your fitness objective" },
  { icon: Dumbbell, label: "Edit Style", description: "Update training preferences" },
  { icon: Ruler, label: "Units", description: "Metric or Imperial" },
  { icon: Bell, label: "Notifications", description: "Workout & meal reminders" },
  { icon: Download, label: "Data Export", description: "Download your data" },
  { icon: Info, label: "About", description: "App info & privacy policy" },
];

export const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = () => {
    logout();
    navigate("/auth/login");
  };

  const handleRegeneratePlan = () => {
    toast({
      title: "Plan regenerated!",
      description: "Your workout and nutrition plan has been updated based on your current settings.",
    });
  };

  // Get user data from localStorage
  const userData = JSON.parse(localStorage.getItem('user_data') || '{}');

  return (
    <div className="min-h-screen bg-gray-900 pb-24 lg:pb-8">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 lg:pt-8 lg:px-0">
        <h1 className="text-2xl font-bold text-white">Profile</h1>
        <p className="text-gray-400">Manage your account and preferences</p>
      </div>

      <div className="px-6 lg:px-0 space-y-6 lg:grid lg:grid-cols-2 lg:gap-8 lg:space-y-0">
        {/* Profile Header */}
        <Card className="p-6 bg-gray-800 border border-gray-700 lg:col-span-2">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center">
              <User size={32} className="text-green-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{user?.name || 'User'}</h2>
              <p className="text-gray-400">
                {user?.email}
              </p>
              {userData.goal && (
                <p className="text-sm text-gray-400 capitalize">
                  {userData.goal === "lose" ? "Losing weight" : "Gaining weight"} • {userData.training}
                </p>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          {userData.weight && (
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-700 rounded-lg">
                <div className="font-semibold text-white">{userData.weight}</div>
                <div className="text-sm text-gray-400">Weight (lbs)</div>
              </div>
              <div className="text-center p-4 bg-gray-700 rounded-lg">
                <div className="font-semibold text-white">{userData.height}</div>
                <div className="text-sm text-gray-400">Height</div>
              </div>
              <div className="text-center p-4 bg-gray-700 rounded-lg">
                <div className="font-semibold text-white">{userData.age}</div>
                <div className="text-sm text-gray-400">Age</div>
              </div>
            </div>
          )}
        </Card>

        {/* Regenerate Plan */}
        <Card className="p-6 bg-gray-800 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-white">Update Plan</h3>
              <p className="text-sm text-gray-400">Generate new workouts and macros</p>
            </div>
            <Button 
              onClick={handleRegeneratePlan}
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <RefreshCw size={16} className="mr-2" />
              Regenerate
            </Button>
          </div>
        </Card>

        {/* Settings */}
        <Card className="p-6 bg-gray-800 border border-gray-700">
          <h3 className="font-semibold text-white mb-4">Settings</h3>
          <div className="space-y-1">
            {settingsItems.map((item) => (
              <button
                key={item.label}
                className="w-full flex items-center gap-4 p-4 rounded-lg hover:bg-gray-700 transition-colors text-left"
              >
                <item.icon size={20} className="text-gray-400" />
                <div className="flex-1">
                  <div className="font-medium text-white">{item.label}</div>
                  <div className="text-sm text-gray-400">{item.description}</div>
                </div>
                <ChevronRight size={16} className="text-gray-400" />
              </button>
            ))}
            
            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-4 p-4 rounded-lg hover:bg-red-500/10 transition-colors text-left border-t border-gray-700 mt-4 pt-4"
            >
              <LogOut size={20} className="text-red-500" />
              <div className="flex-1">
                <div className="font-medium text-red-500">Sign Out</div>
                <div className="text-sm text-gray-400">Sign out of your account</div>
              </div>
            </button>
          </div>
        </Card>

        {/* App Info */}
        <Card className="p-6 bg-gray-800 border border-gray-700 text-center lg:col-span-2 lg:max-w-md lg:mx-auto">
          <h3 className="font-bold text-white mb-2">OPTMZ</h3>
          <p className="text-sm text-gray-400 mb-4">Version 1.0.0</p>
          <p className="text-xs text-gray-400">
            Built with ❤️ for your fitness journey
          </p>
        </Card>
      </div>
    </div>
  );
};