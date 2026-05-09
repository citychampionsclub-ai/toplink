"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getAllRecipes, getRecipesFromFirebase } from "@/lib/data";

export default function CategoryClient() {
  const router = useRouter();
  const [allRecipes, setAllRecipes] = useState([]);

  const [country, setCountry] = useState("All");
  const [meal, setMeal] = useState("All");
  const [search, setSearch] = useState("");

  const africanCountries = [
    "Algeria",
    "Angola",
    "Benin",
    "Botswana",
    "Burkina Faso",
    "Burundi",
    "Cabo Verde",
    "Cameroon",
    "Central African Republic",
    "Chad",
    "Comoros",
    "Congo",
    "Democratic Republic of the Congo",
    "Djibouti",
    "Egypt",
    "Equatorial Guinea",
    "Eritrea",
    "Eswatini",
    "Ethiopia",
    "Gabon",
    "Gambia",
    "Ghana",
    "Guinea",
    "Guinea-Bissau",
    "Ivory Coast",
    "Kenya",
    "Lesotho",
    "Liberia",
    "Libya",
    "Madagascar",
    "Malawi",
    "Mali",
    "Mauritania",
    "Mauritius",
    "Morocco",
    "Mozambique",
    "Namibia",
    "Niger",
    "Nigeria",
    "Rwanda",
    "São Tomé and Príncipe",
    "Senegal",
    "Seychelles",
    "Sierra Leone",
    "Somalia",
    "South Africa",
    "South Sudan",
    "Sudan",
    "Tanzania",
    "Togo",
    "Tunisia",
    "Uganda",
    "Zambia",
    "Zimbabwe",
  ].slice().sort((a, b) => a.localeCompare(b));

  // Load all recipes (default + Firebase) after mount
  useEffect(() => {
    const loadRecipes = async () => {
      const defaultRecipes = getAllRecipes();
      const firebaseRecipes = await getRecipesFromFirebase();
      setAllRecipes([...defaultRecipes, ...firebaseRecipes]);
    };
    
    loadRecipes();
  }, []);

  // FILTER LOGIC
  const filtered = allRecipes.filter((item) => {
    return (
      (country === "All" || item.country === country) &&
      (meal === "All" || item.meal === meal) &&
      item.title.toLowerCase().includes(search.toLowerCase())
    );
  });

  const openRecipe = (id) => {
    localStorage.setItem("dish", id);
    router.push("/recipe");
  };

  return (
    <main className="bg-gray-50 min-h-screen">

      {/* HEADER */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16 text-center">
        <h1 className="text-4xl font-black">Explore Categories 🌍</h1>
        <p className="mt-2">Find recipes by country and meal type</p>
      </section>

      <section className="max-w-6xl mx-auto p-6">

        {/* SEARCH */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search dishes..."
            className="w-full p-3 rounded-lg border"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* FILTERS */}
        <div className="flex flex-wrap gap-4 mb-10 items-center">
          <select
            className="p-3 rounded-lg border"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            <option value="All">All Countries</option>
            {africanCountries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            className="p-3 rounded-lg border"
            value={meal}
            onChange={(e) => setMeal(e.target.value)}
          >
            <option value="All">All Meals</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
          </select>
        </div>

        {/* RECIPES GRID */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
              {filtered.map((recipe) => (
            <motion.div
              key={recipe.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
              whileHover={{ scale: 1.05 }}
              onClick={() => openRecipe(recipe.id)}
            >
              <div className="w-full aspect-[4/3] bg-gray-200 overflow-hidden">
                <img
                  src={recipe?.image || "/food1.jpg"}
                  alt={recipe.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-4">
                <h3 className="text-xl font-bold mb-2">{recipe.title}</h3>
                <p className="text-gray-600">{recipe.country} • {recipe.meal}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center text-gray-500 mt-10">No recipes found matching your criteria.</p>
        )}

      </section>
    </main>
  );
}
