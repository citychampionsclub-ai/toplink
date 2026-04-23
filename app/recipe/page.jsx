"use client";

import { useEffect, useState } from "react";
import { getRecipeById } from "@/lib/data";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";

export default function Recipe() {
  const [recipe, setRecipe] = useState(null);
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
    if (session) {
      const id = localStorage.getItem("dish");
      if (id) {
        const data = getRecipeById(id);
        setRecipe(data);

        // Add to recent
        const recent = JSON.parse(localStorage.getItem("recent")) || [];
        if (!recent.includes(id)) {
          recent.unshift(id);
          if (recent.length > 5) recent.pop();
          localStorage.setItem("recent", JSON.stringify(recent));
        }
      }
    }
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

  const toggleFav = () => {
    const key = recipe.id + "-fav";
    const current = localStorage.getItem(key) === "true";
    localStorage.setItem(key, (!current).toString());
    // Could add state to update UI
  };

  if (!recipe) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main className="bg-gray-50 min-h-screen">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative"
      >
        <img
          src={recipe.image}
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl font-black">{recipe.title}</h1>
            <p className="text-lg">{recipe.country} • {recipe.meal}</p>
          </div>
        </div>
      </motion.section>

      <section className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Ingredients</h2>
            <button
              onClick={toggleFav}
              className="text-red-500 text-2xl"
            >
              ❤️
            </button>
          </div>
          <ul className="list-disc list-inside space-y-2">
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 mt-6">
          <h2 className="text-2xl font-bold mb-4">Steps</h2>
          <ol className="list-decimal list-inside space-y-2">
            {recipe.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => router.back()}
            className="bg-orange-500 text-white px-6 py-3 rounded-full"
          >
            Back
          </button>
        </div>
      </section>
    </main>
  );
}