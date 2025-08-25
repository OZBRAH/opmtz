import { Home, Dumbbell, Apple, TrendingUp, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home", path: "/dashboard" },
  { icon: Dumbbell, label: "Workouts", path: "/workouts" },
  { icon: Apple, label: "Macros", path: "/macros" },
  { icon: TrendingUp, label: "Progress", path: "/progress" },
  { icon: User, label: "Profile", path: "/profile" },
];

export const BottomNavigation = () => {
  const location = useLocation();

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="hidden lg:flex lg:flex-col lg:fixed lg:left-0 lg:top-0 lg:h-full lg:w-64 lg:bg-gray-800 lg:border-r lg:border-gray-700 lg:p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-green-500">OPTMZ</h1>
          <p className="text-sm text-gray-400">Fitness & Nutrition</p>
        </div>
        
        <div className="flex-1 space-y-2">
          {navItems.map(({ icon: Icon, label, path }) => {
            const isActive = location.pathname === path || (path === "/dashboard" && location.pathname === "/");
            return (
              <Link
                key={path}
                to={path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors w-full",
                  isActive 
                    ? "bg-green-500/10 text-green-500 border border-green-500/20" 
                    : "text-gray-400 hover:text-white hover:bg-gray-700"
                )}
              >
                <Icon size={20} />
                <span className="font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 max-w-md mx-auto">
        <div className="flex items-center justify-around px-2 py-3">
          {navItems.map(({ icon: Icon, label, path }) => {
            const isActive = location.pathname === path || (path === "/dashboard" && location.pathname === "/");
            return (
              <Link
                key={path}
                to={path}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors",
                  "min-h-[44px] min-w-[44px] justify-center",
                  isActive 
                    ? "text-green-500" 
                    : "text-gray-400 hover:text-white"
                )}
              >
                <Icon size={20} />
                <span className="text-xs font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};