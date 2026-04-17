import type { Recipe } from "@/lib/types";

const difficultyColors: Record<Recipe["difficulty"], string> = {
  Easy: "bg-green-100 text-green-800",
  Medium: "bg-yellow-100 text-yellow-800",
  Hard: "bg-red-100 text-red-800",
};

type Props = {
  recipe: Recipe;
  variant?: "base" | "bonus";
};

export function RecipeCard({ recipe, variant = "base" }: Props) {
  return (
    <div
      className={`rounded-2xl p-6 shadow-sm border ${
        variant === "bonus"
          ? "border-amber-200 bg-amber-50"
          : "border-gray-200 bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-semibold text-lg text-gray-900 leading-snug">
          {recipe.title}
        </h3>
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full shrink-0 ${
            difficultyColors[recipe.difficulty]
          }`}
        >
          {recipe.difficulty}
        </span>
      </div>

      <p className="text-sm text-gray-500 mb-4">⏱ {recipe.prepTime}</p>

      <div className="mb-4">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
          Ingredients
        </h4>
        <ul className="text-sm text-gray-700 space-y-1">
          {recipe.ingredients.map((ing, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
              {ing}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
          Instructions
        </h4>
        <ol className="text-sm text-gray-700 space-y-2">
          {recipe.steps.map((step, i) => (
            <li key={i} className="flex gap-2">
              <span className="font-semibold text-gray-400 shrink-0">
                {i + 1}.
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
