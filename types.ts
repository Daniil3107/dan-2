export type AppView = 'splash' | 'onboarding' | 'streak-success' | 'path-selection' | 'plan-preference' | 'generating' | 'summary' | 'dashboard';

export interface UserProfile {
  name: string;
  age: string;
  height: string; // cm
  weight: string; // kg
  includeMealPlan?: boolean; // New field
}

export type PathType = 'zen' | 'balance' | 'biohacker';

export interface PathConfig {
  id: PathType;
  title: string;
  description: string;
  color: string; // Tailwind class component for border/text
  hexColor: string;
  icon: string;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  ingredients: string[];
}

export interface GeneratedPlan {
  waterIntake: number; // ml
  supplementStack: string[];
  dietType: string;
  meals: Meal[]; // Can be empty if meal plan is disabled
  includeMealPlan: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface TimelineEvent {
  time: string;
  title: string;
  type: 'meal' | 'water' | 'supplement' | 'sleep';
  completed: boolean;
}