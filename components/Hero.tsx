"use client";
import { motion } from "framer-motion";

const title = "Build Modern Web Experiences";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-black to-purple-600/20 animate-gradient" />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        
        {/* Animated letters */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-white">
          {title.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`inline-block ${
                char === "M" ? "text-blue-500 glow" : ""
              }`}
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-6 text-gray-400 text-lg tracking-wide"
        >
          We innovate. We create. We inspire.
        </motion.p>

      </div>
    </section>
  );
}
