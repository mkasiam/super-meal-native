import { useQuery } from "@tanstack/react-query";
import {
  getCategories,
  getMealDetails,
  getMealsByCategory,
} from "./meal.service";
import { Category, MealDetails, MealSummary } from "../types/meal";

export const useCategories = () => {
  return useQuery<{ categories: Category[] }>({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
};

export const useMealsByCategory = (category: string) => {
  return useQuery<{ meals: MealSummary[] }>({
    queryKey: ["meals", category],
    queryFn: () => getMealsByCategory(category),
    enabled: !!category,
  });
};

export const useMealDetails = (id: string) => {
  return useQuery<{ meals: MealDetails[] }>({
    queryKey: ["meal", id],
    queryFn: () => getMealDetails(id),
    enabled: !!id,
  });
};
