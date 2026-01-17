"use client";

import { motion } from "framer-motion";

export default function Section({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="max-w-5xl mx-auto py-32 px-6 text-center"
    >
      <h2 className="text-4xl font-bold mb-6">{title}</h2>
      <p className="text-gray-400 max-w-2xl mx-auto">{text}</p>
    </motion.section>
  );
}
