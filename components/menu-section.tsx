"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  {
    name: "Tandoori Express",
    count: "36 items",
    img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&h=400&fit=crop&auto=format",
    desc: "Flavorful, smoky clay-oven starters including Tikka, Kababs, and more.",
  },
  {
    name: "Shudh Desi Rasoi",
    count: "22 items",
    img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop&auto=format",
    desc: "Rich, slow-cooked North Indian vegetarian and paneer specialties.",
  },
  {
    name: "Dumdar Rice & Biryani",
    count: "14 items",
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&h=400&fit=crop&auto=format",
    desc: "Fragrant long-grain basmati rice preparations and dum-cooked biryanis.",
  },
  {
    name: "Sweetest Ending",
    count: "5 items",
    img: "https://images.unsplash.com/photo-1666628116498-53f5f36a4e63?w=600&h=400&fit=crop&auto=format",
    desc: "Traditional Indian sweet treats and decadent dessert platters.",
  },
];

export function MenuSection() {
  return (
    <section id="menu" className="bg-background py-16 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col items-end justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-script text-3xl text-primary">Explore</p>
            <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Browse our menu
            </h2>
          </div>
          <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            Something for every craving. Discover dishes organized by category
            to find your next favorite meal.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href="#order"
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={cat.img || "/placeholder.svg"}
                  alt={cat.name}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">
                    {cat.name}
                  </h3>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-butter/50 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {cat.desc}
                </p>
                <span className="mt-4 text-xs font-medium uppercase tracking-wide text-primary">
                  {cat.count}
                </span>
              </div>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
