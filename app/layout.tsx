"use client";

import "./globals.css";
import { useState } from "react";
import Navbar from "../components/Navbar";
import PageTransition from "../components/PageTransition";
import Loader from "../components/Loader";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  return (
    <html lang="en">
      <body className="bg-black text-white">
        {loading && <Loader onFinish={() => setLoading(false)} />}

        {!loading && (
          <>
            <Navbar />
            <main className="pt-24 px-4">
              <PageTransition>{children}</PageTransition>
            </main>
          </>
        )}
      </body>
    </html>
  );
}
