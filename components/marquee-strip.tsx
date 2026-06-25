"use client";

import Image from "next/image";

const dishes = [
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
const features = [
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    iconBg: "bg-[#E99B3F]",
    title: "Authentic Flavors",
    description:
      "Savor the true taste of the Philippines with our authentic flavors",
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3 L4 21" />
        <path d="M20 21 L12 3" />
        <path d="M5 15 L19 15" />
      </svg>
    ),
    iconBg: "bg-[#333333]",
    title: "Homemade Delights",
    description:
      "Savor the comforting taste of homemade delights crafted with love",
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
    iconBg: "bg-[#99BD76]",
    title: "Friendly Atmosphere",
    description:
      "Experience the warmth of our friendly atmosphere as you dine with us",
  },
];

export function MarqueeStrip() {
  return (
    <section className="w-full">
      {/* ── Marquee: scrolling dish images ── */}
      <div className="overflow-hidden bg-white py-6 sm:py-8 md:py-10">
        <div className="flex w-max animate-[marquee_40s_linear_infinite] items-start gap-6 sm:gap-8 md:gap-10 hover:[animation-play-state:paused]">
          {[...dishes, ...dishes].map((dish, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2.5 sm:gap-3"
            >
              {/* Placeholder image box */}
              <div className="h-24 w-24 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-sm sm:h-28 sm:w-28 md:h-32 md:w-32 lg:h-36 lg:w-36">
                <Image
                  src={dish.img}
                  alt={dish.name}
                  width={150}
                  height={150}
                   loading="lazy"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="max-w-[96px] text-center text-xs font-medium text-gray-700 sm:max-w-[112px] sm:text-sm md:max-w-[128px] lg:max-w-[144px]">
                {dish.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Features row ── */}
      <div className="bg-[#F1F1F1] px-4 py-12 sm:px-6 sm:py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:gap-10 md:grid-cols-3 md:gap-6 lg:gap-12">
          {features.map((feat) => (
            <div
              key={feat.title}
              className="flex flex-col items-center text-center"
            >
              {/* Icon circle */}
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full text-white ${feat.iconBg}`}
              >
                {feat.icon}
              </div>

              {/* Title */}
              <h3 className="mt-4 text-lg font-bold italic text-gray-900 sm:mt-5 sm:text-xl">
                {feat.title}
              </h3>

              {/* Description */}
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-gray-600 sm:text-base">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
