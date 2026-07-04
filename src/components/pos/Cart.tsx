import React from 'react';
import { useCartStore } from '@/store/useCartStore';
import { Trash2, Plus, Minus } from 'lucide-react';
import { OrderType } from '@/types';

export const Cart: React.FC = () => {
  const {
    items, updateQuantity, removeItem, orderType, setOrderType,
    customerPhone, setCustomerDetails, getSubtotal, getGST,
    discount, setDiscount, getGrandTotal, clearCart
  } = useCartStore();

  return (
    <div className="flex flex-col h-full bg-zinc-900 border-l border-zinc-800 p-4">
      {/* Order Type Toggles */}
      <div className="grid grid-cols-3 gap-1 bg-zinc-800 p-1 rounded-lg mb-4">
        {(['Dine In', 'Take Away', 'Home Delivery'] as OrderType[]).map((type) => (
          <button
            key={type}
            onClick={() => setOrderType(type)}
            className={`py-2 rounded-md text-xs font-bold transition-all ${
              orderType === type ? 'bg-royalGold-500 text-zinc-950 shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Customer Quick Input */}
      <div className="mb-4">
        <input
          type="tel"
          placeholder="Customer Phone Number..."
          value={customerPhone}
          onChange={(e) => setCustomerDetails('', e.target.value)}
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-royalGold-500"
        />
      </div>

      {/* Cart Item List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1 mb-4">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-zinc-600">
            <span className="text-4xl mb-2">🍜</span>
            <p className="text-sm">Wok is empty. Add items to start!</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.cartItemId} className="bg-zinc-800/60 border border-zinc-700/50 p-2.5 rounded-lg flex justify-between items-center">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-zinc-100">{item.item.name}</span>
                  <span className="text-[10px] bg-royalRed-700 text-royalGold-400 px-1.5 py-0.5 rounded font-semibold">
                    {item.selectedPortion}
                  </span>
                </div>
                {item.selectedSpice !== 'Normal' && (
                  <span className="text-[11px] text-amber-400 block mt-0.5">▪ {item.selectedSpice}</span>
                )}
                <span className="text-xs text-zinc-400">₹{item.finalPrice} each</span>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2">
                <div className="flex items-center bg-zinc-900 border border-zinc-700 rounded-lg">
                  <button onClick={() => updateQuantity(item.cartItemId, -1)} className="p-1.5 hover:bg-zinc-800 text-zinc-400">
                    <Minus size={14} />
                  </button>
                  <span className="px-2 text-xs font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.cartItemId, 1)} className="p-1.5 hover:bg-zinc-800 text-zinc-400">
                    <Plus size={14} />
                  </button>
                </div>
                <button onClick={() => removeItem(item.cartItemId)} className="text-zinc-500 hover:text-red-400 p-1">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bill Math & Summaries */}
      <div className="bg-zinc-800/80 p-3 rounded-xl border border-zinc-700 space-y-1.5 text-sm mb-4">
        <div className="flex justify-between text-zinc-400">
          <span>Subtotal</span>
          <span>₹{getSubtotal()}</span>
        </div>
        <div className="flex justify-between text-zinc-400">
          <span>GST (5%)</span>
          <span>₹{getGST()}</span>
        </div>
        <div className="flex justify-between items-center text-zinc-400">
          <span>Discount (₹)</span>
          <input
            type="number"
            value={discount || ''}
            onChange={(e) => setDiscount(Number(e.target.value) || 0)}
            placeholder="0"
            className="w-16 bg-zinc-900 border border-zinc-700 rounded px-2 py-0.5 text-right text-white text-xs focus:outline-none focus:border-royalGold-500"
          />
        </div>
        <div className="border-t border-zinc-700 pt-1.5 flex justify-between font-extrabold text-lg text-royalGold-400">
          <span>Total Pay</span>
          <span>₹{getGrandTotal()}</span>
        </div>
      </div>
    </div>
  );
};