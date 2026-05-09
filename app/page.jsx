import Link from "next/link";
import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();

  return (
    <main className="min-h-dvh bg-[url('/bg.jpg')] bg-no-repeat bg-center bg-cover">

      {/* HERO SECTION */}
      <section className="min-h-dvh bg-black/60 flex items-center justify-center">
        <div className="lg:w-1/2 text-white flex flex-col gap-10 items-center p-3">
          <h1 className="md:text-6xl text-4xl font-black text-center">
            Learn, Explore, Cook with{" "}
            <span className="text-orange-400 italic">African Flavors.</span>
          </h1>

          <p className="text-xl font-light text-center">
            <span className="text-orange-400">Toplink </span>
            is where food lovers and curious learners come together to discover African dishes, explore authentic recipes, and build their cooking skills through a simple and engaging experience.
          </p>

          <div className="flex items-center justify-center gap-5 max-md:flex-col w-full">
            <Link
              className="bg-orange-500 px-8 py-3 rounded-md hover:bg-white hover:text-orange-500 transition-all duration-200 max-md:w-full text-center"
              href="/recipe"
            >
              Start Learning
            </Link>

            <Link
              className="text-orange-500 px-8 py-3 rounded-md bg-white hover:bg-orange-500 hover:text-white duration-200 transition-all max-md:w-full text-center"
              href={session ? "/profile" : "/signin"}
            >
              Join the Community
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 1: FEATURES */}
      <section className="bg-orange-50 py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-orange-600 mb-10">
          What You Can Do
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold text-orange-500">Discover Dishes</h3>
            <p>Explore a variety of African meals from different cultures.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold text-green-500">Learn Recipes</h3>
            <p>Step-by-step guides to cook delicious meals</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold text-red-500">Build Skills</h3>
            <p>Improve your cooking skills with simple instructions.</p>
          </div>
        </div>
      </section>

      {/* SECTION 2: POPULAR DISHES */}
      <section className="bg-white py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-orange-600 mb-10">
          Popular African Dishes
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-orange-100 p-6 rounded-xl">Jollof Rice 🍛</div>
          <div className="bg-green-100 p-6 rounded-xl">Egusi Soup 🥣</div>
          <div className="bg-red-100 p-6 rounded-xl">Injera 🍞</div>
        </div>
      </section>

      {/* SECTION 3: WHY TOPLINK */}
      <section className="bg-yellow-50 py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-orange-600 mb-10">
          Why Choose Toplink?
        </h2>

        <div className="max-w-3xl mx-auto text-lg text-gray-700">
          Toplink is simple, fast, and beginner-friendly. No stress, no complicated setup —
          just pure learning and exploration of African cuisine at your own pace.
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 py-20 text-center text-white">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Start Cooking?
        </h2>

        <p className="mb-8 text-lg">
          Join Toplink today and explore the rich taste of Africa.
        </p>

        <Link
          href="/share"
          className="bg-white text-orange-500 px-8 py-3 rounded-md font-semibold hover:bg-black hover:text-white transition"
        >
          Get Started Now
        </Link>
      </section>

    </main>
  );
}
