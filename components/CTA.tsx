"use client";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section id="cta" className="bg-blue-600 text-white py-20 text-center px-6">
      <motion.h2
        className="text-4xl font-bold"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Bring AI Power to Your Real Estate Business
      </motion.h2>
      <motion.p
        className="mt-4 text-lg"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        viewport={{ once: true }}
      >
        Easy setup, zero technical hassle — we’ll handle everything for you.
      </motion.p>
      <motion.button
        className="mt-8 px-8 py-4 bg-white text-blue-700 font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Get Started Today
      </motion.button>
    </section>
  );
}
