"use client";

import { useEffect, useState } from "react";
import { getAllRecipes, getRecipesFromFirebase, addFavoriteToFirebase, removeFavoriteFromFirebase, getUserFavorites } from "@/lib/data";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";

export default function Recipe() {
  const [recipe, setRecipe] = useState(null);
  const [isFavorited, setIsFavorited] = useState(false);
  const router = useRouter();
  const { data: session, status } = useSession();

  // Check authentication
  useEffect(() => {
    if (status === "loading") return; // Still loading
    if (!session) {
      router.push("/signin");
      return;
    }
  }, [session, status, router]);

  useEffect(() => {
    if (!session) return;

    const loadRecipe = async () => {
      const id = localStorage.getItem("dish");
      if (!id) return;

      // Search in default recipes first
      const defaultRecipes = getAllRecipes();
      let foundRecipe = defaultRecipes.find((r) => r.id === id);
      
      // If not found, search in Firebase recipes
      if (!foundRecipe) {
        const firebaseRecipes = await getRecipesFromFirebase();
        foundRecipe = firebaseRecipes.find((r) => r.id === id);
      }
      
      setRecipe(foundRecipe ?? null);

      // Check if recipe is favorited
      if (foundRecipe) {
        const userFavs = await getUserFavorites(session.user.email);
        setIsFavorited(userFavs.includes(foundRecipe.id));
      }

      // Add to recent
      const recent = JSON.parse(localStorage.getItem("recent")) || [];
      if (!recent.includes(id)) {
        recent.unshift(id);
        if (recent.length > 5) recent.pop();
        localStorage.setItem("recent", JSON.stringify(recent));
      }
    };

    loadRecipe();
  }, [session]);

  // Show loading while checking auth
  if (status === "loading") {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </main>
    );
  }

  // Don't render if not authenticated
  if (!session) {
    return null;
  }

  const toggleFav = async () => {
    if (!recipe?.id || !session?.user?.email) return;

    try {
      if (isFavorited) {
        await removeFavoriteFromFirebase(session.user.email, recipe.id);
      } else {
        await addFavoriteToFirebase(session.user.email, recipe.id);
      }
      setIsFavorited(!isFavorited);
    } catch (error) {
      alert("Error updating favorite: " + error.message);
    }
  };

  if (!recipe) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white shadow rounded-2xl p-6 text-center max-w-md w-full">
          <h1 className="text-2xl font-black mb-2">Recipe not found</h1>
          <p className="text-gray-600 mb-4">
            Please go back and select a recipe again.
          </p>
          <button
            onClick={() => router.push("/recipes")}
            className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold"
          >
            Back to Recipes
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-gray-50 min-h-screen">
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative">
        <div className="w-full aspect-[16/9] bg-gray-200 overflow-hidden">
          <img
            src={recipe?.image || "/food1.jpg"}
            className="w-full h-full object-cover object-center"
            alt={recipe.title}
          />
        </div>

        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl font-black leading-tight">{recipe.title}</h1>
            <p className="text-lg mt-2">{recipe.country} • {recipe.meal}</p>
          </div>
        </div>
      </motion.section>

      <section className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Metadata cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-bold mb-2">Select Country</h2>
            <p className="text-2xl font-black">
              {recipe.country} {recipe.country === "Nigeria" ? "🇳🇬" : ""}
              {recipe.country === "Ethiopia" ? "🇪🇹" : ""}
              {recipe.country === "South Africa" ? "🇿🇦" : ""}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-bold mb-2">Select Meal</h2>
            <p className="text-2xl font-black">{recipe.meal}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-bold mb-2">Contact Email</h2>
          <p className="text-xl font-semibold text-gray-800">
            abachafoodlover@gmail.com
          </p>
        </div>

        {/* Ingredients */}
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Ingredients</h2>
            <button onClick={toggleFav} className="text-2xl" aria-label="Toggle favorite">
              {isFavorited ? "❤️" : "🤍"}
            </button>
          </div>
          <ul className="list-disc list-inside space-y-2">
            {recipe.ingredients.map((ing, i) => (
              <li key={`${ing}-${i}`}>{ing}</li>
            ))}
          </ul>
        </div>

        {/* Steps */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-2xl font-bold mb-4">Steps</h2>
          <ol className="list-decimal list-inside space-y-2">
            {recipe.steps.map((step, i) => (
              <li key={`${step}-${i}`}>{step}</li>
            ))}
          </ol>
        </div>

        {/* Optional video URL */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-2xl font-bold mb-2">Video URL (optional)</h2>
          {recipe.videoUrl ? (
            <a
              href={recipe.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-orange-600 font-semibold underline break-all"
            >
              {recipe.videoUrl}
            </a>
          ) : (
            <p className="text-gray-500">No video provided for this recipe.</p>
          )}
        </div>

        <div className="text-center mt-2">
          <button
            onClick={() => router.push("/recipes")}
            className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold"
          >
            Back
          </button>
        </div>
      </section>
    </main>
  );
}
