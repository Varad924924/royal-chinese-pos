"use client";
import React, { useState } from 'react';
import { AlertTriangle, Package, ArrowDownRight, RefreshCw } from 'lucide-react';

interface Ingredient {
  id: string;
  name: string;
  stock: number;
  unit: string;
  lowStockThreshold: number;
}

export default function InventoryScreen() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    { id: '1', name: 'Basmati Rice (Cooked)', stock: 8500, unit: 'g', lowStockThreshold: 2000 },
    { id: '2', name: 'Hakka Noodles (Boiled)', stock: 4200, unit: 'g', lowStockThreshold: 1500 },
    { id: '3', name: 'Fresh Cabbage (Shredded)', stock: 800, unit: 'g', lowStockThreshold: 1000 }, // Low Stock Alert!
    { id: '4', name: 'Schezwan Sauce', stock: 450, unit: 'ml', lowStockThreshold: 500 }, // Low Stock Alert!
    { id: '5', name: 'Spring Onions', stock: 1200, unit: 'g', lowStockThreshold: 500 },
  ]);

  const simulateOrderDeduction = () => {
    // Simulating deduction for 1 Triple Rice (100g rice + 50g noodles + 50g cabbage)
    setIngredients(ingredients.map(ing => {
      if (ing.name.includes('Rice')) return { ...ing, stock: ing.stock - 100 };
      if (ing.name.includes('Noodles')) return { ...ing, stock: ing.stock - 50 };
      if (ing.name.includes('Cabbage')) return { ...ing, stock: ing.stock - 50 };
      return ing;
    }));
  };

  return (
    <div className="p-6 bg-zinc-950 min-h-screen text-zinc-100">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black text-white">RECIPE-LEVEL INVENTORY</h1>
          <p className="text-zinc-400 text-sm mt-1">Automatic raw material deductions per dish sold with low-stock warnings.</p>
        </div>
        <button
          onClick={simulateOrderDeduction}
          className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold rounded-xl flex items-center gap-2 text-xs border border-zinc-700"
        >
          <RefreshCw size={14} />
          <span>Test Deduct (1x Triple Rice)</span>
        </button>
      </div>

      {/* Low Stock Warning Banner */}
      {ingredients.some(i => i.stock <= i.lowStockThreshold) && (
        <div className="bg-royalRed-900/80 border-2 border-red-500 rounded-2xl p-4 mb-6 flex items-center gap-3 animate-pulse">
          <AlertTriangle className="text-royalGold-400 shrink-0" size={28} />
          <div>
            <h4 className="font-extrabold text-white text-sm">LOW STOCK WARNING 🌶️</h4>
            <p className="text-xs text-red-200 mt-0.5">
              Cabbage and Sauces are running below threshold! Restock immediately to prevent kitchen delays during rush hour.
            </p>
          </div>
        </div>
      )}

      {/* Ingredients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ingredients.map((ing) => {
          const isLow = ing.stock <= ing.lowStockThreshold;
          return (
            <div
              key={ing.id}
              className={`p-5 rounded-2xl border transition-all ${
                isLow ? 'bg-zinc-900 border-red-500/80 shadow-lg shadow-red-500/10' : 'bg-zinc-900 border-zinc-800'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <span className="font-extrabold text-base text-zinc-100">{ing.name}</span>
                <Package className={isLow ? 'text-red-400' : 'text-zinc-500'} size={20} />
              </div>

              <div className="flex items-baseline gap-1">
                <span className={`text-3xl font-black ${isLow ? 'text-red-400' : 'text-royalGold-400'}`}>
                  {ing.stock}
                </span>
                <span className="text-xs font-bold text-zinc-400 uppercase">{ing.unit}</span>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800 flex justify-between items-center text-xs text-zinc-400">
                <span>Alert Threshold:</span>
                <span className="font-mono font-bold text-zinc-300">{ing.lowStockThreshold} {ing.unit}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}