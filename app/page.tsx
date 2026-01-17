"use client";

import { motion } from "framer-motion";

import IntroSound from "@/components/IntroSound";
import ParticlesBackground from "@/components/ParticlesBackground";
import AnimatedGradient from "@/components/AnimatedGradient";
import MagneticButton from "@/components/MagneticButton";

import Section from "@/components/Section";
import FeatureCard from "@/components/FeatureCard";
import ParallaxSection from "@/components/ParallaxSection";

export default function Home() {
  return (
    <>
      {/* 🔊 Intro Sound (once per session) */}
      <IntroSound />

      {/* ================= HERO ================= */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Background layers */}
        <AnimatedGradient />
        <ParticlesBackground />

        {/* Content */}
        <div className="relative z-10 max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold text-white"
          >
            Build{" "}
            <span className="text-blue-500 glow-text">
              Modern
            </span>
            <br />
            Web Experiences
          </motion.h1>

          <p className="mt-6 text-gray-300 max-w-xl mx-auto">
            We create modern, dynamic and innovative digital experiences
            for the next generation.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex gap-6 justify-center">
            <MagneticButton className="bg-blue-600 text-white shadow-xl hover:bg-blue-700">
              Get Started
            </MagneticButton>

            <MagneticButton className="border border-white/30 text-white hover:border-white">
              Contact Us
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* ================= SECTIONS ================= */}
      <Section
        title="Innovation First"
        text="We build modern, scalable and dynamic web applications using the latest technologies."
      />

      <Section
        title="Powerful Animations"
        text="Smooth animations that enhance user experience and make your website feel alive."
      />

      <Section
        title="Real World Projects"
        text="From design to database, we create real applications ready for production."
      />

      {/* ================= FEATURES ================= */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <h2 className="text-4xl font-bold text-center mb-16">
          What We Offer
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            title="Modern Design"
            description="Clean, modern and responsive design using the latest CSS technologies."
          />
          <FeatureCard
            title="Dynamic Experience"
            description="Smooth animations and interactions that make the website feel alive."
          />
          <FeatureCard
            title="Database Ready"
            description="Connected to real databases for forms, users and dynamic content."
          />
        </div>
      </section>

      {/* ================= PARALLAX ================= */}
      <ParallaxSection
        title="Experience the Future"
        text="Scroll-based animations create depth and immersion, making your website feel premium and alive."
      />
    </>
  );
}
