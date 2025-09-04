"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="w-full text-center py-20 bg-gradient-to-br from-blue-600 to-green-500 text-white"
    >
      <motion.div
        className="max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h1 className="text-4xl md:text-6xl font-bold">
          Supercharge Your Real Estate Business with AI
        </h1>
        <p className="mt-6 text-lg md:text-xl">
          Engage leads, answer client questions 24/7, and close deals faster — powered by AI built for Realtors.
        </p>
        <motion.button
          className="mt-8 px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Try the Demo
        </motion.button>
      </motion.div>
    </section>
  );
}
