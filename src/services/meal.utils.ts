import { MealDetails } from "../types/meal";

export const extractIngradients = (meal: MealDetails) => {
  const ingradients: { ingradient: string; measure: string }[] = [];

  for (let i = 0; i < 20; i++) {
    const ingradient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ingradient && ingradient.trim()) {
      ingradients.push({
        ingradient,
        measure: measure ?? "",
      });
    }
  }

  return ingradients;
};
