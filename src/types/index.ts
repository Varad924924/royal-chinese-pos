export type Category = "Soup" | "Rice" | "Noodles" | "Starters" | "Chinese Bhel" | "Combos";

export type PortionSize = "Half" | "Full" | "Family Pack";
export type SpiceLevel = "Normal" | "Extra Spicy 🌶️" | "Jain" | "No MSG" | "Dry" | "Gravy";

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  price: number;
  halfPrice?: number;
  familyPrice?: number;
  isAvailable: boolean;
}

export interface CartItem {
  cartItemId: string; // Unique ID for combinations of item + portion + spice
  item: MenuItem;
  quantity: number;
  selectedPortion: PortionSize;
  selectedSpice: SpiceLevel;
  finalPrice: number;
}

export type OrderType = "Dine In" | "Take Away" | "Home Delivery";
export type PaymentMethod = "Cash" | "UPI" | "Card";

export interface Bill {
  id?: number; // Dexie auto-increment ID
  invoiceNumber: string;
  items: CartItem[];
  subtotal: number;
  gst: number;
  discount: number;
  grandTotal: number;
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  customerName?: string;
  customerPhone?: string;
  customerAddress?: string;
  createdAt: Date;
  isSynced: boolean;
}