"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getAllRecipes, getRecipesFromFirebase, getUserFavorites, removeFavoriteFromFirebase } from "@/lib/data";
import { useSession } from "next-auth/react";

export default function Favorites() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [favorites, setFavorites] = useState([]);
  const [recent, setRecent] = useState([]);
  const [search, setSearch] = useState("");

  // Check authentication
  useEffect(() => {
    if (status === "loading") return; // Still loading
    if (!session) {
      router.push("/signin");
      return;
    }
  }, [session, status, router]);

  // LOAD FAVORITES + RECENT (including user recipes)
  useEffect(() => {
    if (session) {
      const loadFavorites = async () => {
        const defaultRecipes = getAllRecipes();
        const firebaseRecipes = await getRecipesFromFirebase();
        const allRecipes = [...defaultRecipes, ...firebaseRecipes];
        
        // Get favorites from Firebase
        const favIds = await getUserFavorites(session.user.email);
        const favs = allRecipes.filter((recipe) => favIds.includes(recipe.id));
        setFavorites(favs);

        // For now, keep recent in localStorage as it's view history, not user data
        const recentData = JSON.parse(localStorage.getItem("recent")) || [];
        const mappedRecent = recentData
          .filter((id) => allRecipes.find(r => r.id === id))
          .map((id) => allRecipes.find(r => r.id === id));

        setRecent(mappedRecent);
      };

      loadFavorites();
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

  // OPEN RECIPE
  const openRecipe = (id) => {
    localStorage.setItem("dish", id);
    router.push("/recipe");
  };

  // REMOVE FAVORITE
  const removeFav = async (id) => {
    try {
      await removeFavoriteFromFirebase(session.user.email, id);
      setFavorites((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      alert("Error removing favorite: " + error.message);
    }
  };

  // FILTER SEARCH
  const filtered = favorites.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="bg-gray-50 min-h-screen">

      {/* HEADER */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16 text-center">
        <h1 className="text-4xl font-black">Your Favorites ❤️</h1>
        <p className="mt-2">All your saved recipes in one place</p>
      </section>

      <section className="max-w-6xl mx-auto p-6">

        {/* SEARCH */}
        <div className="mb-8 text-center">
          <input
            type="text"
            placeholder="Search favorites..."
            className="px-4 py-3 rounded-lg border w-full max-w-md"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* RECENTLY VIEWED */}
        {recent.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-4 text-orange-600">
              Recently Viewed 👀
            </h2>

            <div className="flex gap-4 overflow-x-auto">
              {recent.map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => openRecipe(item.id)}
                  className="min-w-[200px] bg-white rounded-xl shadow cursor-pointer overflow-hidden"
                >
                  <div className="w-full aspect-[4/3] bg-gray-200 overflow-hidden">
                    <img
                      src={item?.image || "/food1.jpg"}
                      className="w-full h-full object-cover object-center"
                      alt={item.title}
                    />
                  </div>
                  <p className="p-2 text-sm font-semibold truncate">
                    {item.title}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* FAVORITES GRID */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-gray-600">
              No favorites found 🍲
            </h2>
            <p className="mt-2 text-gray-500">
              Save recipes to see them here
            </p>

            <button
              onClick={() => router.push("/recipes")}
              className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-full"
            >
              Browse Recipes
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">

            {filtered.map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-2xl shadow overflow-hidden"
                >
                  <div className="w-full aspect-[4/3] bg-gray-200 overflow-hidden">
                    <img
                      src={item?.image || "/food1.jpg"}
                      className="w-full h-full object-cover object-center"
                      alt={item.title}
                    />
                  </div>

                <div className="p-4">
                  <h2 className="text-xl font-bold">{item.title}</h2>
                  <p className="text-sm text-gray-500">
                    🌍 {item.country}
                  </p>

                  <div className="flex justify-between mt-4">
                    <button
                      onClick={() => openRecipe(item.id)}
                      className="text-orange-500 font-semibold"
                    >
                      View →
                    </button>

                    <button
                      onClick={() => removeFav(item.id)}
                      className="text-red-500"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}

          </div>
        )}

      </section>
    </main>
  );
}
