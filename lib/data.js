export const recipes = [
  {
    id: "jollof",
    title: "Jollof Rice",
    country: "Nigeria",
    meal: "Lunch",
    image: "/jollof.jpg",
    ingredients: ["Rice", "Tomatoes", "Onions", "Pepper", "Oil"],
    steps: ["Cook rice", "Make sauce", "Mix together"],
  },
  {
    id: "egusi",
    title: "Egusi Soup",
    country: "Nigeria",
    meal: "Dinner",
    image: "/egusi.jpg",
    ingredients: ["Egusi seeds", "Palm oil", "Meat", "Vegetables"],
    steps: ["Grind egusi", "Cook meat", "Add egusi", "Simmer"],
  },
  {
    id: "injera",
    title: "Injera",
    country: "Ethiopia",
    meal: "Breakfast",
    image: "/injera.jpg",
    ingredients: ["Teff flour", "Water"],
    steps: ["Mix flour and water", "Ferment", "Cook on griddle"],
  },
  {
    id: "bunny",
    title: "Bunny Chow",
    country: "South Africa",
    meal: "Lunch",
    image: "/food2.jpg",
    ingredients: ["Bread", "Curry", "Potatoes"],
    steps: ["Make curry", "Hollow bread", "Fill with curry"],
  },
];

export function getAllRecipes() {
  // In browser environment, merge with user recipes from localStorage
  if (typeof window !== "undefined") {
    const userRecipes = JSON.parse(localStorage.getItem("user-recipes")) || [];
    return [...recipes, ...userRecipes];
  }
  return recipes;
}

export function getRecipeById(id) {
  const allRecipes = getAllRecipes();
  return allRecipes.find((r) => r.id === id);
}
