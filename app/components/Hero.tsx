"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function Hero() {
  return (
    <div className="text-center mb-12 animate-fade-in">
      <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-purple-400 tracking-tight">
        Nusa Dashboard
      </h1>
      <p className="mt-4 text-lg text-gray-300 max-w-md mx-auto">
        Your ultimate hub for crypto insights, wallet management, and market trends.
      </p>
      <div className="mt-8 flex justify-center">
        <ConnectButton accountStatus="avatar" showBalance={false} chainStatus="icon" />
      </div>
    </div>
  );
}
