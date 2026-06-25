"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "David Liu",
    source: "Google Reviews",
    avatar: "/avatar-1.png",
    rating: 5,
    text: `"Some of the greatest Filipino food I have ever eaten! Everything is so good — the crispy pork, spring rolls, and pork skewers with that char. If you crave authentic Filipino cuisine, this place is a must-visit."`,
  },
  {
    name: "Patrick McGhee",
    source: "Yelp",
    avatar: "/avatar-2.png",
    rating: 5,
    text: `"Food here is absolutely outstanding! Every dish bursts with so much flavor and authenticity. Friendly staff, great food, and exceptional service makes dining here an unforgettable experience. Highly recommend!"`,
  },
  {
    name: "Angel Camille",
    source: "Google Reviews",
    avatar: "/avatar-3.png",
    rating: 4,
    text: `"Immaculate, delicious, flavourful. I'm pretty familiar with Filipino food (grew up with my parents cooking) but their food makes me feel completely at home. The kare-kare is absolutely divine!"`,
  },
  {
    name: "Maria Santos",
    source: "TripAdvisor",
    avatar: "/avatar-4.png",
    rating: 5,
    text: `"A hidden gem! The adobo here rivals my lola's recipe — and that's saying a lot. The ambiance is warm, the staff are like family, and every bite is pure nostalgia. Five stars isn't enough!"`,
  },
  {
    name: "James Reyes",
    source: "Google Reviews",
    avatar: "/avatar-5.png",
    rating: 5,
    text: `"DG Kitchen is the real deal. The lechon kawali is perfectly crispy, the sinigang is perfectly sour, and the banana turon dessert is absolutely heavenly. My whole family loves coming here every weekend."`,
  },
  {
    name: "Sofia Nakamura",
    source: "Yelp",
    avatar: "/avatar-6.png",
    rating: 5,
    text: `"I stumbled upon DG Kitchen by accident and it's become my favourite Filipino restaurant in the city. Everything from the pancit to the halo-halo is exceptional. The staff treats every guest like family!"`,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-5 h-5 ${star <= rating ? "text-amber-400" : "text-gray-300"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <article
      className="flex-shrink-0 w-[320px] sm:w-[360px] mx-3
        relative group
        bg-white rounded-3xl p-7
        border border-gray-100
        shadow-[0_4px_24px_rgba(0,0,0,0.07),0_1px_4px_rgba(0,0,0,0.05)]
        hover:shadow-[0_16px_48px_rgba(0,0,0,0.14),0_4px_12px_rgba(0,0,0,0.08)]
        hover:-translate-y-2
        transition-all duration-500"
    >
      {/* Subtle top accent */}
      <div className="absolute top-0 left-8 right-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-amber-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <StarRating rating={t.rating} />

      <p className="mt-4 text-sm sm:text-base leading-relaxed text-gray-600 italic line-clamp-5">
        {t.text}
      </p>

      <div className="mt-6 pt-5 border-t border-gray-100 flex items-center gap-3">
        <div className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-amber-200 flex-shrink-0">
          <Image
            loading="lazy"
            src={t.avatar}
            alt={t.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-bold text-gray-900">{t.name}</p>
          <p className="text-xs text-gray-400">{t.source}</p>
        </div>
        {/* Quote icon */}
        <svg
          className="ml-auto w-8 h-8 text-amber-100"
          fill="currentColor"
          viewBox="0 0 32 32"
        >
          <path d="M10 8C5.582 8 2 11.582 2 16c0 4.418 3.582 8 8 8v6l8-8c0-4.418-3.582-8-8-8zm12 0c-4.418 0-8 3.582-8 8 0 4.418 3.582 8 8 8v6l8-8c0-4.418-3.582-8-8-8z" />
        </svg>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="relative bg-[#fafaf8] py-20 lg:py-28 overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #e8a020 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Ambient top glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-amber-300/10 blur-3xl rounded-full" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7 }}
        className="relative text-center mb-14 px-4"
      >
        <h2 className="font-script text-5xl sm:text-6xl text-gray-900 leading-tight">
          Testimonials
        </h2>
        <div className="mx-auto mt-2 w-16 h-[3px] rounded-full bg-gradient-to-r from-transparent via-[#2d6a2d] to-transparent" />
        <p className="mt-4 text-gray-500 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
          What our guests are saying about their dining experience with us.
        </p>
      </motion.div>

      {/* ── Marquee Row 1 (left → right) ── */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-[#fafaf8] to-transparent z-10" />
        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-[#fafaf8] to-transparent z-10" />

        <div className="flex w-max animate-[testimonial-scroll_35s_linear_infinite] hover:[animation-play-state:paused] pb-4">
          {doubled.slice(0, 8).map((t, i) => (
            <TestimonialCard key={`r1-${i}`} t={t} />
          ))}
        </div>
      </div>

      {/* ── Marquee Row 2 (right → left) ── */}
      <div className="relative overflow-hidden mt-4">
        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-[#fafaf8] to-transparent z-10" />
        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-[#fafaf8] to-transparent z-10" />

        <div className="flex w-max animate-[testimonial-scroll-reverse_40s_linear_infinite] hover:[animation-play-state:paused] pb-4">
          {doubled.slice(0, 8).map((t, i) => (
            <TestimonialCard
              key={`r2-${i}`}
              t={doubled[doubled.length - 1 - (i % doubled.length)]}
            />
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="relative text-center mt-14">
        <p className="text-gray-400 text-sm">
          Join thousands of happy customers —{" "}
          <a
            href="#order"
            className="text-[#e8a020] font-semibold hover:underline transition-colors"
          >
            Order today
          </a>
        </p>
      </div>
    </section>
  );
}
