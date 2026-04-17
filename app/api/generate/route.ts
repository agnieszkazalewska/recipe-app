import { NextRequest, NextResponse } from "next/server";
import { stackServerApp } from "../../../stack";
import { generateRecipes } from "../../../lib/claude";

export async function POST(request: NextRequest) {
  const user = await stackServerApp.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let ingredients: string[];
  try {
    const body = await request.json();
    ingredients = body.ingredients;
    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return NextResponse.json(
        { error: "ingredients must be a non-empty array" },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  try {
    const result = await generateRecipes(ingredients);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Recipe generation failed:", error);
    return NextResponse.json(
      { error: "Generation failed, please try again" },
      { status: 500 }
    );
  }
}
