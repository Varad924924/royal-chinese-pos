import React, { useState } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { PaymentMethod } from '@/types';
import { Printer, MessageSquare, CheckCircle } from 'lucide-react';

export const PaymentBar: React.FC = () => {
  const { paymentMethod, setPaymentMethod, getGrandTotal, clearCart, items } = useCartStore();
  const [cashTendered, setCashTendered] = useState<number>(0);
  const total = getGrandTotal();

  const handleGenerateBill = (action: 'print' | 'whatsapp') => {
    if (items.length === 0) return;

    // Here we trigger ESC-POS printer or WhatsApp automations
    alert(`Order Confirmed via ${paymentMethod}! Triggering ${action.toUpperCase()}...`);
    clearCart();
    setCashTendered(0);
  };

  return (
    <div className="bg-zinc-900 border-t border-zinc-800 p-4">
      {/* Payment Modes */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        {(['Cash', 'UPI', 'Card'] as PaymentMethod[]).map((method) => (
          <button
            key={method}
            onClick={() => setPaymentMethod(method)}
            className={`py-2 rounded-lg font-bold text-sm border transition-all ${
              paymentMethod === method
                ? 'bg-royalRed-600 border-royalGold-500 text-white shadow-md'
                : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700'
            }`}
          >
            {method}
          </button>
        ))}
      </div>

      {/* Quick Cash Buttons for cashier speed */}
      {paymentMethod === 'Cash' && total > 0 && (
        <div className="mb-3 bg-zinc-800/50 p-2 rounded-lg border border-zinc-700/50">
          <div className="flex justify-between items-center text-xs text-zinc-400 mb-1.5">
            <span>Quick Tender:</span>
            {cashTendered > total && (
              <span className="text-emerald-400 font-bold">Change: ₹{cashTendered - total}</span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-1">
            {[total, Math.ceil(total / 100) * 100, 500, 1000].map((amt, idx) => (
              <button
                key={idx}
                onClick={() => setCashTendered(amt)}
                className="bg-zinc-700 hover:bg-zinc-600 text-zinc-200 text-xs py-1 rounded font-semibold"
              >
                ₹{amt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Action Trigger Buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          disabled={items.length === 0}
          onClick={() => handleGenerateBill('print')}
          className="py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-extrabold rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all"
        >
          <Printer size={18} />
          <span>Print Bill</span>
        </button>

        <button
          disabled={items.length === 0}
          onClick={() => handleGenerateBill('whatsapp')}
          className="py-3 bg-royalGold-500 hover:bg-royalGold-400 disabled:opacity-50 text-zinc-950 font-extrabold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-royalGold-500/20 transition-all"
        >
          <MessageSquare size={18} />
          <span>WhatsApp Bill</span>
        </button>
      </div>
    </div>
  );
};