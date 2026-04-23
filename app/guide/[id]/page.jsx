"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function GuideDetail() {
  const { id } = useParams();
  const [steps, setSteps] = useState([]);
  const [checked, setChecked] = useState([]);

  const guidesData = {
    basics: [
      "Learn how to hold a knife properly",
      "Understand heat levels",
      "Practice cutting vegetables",
      "Learn basic frying techniques",
      "Understand seasoning"
    ],
    ingredients: [
      "Know common African spices",
      "Understand palm oil usage",
      "Learn about grains (rice, millet)",
      "Explore vegetables used",
      "Understand protein choices"
    ],
    tips: [
      "Prep ingredients before cooking",
      "Clean as you go",
      "Taste food regularly",
      "Control heat properly",
      "Use fresh ingredients"
    ]
  };

  const guideLabels = {
    basics: "Cooking Basics",
    ingredients: "African Ingredients",
    tips: "Cooking Tips"
  };

  useEffect(() => {
    if (id) {
      const saved = JSON.parse(localStorage.getItem(id + "-progress")) || [];
      setChecked(saved);
      setSteps(guidesData[id] || []);
    }
  }, [id]);

  if (!steps.length) {
    return (
      <main className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <p className="text-gray-600">Loading guide...</p>
      </main>
    );
  }

  const toggleStep = (index) => {
    let updated;

    if (checked.includes(index)) {
      updated = checked.filter((i) => i !== index);
    } else {
      updated = [...checked, index];
    }

    setChecked(updated);
    localStorage.setItem(id + "-progress", JSON.stringify(updated));
  };

  const progress = Math.round((checked.length / steps.length) * 100);

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/guide" className="text-orange-600 hover:text-orange-700 mb-4 inline-block">
          ← Back to Guides
        </Link>

        <h1 className="text-4xl font-bold text-orange-600 mb-2">
          {guideLabels[id] || id}
        </h1>

        <p className="text-gray-600 mb-6">
          Complete each step to master this guide.
        </p>

        {/* Progress Bar */}
        <div className="mb-8 bg-gray-200 rounded-full h-3">
          <motion.div
            className="bg-orange-500 h-3 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className={`p-4 rounded-lg shadow flex justify-between items-center transition-colors ${
                checked.includes(i)
                  ? "bg-green-100 border-l-4 border-green-500"
                  : "bg-white border-l-4 border-orange-500"
              }`}
            >
              <div className="flex items-center gap-3 flex-1">
                <span className="text-2xl">{checked.includes(i) ? "✅" : "⭕"}</span>
                <span className={checked.includes(i) ? "line-through text-gray-500" : ""}>
                  {step}
                </span>
              </div>

              <button
                onClick={() => toggleStep(i)}
                className={`px-4 py-2 rounded font-semibold transition-colors ${
                  checked.includes(i)
                    ? "bg-green-500 text-white hover:bg-green-600"
                    : "bg-orange-500 text-white hover:bg-orange-600"
                }`}
              >
                {checked.includes(i) ? "Undo" : "Done"}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Progress Summary */}
        <div className="mt-8 text-center">
          <p className="text-lg font-semibold text-gray-700">
            Progress: {checked.length} / {steps.length} steps ({progress}%)
          </p>
          {progress === 100 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="mt-4 text-4xl"
            >
              🎉 Congratulations! Guide Completed!
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}
