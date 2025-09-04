"use client";
import { motion } from "framer-motion";

const steps = [
  { title: "Clients Ask", desc: "AI answers instantly and never misses a lead." },
  { title: "Leads Captured", desc: "Schedule viewings & collect contact info automatically." },
  { title: "Deals Closed", desc: "Follow up seamlessly and turn prospects into clients." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 w-full max-w-5xl mx-auto px-6 text-center">
      <motion.h2
        className="text-3xl font-bold mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        How It Works
      </motion.h2>
      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            className="bg-white p-6 rounded-2xl shadow"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold">{step.title}</h3>
            <p className="mt-4 text-gray-600">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
