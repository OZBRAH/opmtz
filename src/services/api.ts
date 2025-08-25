import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Only for development - in production, use a backend server
});

export interface MealAnalysis {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  confidence: number;
  ingredients?: string[];
}

export interface BodyAnalysis {
  overallScore: number;
  strengths: string[];
  improvements: string[];
  recommendations: string[];
}

export interface UserData {
  name: string;
  weight: number;
  height: string;
  goal: 'lose' | 'gain' | 'maintain';
  trainingStyle: 'bodybuilding' | 'powerlifting' | 'general';
  photo?: string;
}

export interface Meal {
  id: string;
  name: string;
  time: string;
  image: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  createdAt: string;
}

export interface ProgressPhoto {
  id: string;
  date: string;
  url: string;
  analysis?: BodyAnalysis;
}

// Convert image file to base64
export const convertImageToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      resolve(base64.split(',')[1]); // Remove data:image/jpeg;base64, prefix
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Analyze meal photo using ChatGPT-5 Vision
export const analyzeMealPhoto = async (imageFile: File): Promise<MealAnalysis> => {
  try {
    const base64Image = await convertImageToBase64(imageFile);
    
    const response = await openai.chat.completions.create({
      model: "gpt-4o", // Using GPT-4 Vision as GPT-5 isn't available yet
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analyze this meal photo and provide detailed nutritional information. Return a JSON object with the following structure:
              {
                "name": "descriptive meal name",
                "calories": estimated_calories_number,
                "protein": protein_grams_number,
                "carbs": carbs_grams_number,
                "fats": fats_grams_number,
                "confidence": confidence_percentage_0_to_100,
                "ingredients": ["ingredient1", "ingredient2", ...]
              }
              
              Be as accurate as possible with portion sizes and nutritional estimates. If you can't identify something clearly, lower the confidence score.`
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`
              }
            }
          ]
        }
      ],
      max_tokens: 500
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    // Extract JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from OpenAI');
    }

    const analysis = JSON.parse(jsonMatch[0]) as MealAnalysis;
    return analysis;
  } catch (error) {
    console.error('Error analyzing meal photo:', error);
    throw new Error('Failed to analyze meal photo. Please try again.');
  }
};

// Analyze body composition photo
export const analyzeBodyPhoto = async (imageFile: File, userData: UserData): Promise<BodyAnalysis> => {
  try {
    const base64Image = await convertImageToBase64(imageFile);
    
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analyze this progress photo for body composition and fitness assessment. 
              User details: Weight: ${userData.weight}lbs, Height: ${userData.height}, Goal: ${userData.goal} weight, Training: ${userData.trainingStyle}
              
              Provide analysis in this JSON format:
              {
                "overallScore": score_0_to_100,
                "strengths": ["strength1", "strength2", ...],
                "improvements": ["area1", "area2", ...],
                "recommendations": ["recommendation1", "recommendation2", ...]
              }
              
              Focus on posture, muscle development, body composition, and provide constructive feedback aligned with their ${userData.goal} goal and ${userData.trainingStyle} training style.`
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`
              }
            }
          ]
        }
      ],
      max_tokens: 600
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from OpenAI');
    }

    const analysis = JSON.parse(jsonMatch[0]) as BodyAnalysis;
    return analysis;
  } catch (error) {
    console.error('Error analyzing body photo:', error);
    throw new Error('Failed to analyze progress photo. Please try again.');
  }
};
