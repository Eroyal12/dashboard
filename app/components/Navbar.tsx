"use client";

import { useDisconnect } from "wagmi";

export default function Navbar() {
  const { disconnect } = useDisconnect();

  return (
    <header className="fixed top-0 left-0 right-0 z-10 p-4 bg-gray-900/50 backdrop-blur-lg border-b border-gray-700/50 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-white">Nusa Dashboard</h1>
      <button
        onClick={() => disconnect()}
        className="relative flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-semibold hover:from-red-400 hover:to-red-500 transition-all duration-300 cursor-pointer"
      >
        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        Disconnect
      </button>
    </header>
  );
}
