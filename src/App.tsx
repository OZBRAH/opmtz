import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { BottomNavigation } from "@/components/layout/BottomNavigation";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { Dashboard } from "./pages/Dashboard";
import { Workouts } from "./pages/Workouts";
import { WorkoutSession } from "./pages/WorkoutSession";
import { Macros } from "./pages/Macros";
import { Progress } from "./pages/Progress";
import { Profile } from "./pages/Profile";

// Authentication
import { Login } from "./pages/auth/Login";
import { Signup } from "./pages/auth/Signup";

// Onboarding
import { Welcome } from "./pages/onboarding/Welcome";
import { Goal } from "./pages/onboarding/Goal";
import { FitnessLevel } from "./pages/onboarding/FitnessLevel";
import { Activity } from "./pages/onboarding/Activity";
import { Preferences } from "./pages/onboarding/Preferences";
import { Training } from "./pages/onboarding/Training";
import { Basics } from "./pages/onboarding/Basics";
import { Success } from "./pages/onboarding/Success";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AuthProvider>
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

const AppContent = () => {
  const location = useLocation();
  const isOnboarding = location.pathname.startsWith('/onboarding');
  const isAuth = location.pathname.startsWith('/auth');
  const isWorkoutSession = location.pathname === '/workout-session';
  const showBottomNav = !isOnboarding && !isAuth && !isWorkoutSession;

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="flex">
        {/* Desktop Sidebar Navigation */}
        {showBottomNav && (
          <div className="hidden lg:block">
            <BottomNavigation />
          </div>
        )}
        
        {/* Main Content */}
        <div className="flex-1 lg:ml-64">
          <div className="max-w-md mx-auto lg:max-w-4xl xl:max-w-6xl lg:px-8">
            <Routes>
              {/* Authentication */}
              <Route path="/auth/login" element={<Login />} />
              <Route path="/auth/signup" element={<Signup />} />
              
              {/* Protected Onboarding Flow */}
              <Route path="/onboarding" element={<ProtectedRoute><Welcome /></ProtectedRoute>} />
              <Route path="/onboarding/goal" element={<ProtectedRoute><Goal /></ProtectedRoute>} />
              <Route path="/onboarding/fitness-level" element={<ProtectedRoute><FitnessLevel /></ProtectedRoute>} />
              <Route path="/onboarding/activity" element={<ProtectedRoute><Activity /></ProtectedRoute>} />
              <Route path="/onboarding/preferences" element={<ProtectedRoute><Preferences /></ProtectedRoute>} />
              <Route path="/onboarding/training" element={<ProtectedRoute><Training /></ProtectedRoute>} />
              <Route path="/onboarding/basics" element={<ProtectedRoute><Basics /></ProtectedRoute>} />
              <Route path="/onboarding/success" element={<ProtectedRoute><Success /></ProtectedRoute>} />
              
              {/* Protected Main App */}
              <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/workouts" element={<ProtectedRoute><Workouts /></ProtectedRoute>} />
              <Route path="/workout-session" element={<ProtectedRoute><WorkoutSession /></ProtectedRoute>} />
              <Route path="/macros" element={<ProtectedRoute><Macros /></ProtectedRoute>} />
              <Route path="/progress" element={<ProtectedRoute><Progress /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </div>
      </div>
      
      {/* Mobile Bottom Navigation */}
      {showBottomNav && (
        <div className="lg:hidden">
          <BottomNavigation />
        </div>
      )}
    </div>
  );
};

export default App;
