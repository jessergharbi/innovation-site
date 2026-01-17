"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all ${scrolled ? "bg-black/80 backdrop-blur border-b border-gray-800" : ""
                }`}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
                <h1 className="text-xl font-bold text-cyan-400">Innovation Club</h1>
                <ul className="flex gap-6 text-gray-300">
                    <li><a href="#home" className="hover:text-white">Home</a></li>
                    <li><a href="#services" className="hover:text-white">Services</a></li>
                    <li><a href="#about" className="hover:text-white">About</a></li>
                    <li>
                        <a href="#inscription" className="hover:text-purple-400">
                            Inscription
                        </a>
                    </li>

                    <li><a href="#contact" className="hover:text-white">Contact</a></li>
                </ul>
            </div>
        </nav>
    );
}
