"use client";

import { useState } from "react";

type Props = {
  onGenerate: (ingredients: string[]) => void;
  isLoading: boolean;
};

export function IngredientInput({ onGenerate, isLoading }: Props) {
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ingredients = text
      .split(/[,\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (ingredients.length > 0) onGenerate(ingredients);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label
        htmlFor="ingredients"
        className="block text-sm font-medium text-gray-700"
      >
        What ingredients do you have?
      </label>
      <textarea
        id="ingredients"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g. eggs, tomatoes, pasta, garlic&#10;(separate by comma or new line)"
        rows={4}
        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-900
                   placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500
                   focus:border-transparent resize-none"
      />
      <button
        type="submit"
        disabled={isLoading || !text.trim()}
        className="w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white
                   hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed
                   transition-colors duration-150"
      >
        {isLoading ? "Generating..." : "Generate Recipes"}
      </button>
    </form>
  );
}
