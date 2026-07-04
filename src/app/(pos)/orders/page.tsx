"use client";
import React, { useState } from 'react';
import { Bill } from '@/types';
import { sendWhatsAppBill } from '@/lib/whatsapp';
import { Search, Printer, MessageSquare, ArrowUpRight } from 'lucide-react';

const MOCK_HISTORY: Bill[] = [
  {
    id: 1, invoiceNumber: 'RC-101', orderType: 'Dine In', paymentMethod: 'Cash',
    customerName: 'Rahul Sharma', customerPhone: '9876543210',
    subtotal: 350, gst: 18, discount: 0, grandTotal: 368, isSynced: true,
    createdAt: new Date(), items: []
  },
  {
    id: 2, invoiceNumber: 'RC-100', orderType: 'Home Delivery', paymentMethod: 'UPI',
    customerName: 'Priya Patel', customerPhone: '9123456789', customerAddress: 'Flat 402, Lotus Tower',
    subtotal: 540, gst: 27, discount: 40, grandTotal: 527, isSynced: true,
    createdAt: new Date(Date.now() - 3600000), items: []
  }
];

export default function OrderHistoryScreen() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = MOCK_HISTORY.filter(b =>
    b.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.customerPhone?.includes(searchTerm) ||
    b.customerName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-zinc-950 h-full overflow-y-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-black text-white">CUSTOMER HISTORY & BILLS</h1>

        {/* Search Bar */}
        <div className="relative w-72">
          <Search className="absolute left-3 top-2.5 text-zinc-400" size={16} />
          <input
            type="text"
            placeholder="Search Phone, Name or Inv #..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-royalGold-500"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-zinc-950 border-b border-zinc-800 text-xs text-zinc-400 uppercase font-extrabold tracking-wider">
              <th className="p-4">Invoice</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Type</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Total</th>
              <th className="p-4">Time</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800 text-sm">
            {filteredOrders.map((bill) => (
              <tr key={bill.id} className="hover:bg-zinc-800/50 transition-colors">
                <td className="p-4 font-bold text-royalGold-400">#{bill.invoiceNumber}</td>
                <td className="p-4">
                  <span className="font-bold text-zinc-100 block">{bill.customerName || 'Walk-in Customer'}</span>
                  <span className="text-xs text-zinc-400">{bill.customerPhone || 'No phone logged'}</span>
                </td>
                <td className="p-4">
                  <span className="bg-zinc-800 border border-zinc-700 px-2.5 py-1 rounded-md text-xs font-semibold text-zinc-300">
                    {bill.orderType}
                  </span>
                </td>
                <td className="p-4 font-semibold text-zinc-300">{bill.paymentMethod}</td>
                <td className="p-4 font-black text-emerald-400">₹{bill.grandTotal}</td>
                <td className="p-4 text-xs text-zinc-400">{new Date(bill.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => alert(`Reprinting Invoice #${bill.invoiceNumber}...`)}
                      className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg title='Reprint Receipt'"
                    >
                      <Printer size={16} />
                    </button>
                    <button
                      onClick={() => sendWhatsAppBill(bill)}
                      className="p-2 bg-royalGold-500 hover:bg-royalGold-400 text-zinc-950 rounded-lg title='Send WhatsApp'"
                    >
                      <MessageSquare size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}