import React, { useState } from 'react';
import { MenuItem, PortionSize, SpiceLevel } from '@/types';
import { useCartStore } from '@/store/useCartStore';

export const ItemCard: React.FC<{ item: MenuItem }> = ({ item }) => {
  const addItem = useCartStore((state) => state.addItem);
  const [portion, setPortion] = useState<PortionSize>('Full');
  const [spice, setSpice] = useState<SpiceLevel>('Normal');

  const getActivePrice = () => {
    if (portion === 'Half' && item.halfPrice) return item.halfPrice;
    if (portion === 'Family Pack' && item.familyPrice) return item.familyPrice;
    return item.price;
  };

  return (
    <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-3 flex flex-col justify-between hover:border-royalGold-500/50 transition-all">
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-base text-zinc-100 line-clamp-1">{item.name}</h3>
          <span className="text-royalGold-400 font-extrabold text-lg">₹{getActivePrice()}</span>
        </div>

        {/* Portion Toggles */}
        <div className="grid grid-cols-2 gap-1 mb-2">
          {item.halfPrice && (
            <button
              onClick={() => setPortion('Half')}
              className={`py-1 text-xs font-semibold rounded ${
                portion === 'Half' ? 'bg-royalRed-600 text-white' : 'bg-zinc-700 text-zinc-400'
              }`}
            >
              Half (₹{item.halfPrice})
            </button>
          )}
          <button
            onClick={() => setPortion('Full')}
            className={`py-1 text-xs font-semibold rounded ${
              portion === 'Full' ? 'bg-royalRed-600 text-white' : 'bg-zinc-700 text-zinc-400'
            }`}
          >
            Full (₹{item.price})
          </button>
        </div>

        {/* Spice / Modifier Tags */}
        <div className="flex gap-1 overflow-x-auto pb-1 mb-3">
          {(['Normal', 'Extra Spicy 🌶️', 'Jain', 'Dry', 'Gravy'] as SpiceLevel[]).map((tag) => (
            <button
              key={tag}
              onClick={() => setSpice(tag)}
              className={`px-2 py-0.5 text-[10px] rounded-full whitespace-nowrap ${
                spice === tag ? 'bg-royalGold-500 text-zinc-950 font-bold' : 'bg-zinc-900 text-zinc-400'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => addItem(item, portion, spice)}
        className="w-full py-2.5 bg-royalRed-600 hover:bg-royalRed-500 active:scale-95 text-royalGold-400 font-bold rounded-lg shadow-md border border-royalRed-500 transition-transform flex items-center justify-center gap-1"
      >
        <span>+ Add to Wok</span>
      </button>
    </div>
  );
};