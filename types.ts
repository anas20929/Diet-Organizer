
export interface DailyTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Meals {
  breakfast: string;
  lunch: string;
  dinner: string;
  snack1: string;
  snack2: string;
}

export interface DailyPlan {
  day: string;
  meals: Meals;
  dailyTotals: DailyTotals;
}

export interface DietPlan {
  weeklyPlan: DailyPlan[];
}

export type Gender = 'Male' | 'Female' | 'Other';
export type ActivityLevel = 'Sedentary' | 'Lightly Active' | 'Moderately Active' | 'Very Active';
export type HealthGoal = 'Lose Weight' | 'Maintain Weight' | 'Gain Muscle';

export interface UserData {
  age: string;
  gender: Gender;
  height: string;
  weight: string;
  activityLevel: ActivityLevel;
  healthGoal: HealthGoal;
  preferences: string;
}
