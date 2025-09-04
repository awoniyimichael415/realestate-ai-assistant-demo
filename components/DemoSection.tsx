"use client";
import { motion } from "framer-motion";

export default function DemoSection() {
  return (
    <section id="demo" className="py-20 px-6 w-full max-w-5xl mx-auto text-center">
      <motion.h2
        className="text-3xl font-bold mb-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Experience the AI Assistant
      </motion.h2>
      <motion.p
        className="text-gray-600 max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        See how it feels to chat with your AI assistant — built to convert visitors into serious buyers.
      </motion.p>
      <motion.div
        className="bg-white border rounded-2xl shadow p-8"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="text-gray-500 text-sm mb-4">AI Assistant Demo</p>
        <div className="p-4 bg-gray-50 rounded-lg text-left text-gray-700">
          <p>
            <strong>You:</strong> Hi, I’d like to see properties in downtown.
          </p>
          <p className="mt-2">
            <strong>AI Assistant:</strong> Sure! I can show you listings available in downtown. Would you like me to schedule a viewing for you?
          </p>
        </div>
      </motion.div>
    </section>
  );
}
