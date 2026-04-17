export type Difficulty = "Easy" | "Medium" | "Hard";

export type Recipe = {
  title: string;
  ingredients: string[];
  steps: string[];
  prepTime: string;
  difficulty: Difficulty;
};

export type GenerateResponse = {
  recipes: Recipe[];
  upgradeIngredient: string;
  bonusRecipes: Recipe[];
};
