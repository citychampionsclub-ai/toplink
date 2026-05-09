"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { addRecipeToFirebase } from "@/lib/data";

/* 🌍 AFRICAN COUNTRIES WITH FLAGS */
const africanCountries = [
  { name: "Algeria", code: "DZ" },
  { name: "Angola", code: "AO" },
  { name: "Benin", code: "BJ" },
  { name: "Botswana", code: "BW" },
  { name: "Burkina Faso", code: "BF" },
  { name: "Burundi", code: "BI" },
  { name: "Cabo Verde", code: "CV" },
  { name: "Cameroon", code: "CM" },
  { name: "Central African Republic", code: "CF" },
  { name: "Chad", code: "TD" },
  { name: "Comoros", code: "KM" },
  { name: "Congo (Brazzaville)", code: "CG" },
  { name: "Congo (Kinshasa)", code: "CD" },
  { name: "Djibouti", code: "DJ" },
  { name: "Egypt", code: "EG" },
  { name: "Equatorial Guinea", code: "GQ" },
  { name: "Eritrea", code: "ER" },
  { name: "Eswatini", code: "SZ" },
  { name: "Ethiopia", code: "ET" },
  { name: "Gabon", code: "GA" },
  { name: "Gambia", code: "GM" },
  { name: "Ghana", code: "GH" },
  { name: "Guinea", code: "GN" },
  { name: "Guinea-Bissau", code: "GW" },
  { name: "Ivory Coast", code: "CI" },
  { name: "Kenya", code: "KE" },
  { name: "Lesotho", code: "LS" },
  { name: "Liberia", code: "LR" },
  { name: "Libya", code: "LY" },
  { name: "Madagascar", code: "MG" },
  { name: "Malawi", code: "MW" },
  { name: "Mali", code: "ML" },
  { name: "Mauritania", code: "MR" },
  { name: "Mauritius", code: "MU" },
  { name: "Morocco", code: "MA" },
  { name: "Mozambique", code: "MZ" },
  { name: "Namibia", code: "NA" },
  { name: "Niger", code: "NE" },
  { name: "Nigeria", code: "NG" },
  { name: "Rwanda", code: "RW" },
  { name: "Sao Tome and Principe", code: "ST" },
  { name: "Senegal", code: "SN" },
  { name: "Seychelles", code: "SC" },
  { name: "Sierra Leone", code: "SL" },
  { name: "Somalia", code: "SO" },
  { name: "South Africa", code: "ZA" },
  { name: "South Sudan", code: "SS" },
  { name: "Sudan", code: "SD" },
  { name: "Tanzania", code: "TZ" },
  { name: "Togo", code: "TG" },
  { name: "Tunisia", code: "TN" },
  { name: "Uganda", code: "UG" },
  { name: "Zambia", code: "ZM" },
  { name: "Zimbabwe", code: "ZW" },
].sort((a, b) => a.name.localeCompare(b.name));

/* 🇳🇬 FLAG GENERATOR */
const getFlag = (code) =>
  code
    .toUpperCase()
    .replace(/./g, (c) =>
      String.fromCodePoint(127397 + c.charCodeAt())
    );

