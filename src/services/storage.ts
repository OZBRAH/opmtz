import { UserData, Meal, ProgressPhoto } from './api';

// Local storage keys
const STORAGE_KEYS = {
  USER_DATA: 'optmz_user_data',
  MEALS: 'optmz_meals',
  PROGRESS_PHOTOS: 'optmz_progress_photos',
  WEIGHT_HISTORY: 'optmz_weight_history',
  MACROS_TARGETS: 'optmz_macros_targets'
};

export interface WeightEntry {
  date: string;
  weight: number;
}

export interface MacrosTargets {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

// User data management
export const saveUserData = (userData: UserData): void => {
  localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
};

export const getUserData = (): UserData | null => {
  const data = localStorage.getItem(STORAGE_KEYS.USER_DATA);
  return data ? JSON.parse(data) : null;
};

// Meals management
export const saveMeal = (meal: Meal): void => {
  const meals = getMeals();
  meals.push(meal);
  localStorage.setItem(STORAGE_KEYS.MEALS, JSON.stringify(meals));
};

export const getMeals = (): Meal[] => {
  const data = localStorage.getItem(STORAGE_KEYS.MEALS);
  return data ? JSON.parse(data) : [];
};

export const getTodaysMeals = (): Meal[] => {
  const meals = getMeals();
  const today = new Date().toDateString();
  return meals.filter(meal => new Date(meal.createdAt).toDateString() === today);
};

export const deleteMeal = (mealId: string): void => {
  const meals = getMeals().filter(meal => meal.id !== mealId);
  localStorage.setItem(STORAGE_KEYS.MEALS, JSON.stringify(meals));
};

// Progress photos management
export const saveProgressPhoto = (photo: ProgressPhoto): void => {
  const photos = getProgressPhotos();
  photos.push(photo);
  localStorage.setItem(STORAGE_KEYS.PROGRESS_PHOTOS, JSON.stringify(photos));
};

export const getProgressPhotos = (): ProgressPhoto[] => {
  const data = localStorage.getItem(STORAGE_KEYS.PROGRESS_PHOTOS);
  return data ? JSON.parse(data) : [];
};

export const deleteProgressPhoto = (photoId: string): void => {
  const photos = getProgressPhotos().filter(photo => photo.id !== photoId);
  localStorage.setItem(STORAGE_KEYS.PROGRESS_PHOTOS, JSON.stringify(photos));
};

// Weight history management
export const saveWeightEntry = (entry: WeightEntry): void => {
  const history = getWeightHistory();
  // Remove existing entry for the same date
  const filteredHistory = history.filter(h => h.date !== entry.date);
  filteredHistory.push(entry);
  // Sort by date
  filteredHistory.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  localStorage.setItem(STORAGE_KEYS.WEIGHT_HISTORY, JSON.stringify(filteredHistory));
};

export const getWeightHistory = (): WeightEntry[] => {
  const data = localStorage.getItem(STORAGE_KEYS.WEIGHT_HISTORY);
  return data ? JSON.parse(data) : [];
};

// Macros targets management
export const saveMacrosTargets = (targets: MacrosTargets): void => {
  localStorage.setItem(STORAGE_KEYS.MACROS_TARGETS, JSON.stringify(targets));
};

export const getMacrosTargets = (): MacrosTargets | null => {
  const data = localStorage.getItem(STORAGE_KEYS.MACROS_TARGETS);
  return data ? JSON.parse(data) : null;
};

// Calculate daily macros from today's meals
export const calculateDailyMacros = (): { calories: number; protein: number; carbs: number; fats: number } => {
  const todaysMeals = getTodaysMeals();
  return todaysMeals.reduce(
    (totals, meal) => ({
      calories: totals.calories + meal.calories,
      protein: totals.protein + meal.protein,
      carbs: totals.carbs + meal.carbs,
      fats: totals.fats + meal.fats
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );
};

// Generate unique ID
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
