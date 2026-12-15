import {
  nutritionGuide,
  nutritionVersion,
  officialNutrition,
} from "@/data/menu";

export function NutritionSource() {
  return (
    <p className="text-sm leading-6 text-black/70">
      Source:{" "}
      <a className="font-bold underline" href={nutritionGuide}>
        Raising Cane&apos;s {nutritionVersion} nutrition and allergen guide
        (PDF)
      </a>
      . Checked December 15, 2026. Recipes and portions can change. See the{" "}
      <a className="font-bold underline" href={officialNutrition}>
        latest official information
      </a>
      .
    </p>
  );
}