export default function ShareRecipe() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // All useState hooks must be at the top
  const [form, setForm] = useState({
    title: "",
    meal: "",
    email: "",
    video: "",
    country: "",
  });

  const [ingredients, setIngredients] = useState([""]);
  const [steps, setSteps] = useState([""]);
  const [image, setImage] = useState("");
  const [preview, setPreview] = useState("");
  const [countrySearch, setCountrySearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const dropdownRef = useRef(null);

  // Auto-fill email from session
  useEffect(() => {
    if (session?.user?.email) {
      setForm((prev) => ({ ...prev, email: session.user.email }));
    }
  }, [session]);

  // Check authentication
  useEffect(() => {
    if (status === "loading") return; // Still loading
    if (!session) {
      router.push("/signin");
      return;
    }
  }, [session, status, router]);

  const filteredCountries = africanCountries.filter((c) =>
    c.name.toLowerCase().includes(countrySearch.toLowerCase())
  );

  /* ⌨️ KEYBOARD NAV */
  const handleKeyDown = (e) => {
    if (!showDropdown) return;

    if (e.key === "ArrowDown") {
      setActiveIndex((prev) =>
        prev < filteredCountries.length - 1 ? prev + 1 : prev
      );
    }

    if (e.key === "ArrowUp") {
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
    }

    if (e.key === "Enter") {
      const selected = filteredCountries[activeIndex];
      if (selected) selectCountry(selected);
    }

    if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };

  const selectCountry = (c) => {
    setForm({ ...form, country: c.name });
    setCountrySearch("");
    setShowDropdown(false);
  };

  /* CLOSE ON OUTSIDE CLICK */
  useEffect(() => {
    const handleClick = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  /* IMAGE */
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreview(url);
    setImage(url);
  };

  /* INGREDIENTS */
  const updateIngredient = (val, i) => {
    const arr = [...ingredients];
    arr[i] = val;
    setIngredients(arr);
  };

  const addIngredient = () => setIngredients([...ingredients, ""]);
  const removeIngredient = (i) =>
    setIngredients(ingredients.filter((_, idx) => idx !== i));

  /* STEPS */
  const updateStep = (val, i) => {
    const arr = [...steps];
    arr[i] = val;
    setSteps(arr);
  };

  const addStep = () => setSteps([...steps, ""]);
  const removeStep = (i) =>
    setSteps(steps.filter((_, idx) => idx !== i));

  /* SUBMIT */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newRecipe = {
      title: form.title,
      meal: form.meal,
      email: form.email,
      video: form.video,
      country: form.country,
      ingredients: ingredients.filter(Boolean),
      steps: steps.filter(Boolean),
      image,
      userId: session?.user?.email,
    };

    try {
      await addRecipeToFirebase(newRecipe);
      alert("Recipe submitted successfully!");

      setForm({ title: "", meal: "", email: "", video: "", country: "" });
      setIngredients([""]);
      setSteps([""]);
      setImage("");
      setPreview("");
    } catch (error) {
      alert("Error submitting recipe: " + error.message);
    }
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
    <main className="bg-gray-50 min-h-screen" onKeyDown={handleKeyDown}>


      {/* HEADER */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16 text-center">
        <h1 className="text-4xl font-black">Share Your Recipe 🍲</h1>
        <p>Contribute to the community</p>
      </section>

      <form className="max-w-3xl mx-auto p-6 space-y-8" onSubmit={handleSubmit}>

        {/* TITLE */}
        <input
          type="text"
          placeholder="Name of Food"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full p-3 border rounded-lg"
          required
        />

        {/* 🌍 COUNTRY SELECTOR */}
        <div ref={dropdownRef} className="relative">
          <input
            type="text"
            placeholder="Select Country"
            value={countrySearch || form.country}
            onFocus={() => setShowDropdown(true)}
            onChange={(e) => {
              setCountrySearch(e.target.value);
              setShowDropdown(true);
              setActiveIndex(0);
            }}
            className="w-full p-3 border rounded-lg"
          />

          {showDropdown && (
            <div className="absolute z-50 bg-white border w-full max-h-60 overflow-y-auto rounded shadow">
              {filteredCountries.map((c, i) => (
                <div
                  key={c.code}
                  onClick={() => selectCountry(c)}
                  className={`p-2 cursor-pointer flex gap-2 ${
                    i === activeIndex ? "bg-orange-100" : ""
                  }`}
                >
                  <span>{getFlag(c.code)}</span>
                  {c.name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* MEAL */}
        <select
          value={form.meal}
          onChange={(e) => setForm({ ...form, meal: e.target.value })}
          className="w-full p-3 border rounded-lg"
          required
        >
          <option value="">Select Meal</option>
          <option>Breakfast</option>
          <option>Lunch</option>
          <option>Dinner</option>
        </select>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Contact Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full p-3 border rounded-lg"
          required
          readOnly
        />

        {/* INGREDIENTS */}
        <div>
          <h3 className="font-bold mb-2">Ingredients</h3>
          {ingredients.map((item, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input
                value={item}
                onChange={(e) => updateIngredient(e.target.value, i)}
                className="flex-1 p-2 border rounded"
              />
              {i > 0 && (
                <button type="button" onClick={() => removeIngredient(i)}>
                  ❌
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={addIngredient} className="text-orange-500">
            + Add Ingredient
          </button>
        </div>

        {/* STEPS */}
        <div>
          <h3 className="font-bold mb-2">Steps</h3>
          {steps.map((step, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input
                value={step}
                onChange={(e) => updateStep(e.target.value, i)}
                className="flex-1 p-2 border rounded"
              />
              {i > 0 && (
                <button type="button" onClick={() => removeStep(i)}>
                  ❌
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={addStep} className="text-orange-500">
            + Add Step
          </button>
        </div>

        {/* IMAGE */}
        <input type="file" accept="image/*" onChange={handleImage} />
        {preview && <img src={preview} className="h-40 w-full object-cover rounded" />}

        {/* VIDEO */}
        <input
          type="text"
          placeholder="Video URL"
          value={form.video}
          onChange={(e) => setForm({ ...form, video: e.target.value })}
          className="w-full p-3 border rounded-lg"
          required
        />

        {/* SUBMIT */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold"
        >
          Submit Recipe
        </motion.button>
      </form>
    </main>
  );
}
