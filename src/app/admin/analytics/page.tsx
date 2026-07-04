"use client";
import React, { useState } from 'react';
import { DollarSign, TrendingDown, TrendingUp, PlusCircle, Wallet } from 'lucide-react';

interface PettyCashExpense {
  id: number;
  reason: string;
  amount: number;
  time: string;
}

export default function AdminAnalyticsScreen() {
  const [expenses, setExpenses] = useState<PettyCashExpense[]>([
    { id: 1, reason: 'Emergency Spring Onions & Coriander', amount: 450, time: '11:30 AM' },
    { id: 2, reason: 'Commercial Gas Cylinder Refill', amount: 1800, time: '02:15 PM' },
    { id: 3, reason: 'Ice bags for beverages', amount: 150, time: '04:00 PM' },
  ]);
  const [newReason, setNewReason] = useState('');
  const [newAmount, setNewAmount] = useState('');

  // Financial Math
  const totalGrossSales = 28500;
  const totalPettyCash = expenses.reduce((sum, item) => sum + item.amount, 0);
  const estimatedFoodCost = Math.round(totalGrossSales * 0.30); // Avg 30% raw material cost
  const trueNetProfit = totalGrossSales - totalPettyCash - estimatedFoodCost;

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReason || !newAmount) return;
    setExpenses([
      ...expenses,
      { id: Date.now(), reason: newReason, amount: Number(newAmount), time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }
    ]);
    setNewReason('');
    setNewAmount('');
  };

  return (
    <div className="p-6 bg-zinc-950 min-h-screen text-zinc-100">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-wide text-white">ADMIN FINANCIAL ANALYTICS</h1>
        <p className="text-zinc-400 text-sm mt-1">Real-time daily gross revenue, petty cash logging, and net profit tracking.</p>
      </div>

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Gross Daily Sales</p>
              <h2 className="text-3xl font-black text-emerald-400 mt-2">₹{totalGrossSales.toLocaleString('en-IN')}</h2>
            </div>
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl"><TrendingUp size={24} /></div>
          </div>
          <span className="text-xs text-zinc-500 mt-4 block">Total across Dine-In, Takeaway & Delivery</span>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Petty Cash Payouts</p>
              <h2 className="text-3xl font-black text-rose-400 mt-2">₹{totalPettyCash.toLocaleString('en-IN')}</h2>
            </div>
            <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl"><TrendingDown size={24} /></div>
          </div>
          <span className="text-xs text-zinc-500 mt-4 block">Logged cash payouts from register today</span>
        </div>

        <div className="bg-gradient-to-br from-royalRed-800 to-zinc-900 border border-royalGold-500/50 p-6 rounded-2xl relative overflow-hidden shadow-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-extrabold text-royalGold-400 uppercase tracking-wider">True Daily Net Profit</p>
              <h2 className="text-3xl font-black text-white mt-2">₹{trueNetProfit.toLocaleString('en-IN')}</h2>
            </div>
            <div className="p-3 bg-royalGold-500/20 text-royalGold-400 rounded-xl"><Wallet size={24} /></div>
          </div>
          <span className="text-xs text-zinc-300 mt-4 block">After 30% est. food cost & petty cash deduction</span>
        </div>
      </div>

      {/* Petty Cash Logger Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Expense Form */}
        <div className="md:col-span-4 bg-zinc-900 border border-zinc-800 p-6 rounded-2xl h-fit">
          <h3 className="text-lg font-black text-white mb-4 flex items-center gap-2">
            <PlusCircle className="text-royalGold-400" size={20} />
            <span>Log Petty Cash Payout</span>
          </h3>
          <form onSubmit={handleAddExpense} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-zinc-400 block mb-1">Expense Reason / Item</label>
              <input
                type="text"
                placeholder="e.g., Coriander, Ice, Gas..."
                value={newReason}
                onChange={(e) => setNewReason(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-royalGold-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-zinc-400 block mb-1">Amount Paid (₹)</label>
              <input
                type="number"
                placeholder="0.00"
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-royalGold-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-royalRed-600 hover:bg-royalRed-500 active:scale-95 text-royalGold-400 font-black rounded-xl shadow-lg border border-royalRed-500 transition-all text-sm uppercase tracking-wider"
            >
              Deduct From Register
            </button>
          </form>
        </div>

        {/* Expense Log List */}
        <div className="md:col-span-8 bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
          <h3 className="text-lg font-black text-white mb-4">Today&apos;s Expense Log</h3>
          <div className="space-y-3">
            {expenses.map((item) => (
              <div key={item.id} className="bg-zinc-950 border border-zinc-800/80 p-4 rounded-xl flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-sm text-zinc-200">{item.reason}</h4>
                  <span className="text-xs text-zinc-500 font-mono mt-0.5 block">Logged at {item.time}</span>
                </div>
                <span className="font-extrabold text-rose-400 text-base">-₹{item.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}