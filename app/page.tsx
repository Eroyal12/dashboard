"use client";

import { Dashboard } from "@/app/components/Dashboard";
import { useAccount } from "wagmi";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4 pb-8 bg-gradient-to-b from-gray-950 to-gray-900 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/hexagon-pattern.png')] bg-[length:50px_50px] opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-purple-500/20 opacity-30 animate-pulse-slow" />

      {isConnected ? (
        <>
          <Navbar />
          <section className="w-full max-w-5xl mx-auto mt-20 animate-slide-up">
            <Dashboard />
          </section>
        </>
      ) : (
        <Hero />
      )}
    </main>
  );
}
