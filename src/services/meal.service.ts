const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export const getCategories = async () => {
  const res = await fetch(`${BASE_URL}/categories.php`);
  if (!res.ok) throw new Error("Failed to fetch Categories");
  return res.json();
};

export const getMealsByCategory = async (category: string) => {
  const res = await fetch(`${BASE_URL}/filter.php?c=${category}`);
  if (!res.ok) throw new Error("Failed to fetch meals");
  return res.json();
};

export const getMealDetails = async (id: string) => {
  const res = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
  if (!res.ok) throw new Error("Failed to fetch meal Details");
  // const data = await ;
  return res.json();
};
