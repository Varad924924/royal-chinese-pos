import React from 'react';
import Link from 'next/link';
import { DollarSign, ShoppingBag, FileText, Star, Truck, Clock } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { title: "Today's Orders", value: "142", icon: ShoppingBag, color: "text-blue-400", bg: "bg-blue-500/10" },
    { title: "Today's Sales", value: "₹24,500", icon: DollarSign, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { title: "Bills Generated", value: "138", icon: FileText, color: "text-amber-400", bg: "bg-amber-500/10" },
    { title: "Top Selling Item", value: "Triple Rice", icon: Star, color: "text-royalGold-400", bg: "bg-royalGold-500/10" },
    { title: "Home Deliveries", value: "28", icon: Truck, color: "text-purple-400", bg: "bg-purple-500/10" },
    { title: "Pending Orders", value: "4", icon: Clock, color: "text-rose-400", bg: "bg-rose-500/10" },
  ];

  return (
    <div className="p-6 bg-zinc-950 h-full overflow-y-auto">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-royalRed-700 to-royalRed-900 border border-royalGold-500/40 rounded-2xl p-6 mb-8 flex justify-between items-center shadow-xl">
        <div>
          <h1 className="text-2xl font-black text-white">Welcome Back, Chef! 🥢</h1>
          <p className="text-zinc-300 text-sm mt-1">Here is what is happening at Royal Chinese & Kitchen today.</p>
        </div>
        <Link
          href="/billing"
          className="px-6 py-3 bg-royalGold-500 hover:bg-royalGold-400 text-zinc-950 font-extrabold rounded-xl shadow-lg transition-transform active:scale-95 text-sm"
        >
          Open Billing POS ➔
        </Link>
      </div>

      {/* Grid of Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-zinc-400">{stat.title}</p>
                <h3 className="text-2xl font-black text-zinc-100 mt-1">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <Icon size={24} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Navigation Panel */}
      <h3 className="font-bold text-zinc-400 text-sm mb-3 uppercase tracking-wider">Quick Jump</h3>
      <div className="grid grid-cols-4 gap-4">
        {["Kitchen View (KDS)", "Daily Expense Tracker", "Inventory & Stock", "Customer History"].map((label, idx) => (
          <div key={idx} className="bg-zinc-900 border border-zinc-800 hover:border-royalRed-500 p-4 rounded-xl cursor-pointer text-center font-bold text-sm text-zinc-300 transition-all">
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}