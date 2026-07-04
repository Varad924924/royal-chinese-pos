"use client";
import React, { useState } from 'react';
import { MenuItem, Category } from '@/types';
import { Plus, Edit2, CheckCircle2, XCircle } from 'lucide-react';

const INITIAL_MENU: MenuItem[] = [
  { id: '1', name: 'Triple Schezwan Rice', category: 'Rice', price: 190, halfPrice: 110, isAvailable: true },
  { id: '2', name: 'Veg Manchurian Gravy', category: 'Starters', price: 160, halfPrice: 90, isAvailable: true },
  { id: '3', name: 'Hakka Noodles', category: 'Noodles', price: 150, halfPrice: 80, familyPrice: 280, isAvailable: true },
];

export default function MenuManagementScreen() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');

  const toggleAvailability = (id: string) => {
    setMenuItems(menuItems.map(item =>
      item.id === id ? { ...item, isAvailable: !item.isAvailable } : item
    ));
  };

  const filteredMenu = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="p-6 bg-zinc-950 min-h-screen text-zinc-100">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black text-white">MENU & PORTION MANAGEMENT</h1>
          <p className="text-zinc-400 text-sm mt-1">Configure Half / Full portion pricing and toggle out-of-stock items instantly.</p>
        </div>
        <button
          onClick={() => alert("Opening Add New Item Modal...")}
          className="px-5 py-2.5 bg-royalRed-600 hover:bg-royalRed-500 text-royalGold-400 font-extrabold rounded-xl flex items-center gap-2 shadow-lg border border-royalRed-500 transition-all text-sm"
        >
          <Plus size={18} />
          <span>Add Menu Item</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {['All', 'Soup', 'Rice', 'Noodles', 'Starters', 'Chinese Bhel', 'Combos'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat as Category | 'All')}
            className={`px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-all ${
              selectedCategory === cat ? 'bg-royalGold-500 text-zinc-950' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-zinc-950 border-b border-zinc-800 text-xs text-zinc-400 uppercase font-extrabold tracking-wider">
              <th className="p-4">Dish Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Half Price</th>
              <th className="p-4">Full Price</th>
              <th className="p-4">Family Pack</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800 text-sm">
            {filteredMenu.map((item) => (
              <tr key={item.id} className="hover:bg-zinc-800/40 transition-colors">
                <td className="p-4 font-bold text-white">{item.name}</td>
                <td className="p-4"><span className="bg-zinc-800 px-2.5 py-1 rounded text-xs font-semibold text-royalGold-400">{item.category}</span></td>
                <td className="p-4 text-zinc-300">{item.halfPrice ? `₹${item.halfPrice}` : '—'}</td>
                <td className="p-4 font-extrabold text-emerald-400">₹{item.price}</td>
                <td className="p-4 text-zinc-300">{item.familyPrice ? `₹${item.familyPrice}` : '—'}</td>
                <td className="p-4">
                  <button
                    onClick={() => toggleAvailability(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      item.isAvailable ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                    }`}
                  >
                    {item.isAvailable ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    <span>{item.isAvailable ? 'In Stock' : 'Sold Out'}</span>
                  </button>
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => alert(`Editing ${item.name}...`)}
                    className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg"
                  >
                    <Edit2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}