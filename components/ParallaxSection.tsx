"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ParallaxSection({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-40 bg-gradient-to-b from-black to-zinc-900"
    >
      <motion.div style={{ y }} className="text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          {title}
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          {text}
        </p>
      </motion.div>
    </section>
  );
}
