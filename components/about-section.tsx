"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const DecoSketch = () => (
  <svg
    viewBox="0 0 160 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto"
    aria-hidden="true"
  >
    <ellipse
      cx="80"
      cy="110"
      rx="40"
      ry="55"
      stroke="#c8a87a"
      strokeWidth="1.5"
      strokeDasharray="4 3"
      fill="none"
    />
    <path
      d="M60 68 Q80 20 100 68"
      stroke="#c8a87a"
      strokeWidth="1.5"
      strokeDasharray="4 3"
      fill="none"
    />
    <path
      d="M70 55 Q80 10 90 55"
      stroke="#c8a87a"
      strokeWidth="1.2"
      strokeDasharray="3 3"
      fill="none"
    />
    <line
      x1="80"
      y1="68"
      x2="80"
      y2="165"
      stroke="#c8a87a"
      strokeWidth="1"
      strokeDasharray="3 3"
    />
    <line
      x1="40"
      y1="100"
      x2="120"
      y2="100"
      stroke="#c8a87a"
      strokeWidth="1"
      strokeDasharray="3 3"
    />
    <line
      x1="42"
      y1="120"
      x2="118"
      y2="120"
      stroke="#c8a87a"
      strokeWidth="1"
      strokeDasharray="3 3"
    />
    <line
      x1="47"
      y1="140"
      x2="113"
      y2="140"
      stroke="#c8a87a"
      strokeWidth="1"
      strokeDasharray="3 3"
    />
    <circle
      cx="125"
      cy="85"
      r="4"
      stroke="#c8a87a"
      strokeWidth="1"
      fill="none"
    />
    <circle
      cx="135"
      cy="105"
      r="3"
      stroke="#c8a87a"
      strokeWidth="1"
      fill="none"
    />
  </svg>
);

export function AboutSection() {
  return (
    <section className="bg-white overflow-hidden">
      {/* ─── Section 1: Welcome ─── */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7 }}
        className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 px-6 sm:px-10 lg:px-20 py-16 lg:py-24"
      >
        {/* Left — Text */}
        <div className="relative order-1 lg:order-1 py-4">
          <h2 className="font-script text-5xl text-[#2d6a2d] mb-1 leading-tight">
            Welcome
          </h2>
          <div className="w-14 h-[3px] bg-[#e8a020] rounded-full mb-5" />
          <p className="text-sm sm:text-base leading-relaxed text-gray-700 mb-7 max-w-md">
            Welcome to our family-owned Filipino cuisine restaurant, where we
            invite you to savor the heartwarming flavors of the Philippines. Our
            commitment to quality and tradition means that every meal is crafted
            with care, using time-honored recipes and the freshest ingredients
            available. We invite you to{" "}
            <span className="text-[#e8a020] font-medium">join us</span> in
            celebrating the warmth of family, the richness of culture, and the{" "}
            <span className="text-[#e8a020] font-medium">
              delight of Filipino cuisine!
            </span>
          </p>
          <Link
            href="/about"
            className="inline-block px-6 py-2 rounded-full bg-gray-900 text-white text-sm font-semibold border-2 border-gray-900 transition-all duration-200 hover:opacity-80 hover:-translate-y-0.5"
          >
            Our History
          </Link>

          {/* Decorative pineapple sketch */}
          <div className="absolute bottom-0 right-0 w-24 opacity-50 pointer-events-none hidden sm:block">
            <DecoSketch />
          </div>
        </div>

        {/* Right — 3D square image block */}
        <div className="relative order-2 lg:order-2 flex items-center justify-center min-h-[300px] sm:min-h-[360px]">
          {/* 3D back layer — offset square */}
          <div className="absolute right-0 bottom-0 w-[82%] h-[88%] bg-[#7aba78] translate-x-4 translate-y-4 rounded-lg shadow-[6px_6px_0px_0px_rgba(60,120,60,0.45)]" />
          {/* Image frame */}
          <div className="relative w-[82%] aspect-[4/3] rounded-xl overflow-hidden z-10 shadow-2xl">
            <Image
              src="/interior.png"
              alt="Restaurant interior"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 90vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </motion.div>

      {/* ─── Section 2: Filipino Flavors ─── */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7 }}
        className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 px-6 sm:px-10 lg:px-20 py-16 lg:py-24"
      >
        {/* Left — 3D square image block */}
        <div className="relative flex items-center justify-center min-h-[300px] sm:min-h-[360px] order-1 lg:order-1">
          {/* 3D back layer — offset square */}
          <div className="absolute left-0 bottom-0 w-[82%] h-[88%] bg-[#e8c96a] -translate-x-4 translate-y-4 rounded-lg shadow-[−6px_6px_0px_0px_rgba(180,150,30,0.4)]" />
          {/* Image frame */}
          <div className="relative w-[82%] aspect-[4/3] rounded-xl overflow-hidden z-10 shadow-2xl">
            <Image
              src="/flavors.png"
              alt="Filipino dish"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 90vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Right — Text */}
        <div className="relative order-2 lg:order-2 py-4">
          <h2 className="font-script text-5xl text-[#2d6a2d] mb-1 leading-tight">
            Filipino Flavors
          </h2>
          <div className="w-14 h-[3px] bg-[#e8a020] rounded-full mb-5" />
          <p className="text-sm sm:text-base leading-relaxed text-gray-700 mb-7 max-w-md">
            We take pride in crafting dishes that celebrate the{" "}
            <span className="text-[#e8a020] font-medium">vibrant</span> and
            diverse culinary traditions of the Philippines. Our commitment to
            authenticity shines through in every bite, making each meal a
            journey through the heart of Filipino cuisine. Join us in savoring
            these time-honored flavors as we prepare to bring the essence of the{" "}
            <span className="text-[#e8a020] font-medium">Philippines</span> to
            your table!
          </p>
          <Link
            href="/menu"
            className="inline-block px-6 py-2 rounded-full bg-transparent text-[#c07020] text-sm font-semibold border-2 border-[#e8a020] transition-all duration-200 hover:bg-[#e8a020] hover:text-white hover:-translate-y-0.5"
          >
            Order Now
          </Link>

          {/* Decorative pineapple sketch */}
          <div className="absolute bottom-0 right-0 w-24 opacity-50 pointer-events-none hidden sm:block">
            <DecoSketch />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
