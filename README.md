# OPTMZ - Mobile-First Fitness App

A modern, sleek fitness application focused on personalized workout plans and macro tracking with an intuitive mobile-first design.

## Features

### 🎯 3-Step Onboarding
- Goal selection (lose/gain weight)
- Training style preference
- Basic metrics and photo upload

### 📱 Core Screens
- **Dashboard**: Today's workout and macro overview with progress rings
- **Workouts**: Weekly training split with exercise tracking
- **Macros**: Comprehensive nutrition tracking with colorful progress indicators
- **Progress**: Photo timeline and weight trend analysis
- **Profile**: Account management and plan regeneration

### 🎨 Design System
- Dark theme with accent green (#22c55e)
- Rounded cards with subtle shadows
- Colorful macro tracking (protein: red, carbs: orange, fats: blue)
- Mobile-optimized with 44px minimum touch targets
- Smooth animations and transitions

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Components**: Shadcn/ui component library
- **State**: React hooks + localStorage (mock data)
- **Navigation**: React Router with bottom tab navigation
- **Build**: Vite

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# For future backend (placeholder)
./start-server.bat
```

## Mock Data Location

All demo data is located in `src/data/mockData.ts`:
- User profile and preferences
- Weekly workout plans
- Macro targets and current intake
- Progress photos and weight history
- Sample meals and nutrition data

## Project Structure

```
src/
├── components/
│   ├── layout/           # Navigation components
│   └── ui/              # Reusable UI components
├── pages/
│   ├── onboarding/      # 3-step onboarding flow
│   └── *.tsx           # Main app screens
├── data/
│   └── mockData.ts     # Sample data for development
├── hooks/              # Custom React hooks
└── lib/                # Utilities
```

## Features Implemented

✅ Complete onboarding flow  
✅ Bottom tab navigation  
✅ Dashboard with macro rings  
✅ Weekly workout planner  
✅ Nutrition tracking  
✅ Progress photo gallery  
✅ Profile management  
✅ Dark theme design system  
✅ Mobile-responsive layout  
✅ Mock data integration  

## Next Steps (Backend Integration)

- User authentication system
- Workout plan generation API
- Real nutrition database
- Photo analysis ML integration
- Progress analytics
- Push notifications

## Design Philosophy

OPTMZ prioritizes **stupidly easy** user experience with:
- One action per screen during onboarding
- Large, colorful progress indicators
- Minimal input requirements
- Progressive disclosure of features
- Consistent visual feedback

Built with modern fitness enthusiasts in mind who want powerful tracking without complexity.