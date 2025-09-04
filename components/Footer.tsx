"use client";
import { motion } from "framer-motion";

export default function Footer() {
  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Benefits", href: "#benefits" },
    { name: "Demo", href: "#demo" },
    { name: "Get Started", href: "#cta" },
  ];

  return (
    <motion.footer
      className="bg-gray-900 text-gray-300 py-10 mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">RealEstateAI</h2>
          <p className="mt-3 text-sm text-gray-400">
            AI that helps Realtors capture leads, answer clients 24/7, and close more deals.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <nav className="flex flex-col gap-2">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="hover:text-white transition"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Contact / CTA */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Get in Touch</h3>
          <p className="text-sm text-gray-400">
            Ready to supercharge your real estate business?
          </p>
          <a
            href="#cta"
            className="mt-4 inline-block px-5 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-500 transition"
          >
            Get Started
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} RealEstateAI. All rights reserved.
      </div>
    </motion.footer>
  );
}
