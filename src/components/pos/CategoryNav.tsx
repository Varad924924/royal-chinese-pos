import React from 'react';
import { Category } from '@/types';

const CATEGORIES: Category[] = ["Soup", "Rice", "Noodles", "Starters", "Chinese Bhel", "Combos"];

interface Props {
  selectedCategory: Category | "All";
  onSelect: (category: Category | "All") => void;
}

export const CategoryNav: React.FC<Props> = ({ selectedCategory, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2 p-3 bg-zinc-900 border-b border-zinc-800">
      <button
        onClick={() => onSelect("All")}
        className={`px-4 py-3 rounded-lg font-bold text-sm transition-all ${
          selectedCategory === "All"
            ? "bg-royalGold-500 text-zinc-950 shadow-lg shadow-royalGold-500/20"
            : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
        }`}
      >
        All Items
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-3 rounded-lg font-bold text-sm transition-all ${
            selectedCategory === cat
              ? "bg-royalRed-600 text-royalGold-400 border border-royalGold-500 shadow-lg"
              : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};