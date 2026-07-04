"use client";
import React, { useState } from 'react';
import { CategoryNav } from '@/components/pos/CategoryNav';
import { ItemCard } from '@/components/pos/ItemCard';
import { Cart } from '@/components/pos/Cart';
import { PaymentBar } from '@/components/pos/PaymentBar';
import { Category, MenuItem } from '@/types';

// Sample Mock Menu Database
const MOCK_MENU: MenuItem[] = [
  { id: '1', name: 'Triple Schezwan Rice', category: 'Rice', price: 190, halfPrice: 110, isAvailable: true },
  { id: '2', name: 'Veg Manchurian Gravy', category: 'Starters', price: 160, halfPrice: 90, isAvailable: true },
  { id: '3', name: 'Hakka Noodles', category: 'Noodles', price: 150, halfPrice: 80, familyPrice: 280, isAvailable: true },
  { id: '4', name: 'Paneer Chilly Dry', category: 'Starters', price: 180, isAvailable: true },
  { id: '5', name: 'Manchow Soup', category: 'Soup', price: 90, isAvailable: true },
  { id: '6', name: 'Chinese Bhel', category: 'Chinese Bhel', price: 70, isAvailable: true },
];

export default function BillingScreen() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');

  const filteredItems = selectedCategory === 'All'
    ? MOCK_MENU
    : MOCK_MENU.filter((item) => item.category === selectedCategory);

  return (
    <div className="grid grid-cols-12 h-full w-full">
      {/* Left Column: Categories (2 Columns in Grid) */}
      <div className="col-span-2 bg-zinc-900 border-r border-zinc-800 flex flex-col">
        <div className="p-3 bg-zinc-950 text-xs font-bold text-zinc-400 uppercase tracking-wider">Categories</div>
        <div className="flex-1 overflow-y-auto">
          <CategoryNav selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
        </div>
      </div>

      {/* Center Column: Item Grid (6 Columns in Grid) */}
      <div className="col-span-6 bg-zinc-950 p-4 overflow-y-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pb-20">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* Right Column: Live Cart & Payment Bar (4 Columns in Grid) */}
      <div className="col-span-4 flex flex-col h-full bg-zinc-900 border-l border-zinc-800">
        <div className="flex-1 overflow-hidden">
          <Cart />
        </div>
        <PaymentBar />
      </div>
    </div>
  );
}