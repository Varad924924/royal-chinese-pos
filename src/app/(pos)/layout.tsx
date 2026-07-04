"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, UtensilsCrossed, Clock } from 'lucide-react';

export default function POSLayout({ children }: { children: React.ReactNode }) {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-zinc-950">
      {/* Red & Gold Header */}
      <header className="h-14 bg-royalRed-700 border-b border-royalGold-500 px-4 flex items-center justify-between shrink-0 shadow-lg">
        <div className="flex items-center gap-3">
          <UtensilsCrossed className="text-royalGold-400 animate-pulse" size={24} />
          <Link href="/" className="font-black text-lg tracking-wider text-white">
            ROYAL CHINESE <span className="text-royalGold-400 font-normal text-xs">& KITCHEN</span>
          </Link>
        </div>

        {/* Global Quick Search */}
        <div className="relative w-1/3 max-w-md">
          <Search className="absolute left-3 top-2.5 text-zinc-400" size={16} />
          <input
            type="text"
            placeholder="Quick Search Manchurian, Rice..."
            className="w-full bg-royalRed-800/80 border border-royalRed-500 rounded-full pl-9 pr-4 py-1.5 text-sm text-white placeholder-zinc-300 focus:outline-none focus:border-royalGold-400"
          />
        </div>

        {/* Live Clock */}
        <div className="flex items-center gap-2 bg-royalRed-800 px-3 py-1.5 rounded-lg border border-royalRed-600 font-mono text-sm text-royalGold-400 font-bold">
          <Clock size={16} />
          <span>{time || "Loading..."}</span>
        </div>
      </header>

      {/* Main App Workspace */}
      <main className="flex-1 overflow-hidden">{children}</main>
    </div>
  );
}