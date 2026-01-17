"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "../components/Navbar";
import Services from "../components/Services";
import About from "../components/About";
import Inscription from "../components/Inscription";
import Contact from "../components/Contact";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    gsap.utils.toArray("section").forEach((section: any) => {
      gsap.from(section, {
        opacity: 0,
        y: 100,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
      });
    });
  }, []);

  return (
    <>
      <Navbar />

      <section id="home" className="min-h-screen flex items-center justify-center bg-black">
        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
          Innovation Club
        </h1>
      </section>

      <Services />
      <About />
      <Inscription />
      <Contact />
    </>
  );
}
