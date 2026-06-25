"use client";
import Image from "next/image";
import { Mail, PhoneCall, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const hours = [
  { day: "Mon - Thu", time: "11:00 AM - 9:00 PM" },
  { day: "Fri - Sat", time: "11:00 AM - 10:00 PM" },
  { day: "Sunday", time: "CLOSED", closed: true },
];

const footerLinks = [
  { label: "Our Story", href: "#about" },
  { label: "Dining Menu", href: "#menu" },
  { label: "Reservations", href: "#contact" },
  { label: "Order Online", href: "#order" },
];

export function SiteFooter() {
  return (
    <footer className="w-full bg-neutral-950 text-neutral-300">
      {/* ── Join Us / Opening Hours Section ── */}
      <section className="relative overflow-hidden border-b border-neutral-800/50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center lg:grid-cols-2 gap-12 px-6 py-20 lg:py-32">
          {/* Left: Atmospheric Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center lg:justify-end w-full group"
          >
            {/* Soft backdrop glow */}
            <div className="absolute inset-0 bg-[#E99B3F]/20 blur-[100px] rounded-full scale-75 opacity-50 transition-opacity duration-700 group-hover:opacity-80" />

            <div className="relative z-10 aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-full rounded-b-xl shadow-2xl ring-1 ring-white/10 transition-transform duration-700 hover:scale-[1.02]">
              <Image
                src="/joinus.png"
                alt="DG Kitchen Atmosphere"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Elegant overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Right: Elegant Typography & Hours */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col justify-center max-w-lg lg:pl-10"
          >
            <div className="flex flex-col gap-6">
              <div className="inline-flex items-center gap-4">
                <span className="h-[1px] w-12 bg-[#E99B3F]" />
                <span className="text-[#E99B3F] font-medium tracking-widest uppercase text-sm">
                  Experience
                </span>
              </div>

              <h2 className="font-script text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight">
                Join Us
              </h2>

              <p className="text-neutral-400 text-lg leading-relaxed">
                Indulge in a culinary journey where tradition meets modern
                elegance. Reserve your table or order online to savor the
                exceptional.
              </p>

              <div className="mt-6 space-y-4 rounded-2xl border border-neutral-800/60 bg-neutral-900/30 p-8 backdrop-blur-sm">
                <h3 className="text-white font-semibold uppercase tracking-widest text-sm mb-6">
                  Hours of Operation
                </h3>
                {hours.map((h, i) => (
                  <div
                    key={h.day}
                    className="flex items-center justify-between group cursor-default"
                  >
                    <span className="text-neutral-400 group-hover:text-white transition-colors duration-300">
                      {h.day}
                    </span>
                    <div className="flex-1 border-b border-neutral-800 mx-4 group-hover:border-[#E99B3F]/50 transition-colors duration-300" />
                    <span
                      className={`font-medium ${h.closed ? "text-neutral-600" : "text-white"}`}
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="#order"
                  className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#E99B3F]/50 bg-transparent px-10 py-4 text-sm font-semibold text-[#E99B3F] transition-all duration-500 hover:bg-[#E99B3F] hover:text-white hover:shadow-[0_0_20px_rgba(233,155,63,0.3)]"
                >
                  <span className="relative z-10 tracking-wider uppercase">
                    Make a Reservation
                  </span>
                  <span className="absolute inset-0 -translate-x-full bg-[#E99B3F] transition-transform duration-500 group-hover:translate-x-0" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Main Footer ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl px-6 py-16"
      >
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col items-start gap-6 lg:col-span-1">
            <a href="#home" className="flex items-center gap-4 group">
              <div className="relative w-12 h-12 rounded-full overflow-hidden ring-1 ring-[#E99B3F]/30 transition-all duration-500 group-hover:ring-[#E99B3F]">
                <Image
                  src="/logo.jpeg"
                  alt="DG Kitchen logo"
                  fill
                  loading="lazy"
                  className="object-cover"
                />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white font-script">
                DG Kitchen
              </span>
            </a>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              A celebration of fine ingredients and culinary craftsmanship,
              designed to delight the senses.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-4 mt-2">
              {[Mail, PhoneCall, MessageCircle].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 transition-all duration-300 hover:bg-[#E99B3F] hover:text-white hover:border-[#E99B3F]"
                >
                  <Icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="lg:ml-auto">
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              Explore
            </h4>
            <nav className="flex flex-col gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-neutral-400 text-sm transition-colors duration-300 hover:text-[#E99B3F] w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              Visit Us
            </h4>
            <div className="flex flex-col gap-4 text-sm text-neutral-400">
              <p>
                123 King St W<br />
                Toronto, CA A1B 2C3
              </p>
              <p className="mt-2">
                <a
                  href="tel:+11234567890"
                  className="hover:text-[#E99B3F] transition-colors duration-300"
                >
                  (123) 456-7890
                </a>
                <br />
                <a
                  href="mailto:hello@dgkitchen.com"
                  className="hover:text-[#E99B3F] transition-colors duration-300"
                >
                  hello@dgkitchen.com
                </a>
              </p>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
              Newsletter
            </h4>
            <p className="text-sm text-neutral-400 mb-4">
              Subscribe for exclusive offers and culinary updates.
            </p>
            <form
              className="relative flex items-center"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-neutral-900/50 border border-neutral-800 rounded-full px-5 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#E99B3F]/50 transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1.5 p-2 rounded-full bg-[#E99B3F] text-white hover:bg-[#d88a30] transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </motion.div>

      {/* Copyright */}
      <div className="border-t border-neutral-800/50">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xs text-neutral-500">
            © {new Date().getFullYear()} DG Kitchen. All rights reserved.
          </span>
          <span className="text-xs text-neutral-500">
            Designed and developed by{" "}
            <a
              href="#"
              className="text-neutral-400 hover:text-[#E99B3F] transition-colors font-medium"
            >
              Sagar Shah
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
