"use client";

import { useEffect, useState } from "react";
import { getAllRecipes } from "@/lib/data";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function Dashboard() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [allRecipes, setAllRecipes] = useState([]);
  const [myRecipes, setMyRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);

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
      const all = getAllRecipes();
      setAllRecipes(all);

      const user = JSON.parse(localStorage.getItem("user-recipes")) || [];
      setMyRecipes(user);

      const favs = all.filter(
        (r) => localStorage.getItem(r.id + "-fav") === "true"
      );
      setFavorites(favs);
    }
  }, [session]);

  const openRecipe = (id) => {
    localStorage.setItem("dish", id);
    router.push("/recipe");
  };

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

  return (
    <main className="bg-gray-50 min-h-screen">

      {/* HEADER */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16 text-center">
        <h1 className="text-4xl font-black">My Dashboard 📊</h1>
        <p>Your activity, recipes, and favorites</p>
      </section>

      <div className="max-w-6xl mx-auto p-6 space-y-12">

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-3xl font-bold">{allRecipes.length}</h2>
            <p className="text-gray-500">Total Recipes</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-3xl font-bold">{myRecipes.length}</h2>
            <p className="text-gray-500">My Recipes</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-3xl font-bold">{favorites.length}</h2>
            <p className="text-gray-500">Favorites</p>
          </div>
        </div>

        {/* MY RECIPES */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-orange-600">
            My Recipes 🍲
          </h2>

          {myRecipes.length === 0 ? (
            <p className="text-gray-500">
              You haven't added any recipes yet.
            </p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {myRecipes.map((r) => (
                <div
                  key={r.id}
                  onClick={() => openRecipe(r.id)}
                  className="bg-white rounded-xl shadow cursor-pointer overflow-hidden"
                >
                  <img
                    src={r.image}
                    className="h-40 w-full object-cover"
                  />
                  <p className="p-3 font-semibold">{r.title}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* FAVORITES */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-red-500">
            Favorites ❤️
          </h2>

          {favorites.length === 0 ? (
            <p className="text-gray-500">No favorites yet.</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {favorites.map((r) => (
                <div
                  key={r.id}
                  onClick={() => openRecipe(r.id)}
                  className="bg-white rounded-xl shadow cursor-pointer overflow-hidden"
                >
                  <img
                    src={r.image}
                    className="h-40 w-full object-cover"
                  />
                  <p className="p-3">{r.title}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ALL RECIPES */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-green-600">
            All Recipes 🌍
          </h2>

          {allRecipes.length === 0 ? (
            <p className="text-gray-500">No recipes available.</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {allRecipes.map((r) => (
                <div
                  key={r.id}
                  onClick={() => openRecipe(r.id)}
                  className="bg-white rounded-xl shadow cursor-pointer overflow-hidden hover:shadow-lg transition"
                >
                  <img
                    src={r.image}
                    className="h-40 w-full object-cover"
                  />
                  <div className="p-3">
                    <p className="font-semibold">{r.title}</p>
                    <p className="text-xs text-gray-500">{r.country} • {r.meal}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </main>
  );
}