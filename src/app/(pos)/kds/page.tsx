"use client";
import React, { useState, useEffect } from 'react';
import { Bill } from '@/types';
import { Clock, CheckCircle, Flame } from 'lucide-react';

// Mock active orders for the kitchen view
const MOCK_ACTIVE_ORDERS: Bill[] = [
  {
    id: 101, invoiceNumber: 'RC-101', orderType: 'Dine In', paymentMethod: 'Cash',
    subtotal: 350, gst: 18, discount: 0, grandTotal: 368, isSynced: true,
    createdAt: new Date(Date.now() - 4 * 60000), // 4 mins ago (Green)
    items: [
      { cartItemId: '1', item: { id: '1', name: 'Triple Schezwan Rice', category: 'Rice', price: 190, isAvailable: true }, quantity: 1, selectedPortion: 'Full', selectedSpice: 'Extra Spicy 🌶️', finalPrice: 190 },
      { cartItemId: '2', item: { id: '2', name: 'Manchurian Gravy', category: 'Starters', price: 160, isAvailable: true }, quantity: 1, selectedPortion: 'Full', selectedSpice: 'Normal', finalPrice: 160 }
    ]
  },
  {
    id: 102, invoiceNumber: 'RC-102', orderType: 'Home Delivery', paymentMethod: 'UPI',
    subtotal: 280, gst: 14, discount: 0, grandTotal: 294, isSynced: true,
    createdAt: new Date(Date.now() - 17 * 60000), // 17 mins ago (Red Alert!)
    items: [
      { cartItemId: '3', item: { id: '3', name: 'Hakka Noodles', category: 'Noodles', price: 280, isAvailable: true }, quantity: 1, selectedPortion: 'Family Pack', selectedSpice: 'No MSG', finalPrice: 280 }
    ]
  }
];

export default function KitchenDisplaySystem() {
  const [orders, setOrders] = useState<Bill[]>(MOCK_ACTIVE_ORDERS);
  const [currentTime, setCurrentTime] = useState<number>(Date.now());

  // Update timer every minute to change color codes dynamically
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);

  const markOrderReady = (id: number) => {
    setOrders(orders.filter(order => order.id !== id));
  };

  const getCardColor = (createdAt: Date) => {
    const elapsedMins = Math.floor((currentTime - new Date(createdAt).getTime()) / 60000);
    if (elapsedMins >= 15) return 'bg-royalRed-900/90 border-red-500 animate-pulse'; // Delayed > 15 mins
    if (elapsedMins >= 10) return 'bg-amber-950/80 border-amber-500'; // Warning 10-15 mins
    return 'bg-zinc-900 border-zinc-700'; // New < 10 mins
  };

  return (
    <div className="p-6 bg-zinc-950 h-full overflow-y-auto">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <Flame className="text-royalRed-500 animate-bounce" size={32} />
          <h1 className="text-2xl font-black text-white tracking-wide">LIVE KITCHEN DISPLAY (KDS)</h1>
        </div>
        <div className="flex gap-4 text-xs font-bold">
          <span className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-700 rounded-md text-zinc-300">🟢 Normal (&lt;10m)</span>
          <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-950 border border-amber-500 rounded-md text-amber-400">🟡 Warning (10-15m)</span>
          <span className="flex items-center gap-1.5 px-3 py-1 bg-royalRed-900 border border-red-500 rounded-md text-red-200">🔴 Urgent (&gt;15m)</span>
        </div>
      </div>

      {/* Grid of Kitchen Order Tickets */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-12">
        {orders.length === 0 ? (
          <div className="col-span-4 text-center py-20 text-zinc-600 font-bold text-xl">
            🎉 All caught up! No active orders in the kitchen.
          </div>
        ) : (
          orders.map((order) => {
            const elapsedMins = Math.floor((currentTime - new Date(order.createdAt).getTime()) / 60000);
            return (
              <div key={order.id} className={`border-2 rounded-2xl flex flex-col justify-between overflow-hidden shadow-xl transition-all ${getCardColor(order.createdAt)}`}>
                <div>
                  {/* Ticket Header */}
                  <div className="bg-black/40 p-3 flex justify-between items-center border-b border-white/10">
                    <div>
                      <span className="font-extrabold text-base text-royalGold-400">#{order.invoiceNumber}</span>
                      <span className="block text-[11px] font-bold uppercase text-zinc-300 mt-0.5">{order.orderType}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-black/60 px-2.5 py-1 rounded-full text-xs font-mono font-bold text-zinc-200">
                      <Clock size={12} className="text-royalGold-400" />
                      <span>{elapsedMins}m ago</span>
                    </div>
                  </div>

                  {/* Item List */}
                  <div className="p-4 space-y-3">
                    {order.items.map((i) => (
                      <div key={i.cartItemId} className="border-b border-white/5 pb-2 last:border-none">
                        <div className="flex justify-between font-extrabold text-sm text-zinc-100">
                          <span>{i.item.name}</span>
                          <span className="text-royalGold-400">x{i.quantity}</span>
                        </div>
                        <div className="flex gap-2 mt-1">
                          <span className="text-[10px] bg-white/10 text-zinc-300 px-1.5 py-0.5 rounded font-bold uppercase">{i.selectedPortion}</span>
                          {i.selectedSpice !== 'Normal' && (
                            <span className="text-[10px] bg-royalGold-500 text-zinc-950 font-black px-1.5 py-0.5 rounded">{i.selectedSpice}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mark Ready Action */}
                <button
                  onClick={() => markOrderReady(order.id!)}
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <CheckCircle size={18} />
                  <span>Mark Order Ready</span>
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}