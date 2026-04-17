import type { Recipe } from "@/lib/types";
import { RecipeCard } from "./RecipeCard";

type Props = {
  recipes: Recipe[];
  variant?: "base" | "bonus";
  title?: string;
};

export function RecipeGrid({ recipes, variant = "base", title }: Props) {
  return (
    <section>
      {title && (
        <h2 className="text-xl font-bold text-gray-900 mb-4">{title}</h2>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recipes.map((recipe, i) => (
          <RecipeCard key={i} recipe={recipe} variant={variant} />
        ))}
      </div>
    </section>
  );
}
