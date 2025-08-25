import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize demo user if no users exist
    const storedUsers = JSON.parse(localStorage.getItem('fitness_users') || '[]');
    if (storedUsers.length === 0) {
      const demoUser = {
        id: 'demo-user-1',
        email: 'demo@fitness.com',
        password: 'demo123',
        name: 'Demo User',
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('fitness_users', JSON.stringify([demoUser]));
    }

    // Check if user is already logged in
    const storedUser = localStorage.getItem('fitness_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('fitness_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Get stored users
      const storedUsers = JSON.parse(localStorage.getItem('fitness_users') || '[]');
      
      // Find user with matching email and password
      const foundUser = storedUsers.find((u: any) => 
        u.email === email && u.password === password
      );
      
      if (foundUser) {
        const userSession = {
          id: foundUser.id,
          email: foundUser.email,
          name: foundUser.name,
          createdAt: foundUser.createdAt
        };
        
        setUser(userSession);
        localStorage.setItem('fitness_user', JSON.stringify(userSession));
        setIsLoading(false);
        return true;
      } else {
        setIsLoading(false);
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Get existing users
      const storedUsers = JSON.parse(localStorage.getItem('fitness_users') || '[]');
      
      // Check if email already exists
      const existingUser = storedUsers.find((u: any) => u.email === email);
      if (existingUser) {
        setIsLoading(false);
        return false;
      }
      
      // Create new user
      const newUser = {
        id: Date.now().toString(),
        email,
        password, // In production, this should be hashed
        name,
        createdAt: new Date().toISOString()
      };
      
      // Store user
      storedUsers.push(newUser);
      localStorage.setItem('fitness_users', JSON.stringify(storedUsers));
      
      // Create user session
      const userSession = {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        createdAt: newUser.createdAt
      };
      
      setUser(userSession);
      localStorage.setItem('fitness_user', JSON.stringify(userSession));
      setIsLoading(false);
      return true;
    } catch (error) {
      console.error('Signup error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fitness_user');
    // Clear user-specific data
    localStorage.removeItem('user_data');
    localStorage.removeItem('onboarding_completed');
    localStorage.removeItem('fitness_workouts');
    localStorage.removeItem('fitness_meals');
    localStorage.removeItem('fitness_progress');
    localStorage.removeItem('macro_targets');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    isLoading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
