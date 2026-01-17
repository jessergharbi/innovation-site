"use client";
import { useEffect } from "react";

export default function IntroSound() {
  useEffect(() => {
    const audio = new Audio("/sounds/intro.mp3");
    audio.volume = 0.25; // صوت خفيف
    audio.play().catch(() => {});
  }, []);

  return null;
}
