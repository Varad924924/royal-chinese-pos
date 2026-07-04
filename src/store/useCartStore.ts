import { create } from 'zustand';
import { CartItem, MenuItem, OrderType, PaymentMethod, PortionSize, SpiceLevel } from '@/types';

interface CartState {
  items: CartItem[];
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  discount: number;
  customerName: string;
  customerPhone: string;
  customerAddress: string;

  // Actions
  addItem: (item: MenuItem, portion?: PortionSize, spice?: SpiceLevel) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  setOrderType: (type: OrderType) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  setDiscount: (amount: number) => void;
  setCustomerDetails: (name: string, phone: string, address?: string) => void;
  clearCart: () => void;

  // Computed (Getters)
  getSubtotal: () => number;
  getGST: () => number;
  getGrandTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  orderType: 'Dine In',
  paymentMethod: 'Cash',
  discount: 0,
  customerName: '',
  customerPhone: '',
  customerAddress: '',

  addItem: (item, portion = 'Full', spice = 'Normal') => {
    let price = item.price;
    if (portion === 'Half' && item.halfPrice) price = item.halfPrice;
    if (portion === 'Family Pack' && item.familyPrice) price = item.familyPrice;

    const cartItemId = `${item.id}-${portion}-${spice}`;
    const existingItems = get().items;
    const existingIndex = existingItems.findIndex((i) => i.cartItemId === cartItemId);

    if (existingIndex > -1) {
      const updatedItems = [...existingItems];
      updatedItems[existingIndex].quantity += 1;
      set({ items: updatedItems });
    } else {
      set({
        items: [
          ...existingItems,
          { cartItemId, item, quantity: 1, selectedPortion: portion, selectedSpice: spice, finalPrice: price },
        ],
      });
    }
  },

  removeItem: (cartItemId) => {
    set({ items: get().items.filter((i) => i.cartItemId !== cartItemId) });
  },

  updateQuantity: (cartItemId, delta) => {
    const updatedItems = get().items
      .map((item) => {
        if (item.cartItemId === cartItemId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter(Boolean) as CartItem[];
    set({ items: updatedItems });
  },

  setOrderType: (orderType) => set({ orderType }),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
  setDiscount: (discount) => set({ discount }),
  setCustomerDetails: (customerName, customerPhone, customerAddress = '') =>
    set({ customerName, customerPhone, customerAddress }),
  clearCart: () => set({ items: [], discount: 0, customerName: '', customerPhone: '', customerAddress: '' }),

  getSubtotal: () => get().items.reduce((sum, i) => sum + i.finalPrice * i.quantity, 0),
  getGST: () => Math.round(get().getSubtotal() * 0.05), // Standard 5% restaurant GST
  getGrandTotal: () => {
    const total = get().getSubtotal() + get().getGST() - get().discount;
    return total > 0 ? total : 0;
  },
}));