export interface UserProfile {
  uid: string;
  email: string | null;
  createdAt: number;
}

export interface Ingredient {
  id: string;
  name: string;
  createdAt: number;
}

export interface RecipeTime {
  prepMinutes: number;
  cookMinutes: number;
  totalMinutes: number;
}

export interface Recipe {
  id?: string; // Optional because a generated recipe might not be saved yet
  userId?: string;
  title: string;
  description: string;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  time: RecipeTime;
  providedIngredients: string[];
  staplesOptional: string[];
  steps: string[];
  tips: string[];
  createdAt?: number;
}

export interface GeneratedRecipeResponse {
  recipe: Recipe;
}