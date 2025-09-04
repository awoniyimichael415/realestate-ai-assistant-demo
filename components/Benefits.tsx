"use client";
import { motion } from "framer-motion";

const benefits = [
  { title: "Save Hours Every Week", desc: "AI handles FAQs and lead qualification for you." },
  { title: "Close More Deals", desc: "Engage every prospect, day or night." },
  { title: "Seamless Integration", desc: "Works right on your website in minutes." },
];

export default function Benefits() {
  return (
    <section id="benefits" className="bg-gray-100 py-16 w-full px-6">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          className="text-3xl font-bold mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Why Realtors Love AI Assistance
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((b, idx) => (
            <motion.div
              key={idx}
              className="bg-white p-6 rounded-2xl shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold">{b.title}</h3>
              <p className="mt-4 text-gray-600">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
