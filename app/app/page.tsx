"use client";

import { useState } from "react";
import { IngredientInput } from "@/components/IngredientInput";
import { RecipeGrid } from "@/components/RecipeGrid";
import { UpgradePanel } from "@/components/UpgradePanel";
import type { GenerateResponse } from "@/lib/types";

type State =
  | { phase: "idle" }
  | { phase: "loading" }
  | { phase: "results"; data: GenerateResponse; showBonus: boolean }
  | { phase: "error"; message: string };

export default function AppPage() {
  const [state, setState] = useState<State>({ phase: "idle" });

  async function generate(ingredients: string[]) {
    setState({ phase: "loading" });
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data: GenerateResponse = await res.json();
      setState({ phase: "results", data, showBonus: false });
    } catch {
      setState({ phase: "error", message: "Something went wrong. Please try again." });
    }
  }

  async function suggestDifferent() {
    if (state.phase !== "results") return;
    // Re-generate — Claude will return a different upgradeIngredient
    const currentIngredients = state.data.recipes[0]?.ingredients ?? [];
    setState({ phase: "loading" });
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients: currentIngredients }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data: GenerateResponse = await res.json();
      setState({ phase: "results", data, showBonus: false });
    } catch {
      setState({ phase: "error", message: "Something went wrong. Please try again." });
    }
  }

  function acceptUpgrade() {
    if (state.phase !== "results") return;
    setState({ ...state, showBonus: true });
  }

  const isLoading = state.phase === "loading";

  return (
    <div className="space-y-10">
      <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
        <IngredientInput onGenerate={generate} isLoading={isLoading} />
      </section>

      {state.phase === "error" && (
        <p className="text-red-600 text-sm">{state.message}</p>
      )}

      {state.phase === "results" && (
        <>
          <RecipeGrid
            recipes={state.data.recipes}
            title="Recipes you can make now"
            variant="base"
          />

          {!state.showBonus && (
            <UpgradePanel
              ingredient={state.data.upgradeIngredient}
              onAccept={acceptUpgrade}
              onSuggestDifferent={suggestDifferent}
              isLoading={isLoading}
            />
          )}

          {state.showBonus && (
            <RecipeGrid
              recipes={state.data.bonusRecipes}
              title={`Bonus recipes with ${state.data.upgradeIngredient}`}
              variant="bonus"
            />
          )}
        </>
      )}
    </div>
  );
}
