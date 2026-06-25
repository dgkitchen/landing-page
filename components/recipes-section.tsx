"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const recipes = [
  {
    name: "Manchaw Soup",
    img: "./dish-1.jpg",
  },
  {
    name: "Cheese Balls",
    img: "./dish-2.jpg",
  },
  {
    name: "Chicken Lollipop",
    img: "./dish-3.png",
  },
  {
    name: "Chilli Chicken",
    img: "./dish-4.jpg",
  },
  {
    name: "Chicken Tikka",
    img: "./dish-5.png",
  },
  {
    name: "Pizza",
    img: "./dish-6.jpg",
  },
  {
    name: "Pizza Paneer",
    img: "./dish-7.png",
  },
  {
    name: "Burgers",
    img: "./dish-8.jpg",
  },
  {
    name: "Pasta White Sauce",
    img: "./dish-9.jpg",
  },
  {
    name: "Momos",
    img: "./dish-10.jpg",
  },
];

const tagColors: Record<string, string> = {
  Grill: "bg-orange-500/90 text-white",
  Classic: "bg-amber-500/90 text-white",
  Stew: "bg-emerald-600/90 text-white",
  Signature: "bg-rose-600/90 text-white",
  Seafood: "bg-cyan-600/90 text-white",
};

function RecipeCard({
  recipe,
  className = "",
  large = false,
}: {
  recipe: (typeof recipes)[0];
  className?: string;
  large?: boolean;
}) {
  return (
    <article
      className={`group relative overflow-hidden rounded-3xl cursor-pointer
        shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]
        border border-white/10
        transition-all duration-500
        hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)]
        ${className}`}
    >
      {/* Image */}
      <div
        className={`relative w-full overflow-hidden ${large ? "h-full" : "h-64 sm:h-64"}`}
      >
        <Image
          src={recipe.img || "/placeholder.svg"}
          alt={recipe.name}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Name at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3
            className={`font-bold text-white drop-shadow-lg leading-tight ${large ? "text-3xl sm:text-4xl" : "text-lg sm:text-xl"}`}
          >
            {recipe.name}
          </h3>
          {large && (
            <p className="mt-2 text-white/70 text-sm">
              A timeless classic, crafted with love.
            </p>
          )}
        </div>
      </div>

      {/* 3D bottom edge illusion */}
      <div className="absolute -bottom-1 left-2 right-2 h-2 bg-black/30 rounded-b-3xl blur-sm" />
    </article>
  );
}

export function RecipesSection() {
  return (
    <section
      id="recipes"
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0f0c0a 0%, #1a1008 40%, #0d1a0d 70%, #0f0c0a 100%)",
      }}
    >
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-orange-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-green-500/5 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="font-script text-4xl text-[#e8a020] mb-1 drop-shadow-[0_2px_12px_rgba(232,160,32,0.5)]">
            Fan Favorites
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Our most-loved dishes
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-white/50 leading-relaxed">
            Handcrafted with care and bursting with authentic flavor. Here are
            the plates our customers keep coming back for.
          </p>
        </div>

        {/* ── BENTO GRID ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[260px] gap-4">
          {/* Cell 1 — Large hero: col-span-2 row-span-2 */}
          <div className="sm:col-span-2 lg:col-span-2 lg:row-span-2">
            <RecipeCard recipe={recipes[0]} className="h-full" large />
          </div>

          {/* Cell 2 — normal */}
          <div className="lg:col-span-1 lg:row-span-1">
            <RecipeCard recipe={recipes[1]} className="h-full" />
          </div>

          {/* Cell 3 — Logo / Branding card */}
          <div
            className="lg:col-span-1 lg:row-span-1 relative overflow-hidden rounded-3xl flex flex-col items-center justify-center gap-4 cursor-default
              shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]
              border border-white/10
              transition-all duration-500
              hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
            style={{
              background:
                "linear-gradient(145deg, #1c1208 0%, #2a1d06 50%, #1a2810 100%)",
            }}
          >
            {/* Subtle grid lines */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(232,160,32,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(232,160,32,0.3) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
            {/* Gold ring */}
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#e8a020]/20" />

            <div className="relative flex flex-col items-center gap-3 px-6 text-center">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(232,160,32,0.35)] ring-2 ring-[#e8a020]/40">
                <Image
                  src="/logo.jpeg"
                  alt="DG Kitchen Logo"
                  fill
                  loading="lazy"
                  className="object-cover"
                />
              </div>
              <p className="font-script text-3xl text-[#e8a020] drop-shadow-[0_2px_8px_rgba(232,160,32,0.6)]">
                DG Kitchen
              </p>
              <p className="text-white/50 text-xs tracking-widest uppercase">
                Authentic Indo-Chinese Cuisine
              </p>
              <span className="mt-1 inline-block px-4 py-1 rounded-full border border-[#e8a020]/40 text-[#e8a020] text-xs font-semibold tracking-wider">
                Est. Since 1998
              </span>
            </div>

            {/* Corner glow */}
            <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full bg-[#e8a020]/10 blur-2xl" />
          </div>

          {/* Cell 4 — normal */}
          <div className="lg:col-span-1 lg:row-span-1">
            <RecipeCard recipe={recipes[2]} className="h-full" />
          </div>

          {/* Cell 5 — normal */}
          <div className="lg:col-span-1 lg:row-span-1">
            <RecipeCard recipe={recipes[3]} className="h-full" />
          </div>

          {/* Row 3 — 4 equal cards */}
          {[recipes[4], recipes[5], recipes[6], recipes[7]].map((r) => (
            <div key={r.name} className="lg:col-span-1 lg:row-span-1">
              <RecipeCard recipe={r} className="h-full" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex justify-center">
          <Link
            href="#order"
            className="group relative inline-flex items-center gap-2 px-10 py-4 rounded-full font-bold text-sm tracking-wider uppercase overflow-hidden
              text-white border border-[#e8a020]/60
              shadow-[0_4px_24px_rgba(232,160,32,0.25),inset_0_1px_0_rgba(255,255,255,0.1)]
              transition-all duration-300
              hover:shadow-[0_8px_40px_rgba(232,160,32,0.5)] hover:-translate-y-1"
            style={{
              background:
                "linear-gradient(135deg, #c07820 0%, #e8a020 50%, #c07820 100%)",
            }}
          >
            <span className="relative z-10">Order Your Favorites</span>
            {/* shine sweep */}
            <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
