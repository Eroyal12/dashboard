"use client";

import { useWalletInfo } from "../hooks/useWalletInfo";

export default function WalletInfo() {
  const { address, balance } = useWalletInfo();

  return (
    <div className="container mx-auto px-4 my-12">
      <div className="relative p-8 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-lg border border-gray-700/50 text-white shadow-xl max-w-md w-full mx-auto flex flex-col items-center gap-6 transition-all duration-300 hover:shadow-2xl hover:scale-105 animate-fade-in">
        <div className="absolute inset-0 rounded-2xl bg-[url('/hexagon-pattern.png')] bg-[length:50px_50px] opacity-5"></div>

        <div className="flex flex-col items-center gap-2 relative">
          <div className="flex items-center gap-2">
            <p className="text-sm text-gray-400">Wallet Status</p>
            <span
              className={`w-2 h-2 rounded-full ${
                address ? "bg-green-400" : "bg-red-400"
              } animate-pulse`}
              title={address ? "Connected" : "Not Connected"}
            ></span>
          </div>
          <div className="flex items-center gap-3">
            <p
              className={`text-lg font-semibold tracking-tight break-all ${
                address ? "text-white" : "text-gray-500"
              }`}
            >
              {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "Not Connected"}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-gray-400">Balance</p>
          <p
            className={`text-2xl font-extrabold ${
              balance ? "text-green-300 animate-pulse" : "text-gray-500"
            }`}
          >
            {balance !== null && balance !== undefined
              ? `${parseFloat(balance).toFixed(4)} ETH`
              : "Loading..."}
          </p>
        </div>
      </div>
    </div>
  );
}
