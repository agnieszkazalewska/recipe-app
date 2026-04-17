"use client";

type Props = {
  ingredient: string;
  onAccept: () => void;
  onSuggestDifferent: () => void;
  isLoading: boolean;
};

export function UpgradePanel({
  ingredient,
  onAccept,
  onSuggestDifferent,
  isLoading,
}: Props) {
  return (
    <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-6">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">✨</span>
        <h2 className="font-bold text-indigo-900 text-lg">Unlock more recipes</h2>
      </div>
      <p className="text-indigo-700 mb-5">
        Add{" "}
        <span className="font-semibold text-indigo-900">
          {ingredient}
        </span>{" "}
        to unlock 5 more recipe options.
      </p>
      <div className="flex items-center gap-4">
        <button
          onClick={onAccept}
          disabled={isLoading}
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white
                     hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed
                     transition-colors duration-150"
        >
          Accept — show bonus recipes
        </button>
        <button
          onClick={onSuggestDifferent}
          disabled={isLoading}
          className="text-sm text-indigo-600 hover:underline disabled:opacity-50
                     disabled:cursor-not-allowed"
        >
          Suggest a different ingredient
        </button>
      </div>
    </div>
  );
}
