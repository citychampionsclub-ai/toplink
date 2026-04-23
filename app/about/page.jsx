"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <main className="bg-white text-gray-800 overflow-hidden">

      {/* HERO */}
      <section className="bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 text-white py-28 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-black mb-6"
        >
          About Toplink
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-2xl mx-auto text-lg"
        >
          Connecting the world to the rich, diverse flavors of Africa — one recipe at a time.
        </motion.p>
      </section>

      {/* STORY + IMAGE */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.25 }}
          className="rounded-2xl shadow-lg overflow-hidden"
        >
          <Image
            src="/food1.jpg"
            alt="A vibrant African dish"
            width={900}
            height={600}
            className="rounded-2xl"
            priority
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <h2 className="text-3xl font-bold text-orange-600 mb-4">
            Our Story
          </h2>
          <p className="text-lg leading-relaxed">
            Toplink was born from a passion to showcase Africa’s rich culinary heritage.
            From street food to traditional delicacies, every dish tells a story.
          </p>
          <p className="mt-4 text-lg">
            We built a platform that removes complexity and makes learning African recipes
            simple, fun, and accessible to everyone globally.
          </p>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="bg-orange-50 py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-orange-600 mb-12">
          Why Toplink Stands Out
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Simple Experience",
              text: "No complexity. Just learn and cook instantly.",
              color: "bg-orange-100"
            },
            {
              title: "Authentic Recipes",
              text: "Real African dishes from real cultures.",
              color: "bg-green-100"
            },
            {
              title: "Global Access",
              text: "Anyone, anywhere can explore African cuisine.",
              color: "bg-red-100"
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className={`${item.color} p-6 rounded-2xl shadow-md`}
            >
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-6 text-center max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-orange-600 mb-10">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {["Login", "Explore", "Cook"].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h3 className="text-xl font-bold text-orange-500">
                {i + 1}. {step}
              </h3>
              <p className="mt-2">
                {step === "Login" && "Start instantly with your name."}
                {step === "Explore" && "Browse African dishes."}
                {step === "Cook" && "Follow easy recipes and enjoy."}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* IMAGE SHOWCASE */}
      <section className="py-20 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center text-orange-600 mb-10">
          Experience African Cuisine
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            { src: "/food1.jpg", alt: "Delicious African meal 1" },
            { src: "/food2.jpg", alt: "Delicious African meal 2" },
            { src: "/food3.jpg", alt: "Delicious African meal 3" },
          ].map((image) => (
            <motion.div
              key={image.src}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="rounded-xl shadow-md overflow-hidden"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={540}
                height={360}
                className="rounded-xl"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 py-20 text-center text-white">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold mb-6"
        >
          Start Your Journey Today
        </motion.h2>

        <p className="mb-8 text-lg">
          Discover the taste of Africa and transform your cooking experience.
        </p>

        <Link
          href="/signin"
          className="bg-white text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-black hover:text-white transition"
        >
          Get Started
        </Link>
      </section>

    </main>
  );
}