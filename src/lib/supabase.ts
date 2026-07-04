import { createClient } from '@supabase/supabase-js';
import { db } from './db';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Function to push local Dexie (IndexedDB) bills to cloud storage when Wi-Fi reconnects
export const syncOfflineBillsToCloud = async () => {
  if (!navigator.onLine) {
    console.log("Device is currently offline. Billing continues locally via Dexie.");
    return;
  }

  try {
    // 1. Fetch all unsynced bills from tablet browser memory
    const unsyncedBills = await db.bills.where('isSynced').equals(0).toArray();

    if (unsyncedBills.length === 0) {
      console.log("All local orders are already synced to Supabase!");
      return;
    }

    console.log(`Syncing ${unsyncedBills.length} offline orders to cloud...`);

    // 2. Push to Supabase 'orders' table
    const { error } = await supabase.from('orders').insert(
      unsyncedBills.map((bill) => ({
        invoice_number: bill.invoiceNumber,
        order_type: bill.orderType,
        payment_method: bill.paymentMethod,
        subtotal: bill.subtotal,
        gst: bill.gst,
        discount: bill.discount,
        grand_total: bill.grandTotal,
        items_json: JSON.stringify(bill.items),
        created_at: bill.createdAt,
      }))
    );

    if (error) throw error;

    // 3. Mark locally saved bills as synced in Dexie
    const syncedIds = unsyncedBills.map((b) => b.id!).filter(Boolean);
    await db.bills.where('id').anyOf(syncedIds).modify({ isSynced: true });

    console.log("Cloud sync complete! KDS and Admin Analytics updated.");
  } catch (err) {
    console.error("Supabase Cloud Sync Failed:", err);
  }
};