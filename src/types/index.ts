export type MealCategory = 'breakfast' | 'lunchBox' | 'dinner' | 'snack';
export type ProteinSource = 'chicken' | 'paneer' | 'egg' | 'fish' | 'tofu' | 'lentils' | 'mixed';
export type Difficulty = 'easy' | 'medium';
export type WorkoutType = 'strength' | 'hiit' | 'cardio' | 'yoga' | 'rest' | 'other';

export interface RecipeLink {
  platform: 'youtube' | 'instagram';
  url: string;
  title?: string;
  thumbnailUrl?: string;
  fetchedAt?: number;
  manualTitle?: string;
}

export interface Ingredient {
  raw: string;
  name: string;
  qty?: string;
  unit?: string;
}

export interface Meal {
  id: string;
  name: string;
  category: MealCategory;
  protein: ProteinSource;
  proteinGrams: number;
  prepMins: number;
  difficulty: Difficulty;
  bestFor: WorkoutType[];
  ingredients: Ingredient[];
  recipeLinks: RecipeLink[];
  rating?: number;
  useCount?: number;
  createdAt: number;
  updatedAt: number;
}

export interface MealSlot {
  mealId?: string;
  customName?: string;
  confirmedEaten?: boolean;
}

export interface WorkoutEntry {
  type: WorkoutType;
  customType?: string;
  durationMin?: number;
  notes?: string;
}

export interface DayPlan {
  date: string;
  breakfast: MealSlot;
  lunchBox: MealSlot;
  dinner: MealSlot;
  snack: MealSlot;
  workout?: WorkoutEntry;
}

export type IngredientCategory = 'proteins' | 'produce' | 'dairy' | 'grains' | 'pantry';

export interface AggregatedIngredient {
  normalised: string;
  displayName: string;
  qty?: string;
  unit?: string;
  sources: string[];
  category: IngredientCategory;
  isCustom?: boolean;
  isBought: boolean;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  proteinGoal: number;
  housemateName: string;
  weekStartsMonday: boolean;
}

export interface SharePayload {
  v: 1;
  meals: Meal[];
  plan: Record<string, DayPlan>;
  customShoppingItems: string[];
  settings: { proteinGoal: number; housemateName: string };
  exportedAt: number;
  exportedBy: string;
}

export interface OembedCache {
  [url: string]: {
    title: string;
    thumbnailUrl: string;
    fetchedAt: number;
  };
}

export type Tab = 'today' | 'planner' | 'library' | 'shopping' | 'settings';
