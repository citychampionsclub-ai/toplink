import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <main className="bg-white text-gray-800 overflow-x-hidden">
      {/* HERO */}
      <section className="bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 text-white py-28 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-black mb-6">About Toplink</h1>
        <p className="max-w-2xl mx-auto text-lg">
          Connecting the world to the rich, diverse flavors of Africa — one recipe
          at a time.
        </p>
      </section>

      {/* STORY + IMAGE */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="rounded-2xl shadow-lg overflow-hidden">
          <Image
            src="/food1.jpg"
            alt="A vibrant African dish"
            width={900}
            height={600}
            className="rounded-2xl"
            priority
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold text-orange-600 mb-4">Our Story</h2>
          <p className="text-lg leading-relaxed">
            Toplink was born from a passion to showcase Africa’s rich culinary
            heritage. From street food to traditional delicacies, every dish tells
            a story.
          </p>
          <p className="mt-4 text-lg">
            We built a platform that removes complexity and makes learning African
            recipes simple, fun, and accessible to everyone globally.
          </p>
        </div>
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
              color: "bg-orange-100",
            },
            {
              title: "Authentic Recipes",
              text: "Real African dishes from real cultures.",
              color: "bg-green-100",
            },
            {
              title: "Global Access",
              text: "Anyone, anywhere can explore African cuisine.",
              color: "bg-red-100",
            },
          ].map((item) => (
            <div
              key={item.title}
              className={`${item.color} p-6 rounded-2xl shadow-md`}
            >
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-6 text-center max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-orange-600 mb-10">How It Works</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            { title: "Login", copy: "Start instantly with your name." },
            { title: "Explore", copy: "Browse African dishes." },
            { title: "Cook", copy: "Follow easy recipes and enjoy." },
          ].map((step, i) => (
            <div key={step.title}>
              <h3 className="text-xl font-bold text-orange-500">
                {i + 1}. {step.title}
              </h3>
              <p className="mt-2">{step.copy}</p>
            </div>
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
            <div
              key={image.src}
              className="rounded-xl shadow-md overflow-hidden bg-gray-100"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={540}
                height={360}
                className="rounded-xl"
              />
            </div>
          ))}
        </div>
      </section>

      {/* EXTRA SECTION 1: Values */}
      <section className="bg-gray-50 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-orange-600 mb-10">Our Values</h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Respect Culture",
              text: "We honor traditional methods while keeping learning simple.",
              icon: "🌍",
            },
            {
              title: "Make It Easy",
              text: "Clear steps, friendly guidance, and beginner-first recipes.",
              icon: "🧑‍🍳",
            },
            {
              title: "Learn Together",
              text: "A community where you can share progress and discover more.",
              icon: "💬",
            },
          ].map((card) => (
            <div key={card.title} className="bg-white rounded-2xl shadow p-6">
              <div className="text-4xl mb-3">{card.icon}</div>
              <h3 className="text-xl font-bold mb-2">{card.title}</h3>
              <p className="text-gray-600">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXTRA SECTION 2: Testimonials */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-orange-600 mb-10">
          What Learners Say
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            {
              quote:
                "I finally cooked egusi soup without stress. The steps are super clear.",
              name: "Amina",
            },
            {
              quote:
                "Toplink helped me level up my cooking skills. It feels like a class!",
              name: "Chinedu",
            },
            {
              quote:
                "The recipes are authentic and easy to follow. My family loves it.",
              name: "Zainab",
            },
          ].map((t) => (
            <div key={t.name} className="bg-white rounded-2xl shadow p-6">
              <p className="text-gray-700 text-lg leading-relaxed">“{t.quote}”</p>
              <p className="mt-4 font-bold text-orange-600">— {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXTRA SECTION 3: Community CTA */}
      <section className="bg-orange-50 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-orange-600 mb-6">
          Join the Community
        </h2>

        <p className="max-w-2xl mx-auto text-gray-700 mb-10 text-lg">
          Share your progress, get inspired by others, and keep learning African
          recipes at your pace.
        </p>

        <div className="flex items-center justify-center gap-4 max-md:flex-col">
          <Link
            href="/recipes"
            className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-black hover:text-white transition"
          >
            Browse Recipes
          </Link>

          <Link
            href="/signin"
            className="bg-white text-orange-500 px-8 py-3 rounded-full font-semibold border border-orange-400 hover:bg-orange-500 hover:text-white transition"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 py-24 text-center text-white px-6">
        <h2 className="text-4xl md:text-5xl font-black mb-6">
          Ready to Explore African Cuisine?
        </h2>

        <p className="max-w-2xl mx-auto text-lg mb-10">
          Start discovering authentic African dishes, improve your cooking skills,
          and connect with flavors from across the continent.
        </p>

        <div className="flex items-center justify-center gap-4 max-md:flex-col">
          <Link
            href="/recipes"
            className="bg-white text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-black hover:text-white transition"
          >
            Explore Recipes
          </Link>

          <Link
            href="/share"
            className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition"
          >
            Share Your Recipe
          </Link>
        </div>
      </section>
    </main>
  );
}
