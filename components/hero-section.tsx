"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <Image
        src="/hero-bg.png"
        alt="Filipino food spread"
        fill
        loading="lazy"
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center px-4 text-center"
      >
        {/* Script title */}
        <h1 className="font-script text-6xl font-bold leading-tight text-white sm:text-7xl md:text-8xl lg:text-9xl">
          DG Kitchen
        </h1>

        {/* Uppercase subtitle */}
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/90 sm:mt-6 sm:text-sm md:text-base">
          Authentic Tandoori, Desi &amp; Indo-Chinese Cuisine
        </p>

        {/* Tagline */}
        <p className="mt-2 text-sm font-normal text-white/70 sm:mt-3 sm:text-base">
          Available for Takeout &amp; Delivery
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col items-center gap-4 sm:mt-10 sm:flex-row">
          <a
            href="#order"
            className="inline-flex min-w-[160px] items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-primary/90 hover:shadow-xl hover:scale-105 sm:py-3.5 sm:text-base animate-pulse-glow"
          >
            Order Now
          </a>
          <a
            href="#menu"
            className="inline-flex min-w-[160px] items-center justify-center rounded-full border-2 border-white/30 bg-black/40 px-8 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-black/60 hover:scale-105 sm:py-3.5 sm:text-base"
          >
            View Menu
          </a>
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
    </section>
  );
}
