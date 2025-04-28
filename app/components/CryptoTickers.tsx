"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CoingeckoResponseItem, CryptoData } from "../types/crypto";
import Pagination from "./Pagination";

export default function CryptoTickers() {
  const [tickers, setTickers] = useState<CryptoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const totalPages = Math.ceil(tickers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTickers = tickers.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  useEffect(() => {
    async function fetchTickers() {
      const res = await fetch("/api/coingecko");
      const data: CoingeckoResponseItem[] = await res.json();

      const parsed: CryptoData[] = data.map((item) => ({
        id: item.id,
        name: item.name,
        symbol: item.symbol,
        image: item.image,
        price: item.current_price,
        change24h: item.price_change_percentage_24h,
      }));

      setTickers(parsed);
      setLoading(false);
    }
    fetchTickers();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center p-6 rounded-2xl bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 animate-pulse"
            >
              <div className="w-12 h-12 bg-gray-700 rounded-full mb-4" />
              <div className="h-5 bg-gray-700 rounded w-3/4 mb-2" />
              <div className="h-4 bg-gray-600 rounded w-1/2 mb-2" />
              <div className="h-4 bg-gray-600 rounded w-1/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 animate-fade-in">
        {currentTickers.map((crypto) => (
          <div
            key={crypto.id}
            className="cursor-pointer relative flex flex-col items-center p-6 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 backdrop-blur-lg border border-gray-700/50 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <Image
              src={crypto.image}
              alt={crypto.name}
              width={48}
              height={48}
              className="rounded-full border-2 border-gray-600/50"
            />
            <h2 className="text-2xl font-extrabold mt-3 tracking-tight">
              {crypto.name}{" "}
              <span className="text-sm font-normal text-gray-400">
                {crypto.symbol.toUpperCase()}
              </span>
            </h2>
            <p className="mt-2 text-lg font-semibold text-gray-200">
              ${crypto.price.toLocaleString()}
            </p>
            <p
              className={`mt-2 text-base font-medium ${
                crypto.change24h >= 0 ? "text-green-400" : "text-red-400"
              } animate-pulse`}
            >
              {crypto.change24h >= 0 ? "+" : ""}
              {crypto.change24h.toFixed(2)}%
            </p>

            <span className="absolute top-2 right-2 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
              24h
            </span>
          </div>
        ))}
      </div>

      {tickers.length > itemsPerPage && (
        <Pagination currentPage={currentPage} totalPages={totalPages} goToPage={goToPage} />
      )}
    </div>
  );
}
