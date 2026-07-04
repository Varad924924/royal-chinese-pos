import { Bill } from '@/types';

export const sendWhatsAppBill = (bill: Bill) => {
  if (!bill.customerPhone) {
    alert("Please enter a customer phone number first!");
    return;
  }

  // Format clean WhatsApp receipt message
  let message = `🥢 *ROYAL CHINESE & KITCHEN* 🥢\n`;
  message += `Hello ${bill.customerName || 'Foodie'}, here is your bill:\n\n`;
  message += `🧾 *Invoice:* #${bill.invoiceNumber}\n`;
  message += `🥡 *Order Type:* ${bill.orderType}\n`;
  message += `━━━━━━━━━━━━━━━━━━\n`;

  bill.items.forEach((i) => {
    message += `▪ *${i.quantity}x* ${i.item.name} (${i.selectedPortion}) - ₹${i.finalPrice * i.quantity}\n`;
    if (i.selectedSpice !== 'Normal') {
      message += `   _(Note: ${i.selectedSpice})_\n`;
    }
  });

  message += `━━━━━━━━━━━━━━━━━━\n`;
  message += `Subtotal: ₹${bill.subtotal}\n`;
  message += `GST (5%): ₹${bill.gst}\n`;
  if (bill.discount > 0) {
    message += `Discount: -₹${bill.discount}\n`;
  }
  message += `*Grand Total: ₹${bill.grandTotal}* (${bill.paymentMethod})\n\n`;
  message += `🙏 Thank you for dining with Royal Chinese & Kitchen! Have a delicious day!`;

  // Clean phone number (add +91 India country code if missing)
  let phone = bill.customerPhone.replace(/\D/g, '');
  if (phone.length === 10) {
    phone = `91${phone}`;
  }

  // Open WhatsApp Web/App
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
};