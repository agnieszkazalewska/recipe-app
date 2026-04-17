import { buildUserPrompt, parseGenerateResponse } from "../lib/claude";
import type { GenerateResponse } from "../lib/types";

describe("buildUserPrompt", () => {
  it("includes all ingredients in the prompt", () => {
    const prompt = buildUserPrompt(["eggs", "tomatoes", "pasta"]);
    expect(prompt).toContain("eggs");
    expect(prompt).toContain("tomatoes");
    expect(prompt).toContain("pasta");
  });

  it("asks for 5 base recipes and 5 bonus recipes", () => {
    const prompt = buildUserPrompt(["eggs"]);
    expect(prompt).toMatch(/5.*recipe/i);
    expect(prompt).toMatch(/upgradeIngredient/);
    expect(prompt).toMatch(/bonusRecipes/);
  });
});

describe("parseGenerateResponse", () => {
  const validResponse: GenerateResponse = {
    recipes: [
      {
        title: "Scrambled Eggs",
        ingredients: ["eggs", "salt"],
        steps: ["Crack eggs", "Scramble"],
        prepTime: "5 minutes",
        difficulty: "Easy",
      },
    ],
    upgradeIngredient: "cheese",
    bonusRecipes: [
      {
        title: "Cheese Omelette",
        ingredients: ["eggs", "cheese"],
        steps: ["Beat eggs", "Add cheese", "Cook"],
        prepTime: "10 minutes",
        difficulty: "Easy",
      },
    ],
  };

  it("parses valid JSON response", () => {
    const result = parseGenerateResponse(JSON.stringify(validResponse));
    expect(result.recipes).toHaveLength(1);
    expect(result.upgradeIngredient).toBe("cheese");
    expect(result.bonusRecipes).toHaveLength(1);
  });

  it("throws on invalid JSON", () => {
    expect(() => parseGenerateResponse("not json")).toThrow();
  });

  it("throws if recipes field is missing", () => {
    expect(() =>
      parseGenerateResponse(JSON.stringify({ upgradeIngredient: "cheese" }))
    ).toThrow("Invalid response structure");
  });
});
