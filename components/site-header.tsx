"use client";

import { useState, useEffect } from "react";
import { Menu, X, Mail } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Contact", href: "#contact" },
  { label: "Order Online", href: "#order" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`absolute top-0 left-0 right-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "fixed bg-black/80 backdrop-blur-lg shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#E99B3F]/60 shadow-[0_0_12px_rgba(233,155,63,0.4)] group-hover:shadow-[0_0_20px_rgba(233,155,63,0.7)] transition-all duration-300 animate-pulse-glow">
            <Image
              src="/logo.jpeg"
              alt="DG Kitchen Logo"
              fill
              loading="lazy"
              className="object-cover"
              priority
            />
          </div>
          <span className="text-xl font-semibold tracking-tight text-white group-hover:text-[#E99B3F] transition-colors duration-300">
            DG Kitchen
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          <nav className="flex items-center gap-6 lg:gap-8">
            {navLinks.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                className={`relative text-sm font-medium text-white/80 transition-colors duration-200 hover:text-[#E99B3F]
                  after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:w-0 after:bg-[#E99B3F] after:rounded-full
                  after:transition-all after:duration-300 hover:after:w-full
                  animate-fade-in animation-delay-${(i + 1) * 100}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Email icon */}
          <div className="flex items-center gap-3 animate-fade-in animation-delay-500">
            <a
              href="mailto:hello@dgkitchen.com"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/80 transition-all duration-200 hover:border-[#E99B3F] hover:text-[#E99B3F] hover:scale-110"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 text-white md:hidden transition-transform duration-200 hover:scale-110"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-black/90 backdrop-blur-lg md:hidden animate-fade-in-down">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-base font-medium text-white transition-all duration-200 hover:text-[#E99B3F] hover:pl-4"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4 flex items-center gap-3 px-2">
              <a
                href="mailto:hello@dgkitchen.com"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/80 transition-all duration-200 hover:border-[#E99B3F] hover:text-[#E99B3F]"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </motion.header>
  );
}
