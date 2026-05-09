"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Guides() {
  const [guideProgress, setGuideProgress] = useState({});
  const [mounted, setMounted] = useState(false);

  const guides = [
    {
      id: "basics",
      title: "Cooking Basics",
      desc: "Learn essential cooking techniques",
      progress: "basics-progress",
      color: "bg-orange-100"
    },
    {
      id: "ingredients",
      title: "African Ingredients",
      desc: "Understand key African ingredients",
      progress: "ingredients-progress",
      color: "bg-green-100"
    },
    {
      id: "tips",
      title: "Kitchen Tips",
      desc: "Improve your cooking efficiency",
      progress: "tips-progress",
      color: "bg-red-100"
    }
  ];

  // Load progress from localStorage only on client side
  useEffect(() => {
    const progress = {};
    guides.forEach((g) => {
      progress[g.progress] = JSON.parse(localStorage.getItem(g.progress)) || [];
    });
    setGuideProgress(progress);
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <main className="bg-gray-50 min-h-screen p-6 flex items-center justify-center">
        <p className="text-gray-600">Loading guides...</p>
      </main>
    );
  }

  return (
    <main className="bg-gray-50 min-h-screen p-6">

      <h1 className="text-4xl font-black text-center mb-10 text-orange-600">
        Interactive Cooking Guides 👨‍🍳
      </h1>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {guides.map((g, i) => {
          const progress = guideProgress[g.progress] || [];

          return (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className={`${g.color} p-6 rounded-2xl shadow`}
            >
              <h2 className="text-xl font-bold">{g.title}</h2>
              <p className="text-sm mt-2">{g.desc}</p>

              <p className="mt-4 text-sm">
                Progress: {progress.length} steps completed
              </p>

              <Link
                href={`/guide/${g.id}`}
                className="mt-4 inline-block text-orange-600 font-semibold"
              >
                Start Guide →
              </Link>
            </motion.div>
          );
        })}
      </div>

    </main>
  );
}