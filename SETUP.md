# OptmzFlow - AI-Powered Meal & Progress Tracking App

## Backend Integration Setup

Your app now includes full ChatGPT-5 integration for:
- **Meal Photo Analysis**: Upload photos of meals to get AI-powered calorie and macro estimates
- **Body Composition Analysis**: Upload progress photos to get detailed feedback on form, posture, and development

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure OpenAI API
1. Copy the environment template:
   ```bash
   copy .env.example .env
   ```
2. Get your OpenAI API key from: https://platform.openai.com/api-keys
3. Open `.env` and replace `your_openai_api_key_here` with your actual API key:
   ```
   VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

### 3. Run the App
```bash
npm run dev
```

## New Features

### Meal Tracking (Macros Page)
- Click "Add Meal Photo" to upload a photo of your meal
- AI analyzes the image and estimates calories, protein, carbs, and fats
- Real-time macro tracking with progress rings and bars
- All data stored locally in browser storage

### Progress Photos (Progress Page)  
- Upload progress photos for AI body composition analysis
- Get feedback on strengths, areas for improvement, and recommendations
- Analysis considers your personal goals and training style
- Photos and analysis stored locally

### Data Storage
- All user data stored locally in browser localStorage
- No external database required
- Data persists between sessions
- Easy to export/import if needed

## API Usage Notes

- Uses GPT-4 Vision (GPT-5 not yet available)
- Images processed client-side before sending to OpenAI
- API calls only made when uploading photos
- Confidence scores provided for meal analysis accuracy

## File Structure

```
src/
├── services/
│   ├── api.ts          # OpenAI integration
│   └── storage.ts      # Local data management
├── hooks/
│   ├── useMeals.ts     # Meal tracking logic
│   ├── useProgress.ts  # Progress photo logic
│   └── useMacros.ts    # Macro calculation logic
├── components/ui/
│   └── file-upload.tsx # Photo upload component
└── pages/
    ├── Macros.tsx      # Updated with real API
    └── Progress.tsx    # Updated with real API
```

## Security Notes

- API key stored in environment variables
- Never commit `.env` file to version control
- Consider using a backend proxy for production
- Images converted to base64 for API transmission
