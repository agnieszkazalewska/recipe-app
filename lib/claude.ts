import Anthropic from "@anthropic-ai/sdk";
import type { GenerateResponse } from "./types";

const SYSTEM_PROMPT = `You are a practical recipe assistant. Return ONLY valid JSON — no markdown, no explanation, no code fences.
Recipes must use realistic, common cooking steps.
Only use ingredients explicitly listed by the user, plus these pantry staples which you may always assume are available:
salt, black pepper, white sugar, plain flour, olive oil, butter, garlic powder, paprika, cumin, dried oregano, dried thyme, dried basil, vegetable oil, water.
Never hallucinate ingredients not listed. Never suggest unsafe preparation methods.`;

export function buildUserPrompt(ingredients: string[]): string {
  return `I have these ingredients: ${ingredients.join(", ")}.

Return JSON in exactly this shape:
{
  "recipes": [5 recipes I can make with my ingredients],
  "upgradeIngredient": "one ingredient that would unlock the most new recipe options",
  "bonusRecipes": [5 recipes using my ingredients + the upgradeIngredient]
}

Each recipe must have exactly these fields:
{
  "title": string,
  "ingredients": string[],
  "steps": string[],
  "prepTime": string (e.g. "20 minutes"),
  "difficulty": "Easy" | "Medium" | "Hard"
}`;
}

export function parseGenerateResponse(text: string): GenerateResponse {
  const parsed = JSON.parse(text); // throws on invalid JSON
  if (
    !Array.isArray(parsed.recipes) ||
    !parsed.upgradeIngredient ||
    !Array.isArray(parsed.bonusRecipes)
  ) {
    throw new Error("Invalid response structure");
  }
  return parsed as GenerateResponse;
}

export async function generateRecipes(
  ingredients: string[]
): Promise<GenerateResponse> {
  const client = new Anthropic();
  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: buildUserPrompt(ingredients) }],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";
  return parseGenerateResponse(text);
}
