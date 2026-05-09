import { db } from "@/config/firebase.config";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

// Default recipes
export const recipes = [
  {
    id: "jollof",
    title: "Jollof Rice",
    country: "Nigeria",
    meal: "Lunch",
    image: "/jollof.jpg",
    ingredients: ["Rice", "Tomatoes", "Onions", "Pepper", "Oil"],
    steps: ["Cook rice", "Make sauce", "Mix together"],
    isDefault: true,
  },
  {
    id: "egusi",
    title: "Egusi Soup",
    country: "Nigeria",
    meal: "Dinner",
    image: "/egusi.jpg",
    ingredients: ["Egusi seeds", "Palm oil", "Meat", "Vegetables"],
    steps: ["Grind egusi", "Cook meat", "Add egusi", "Simmer"],
    isDefault: true,
  },
  {
    id: "injera",
    title: "Injera",
    country: "Ethiopia",
    meal: "Breakfast",
    image: "/injera.jpg",
    ingredients: ["Teff flour", "Water"],
    steps: ["Mix flour and water", "Ferment", "Cook on griddle"],
    isDefault: true,
  },
  {
    id: "bunny",
    title: "Bunny Chow",
    country: "South Africa",
    meal: "Lunch",
    image: "/food2.jpg",
    ingredients: ["Bread", "Curry", "Potatoes"],
    steps: ["Make curry", "Hollow bread", "Fill with curry"],
    isDefault: true,
  },
];

// Get all recipes (default + Firebase shared recipes)
export function getAllRecipes() {
  return recipes;
}

// Get recipes from Firebase
export async function getRecipesFromFirebase() {
  try {
    const querySnapshot = await getDocs(collection(db, "recipes"));
    const firebaseRecipes = [];
    querySnapshot.forEach((doc) => {
      firebaseRecipes.push({
        id: doc.id,
        ...doc.data(),
        isDefault: false,
      });
    });
    return firebaseRecipes;
  } catch (error) {
    console.error("Error fetching recipes from Firebase:", error);
    return [];
  }
}

// Get local recipes (kept for backwards compatibility)
export function getLocalRecipes() {
  if (typeof window !== "undefined" && window.localStorage) {
    return JSON.parse(window.localStorage.getItem("user-recipes")) || [];
  }
  return [];
}

// Add recipe to Firebase
export async function addRecipeToFirebase(recipeData) {
  try {
    const docRef = await addDoc(collection(db, "recipes"), {
      ...recipeData,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding recipe to Firebase:", error);
    throw error;
  }
}

// Get recipe by ID
export function getRecipeById(id) {
  const allRecipes = getAllRecipes();
  return allRecipes.find((r) => r.id === id);
}

// Get user favorites from Firebase
export async function getUserFavorites(userId) {
  try {
    const querySnapshot = await getDocs(
      query(collection(db, "favorites"), where("userId", "==", userId))
    );
    const favorites = [];
    querySnapshot.forEach((doc) => {
      favorites.push(doc.data().recipeId);
    });
    return favorites;
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return [];
  }
}

// Add favorite to Firebase
export async function addFavoriteToFirebase(userId, recipeId) {
  try {
    await addDoc(collection(db, "favorites"), {
      userId,
      recipeId,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error("Error adding favorite:", error);
    throw error;
  }
}

// Remove favorite from Firebase
export async function removeFavoriteFromFirebase(userId, recipeId) {
  try {
    const querySnapshot = await getDocs(
      query(
        collection(db, "favorites"),
        where("userId", "==", userId),
        where("recipeId", "==", recipeId)
      )
    );
    querySnapshot.forEach((doc) => {
      deleteDoc(doc.ref);
    });
  } catch (error) {
    console.error("Error removing favorite:", error);
    throw error;
  }
}

// Get recipes by category (meal type)
export async function getRecipesByCategory(category) {
  try {
    const allRecipes = getAllRecipes();
    const firebaseRecipes = await getRecipesFromFirebase();
    const combined = [...allRecipes, ...firebaseRecipes];
    return combined.filter((r) => r.meal === category);
  } catch (error) {
    console.error("Error fetching recipes by category:", error);
    return [];
  }
}

// Get all categories
export async function getAllCategories() {
  try {
    const allRecipes = getAllRecipes();
    const firebaseRecipes = await getRecipesFromFirebase();
    const combined = [...allRecipes, ...firebaseRecipes];
    const categories = new Set(combined.map((r) => r.meal));
    return Array.from(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}
