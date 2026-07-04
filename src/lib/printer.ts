import { Bill } from '@/types';

// ESC/POS Byte Commands for Thermal Printers
const ESC_INIT = new Uint8Array([0x1B, 0x40]);
const ESC_BOLD_ON = new Uint8Array([0x1B, 0x45, 0x01]);
const ESC_BOLD_OFF = new Uint8Array([0x1B, 0x45, 0x00]);
const ESC_CUT = new Uint8Array([0x1D, 0x56, 0x41, 0x10]);

export class ThermalPrinter {
  private device: BluetoothDevice | null = null;
  private characteristic: BluetoothRemoteGATTCharacteristic | null = null;

  async connect(): Promise<boolean> {
    try {
      this.device = await navigator.bluetooth.requestDevice({
        filters: [{ services: ['000018f0-0000-1000-8000-00805f9b34fb'] }], // Standard ESC/POS BLE Service
        optionalServices: ['000018f0-0000-1000-8000-00805f9b34fb']
      });

      const server = await this.device.gatt?.connect();
      const service = await server?.getPrimaryService('000018f0-0000-1000-8000-00805f9b34fb');
      const characteristics = await service?.getCharacteristics();

      if (characteristics && characteristics.length > 0) {
        this.characteristic = characteristics[0];
        return true;
      }
      return false;
    } catch (error) {
      console.error("Bluetooth Printer Error:", error);
      return false;
    }
  }

  private async sendCommand(data: Uint8Array | string) {
    if (!this.characteristic) return;
    const buffer = typeof data === 'string' ? new TextEncoder().encode(data) : data;
    await this.characteristic.writeValue(buffer);
  }

  // Print Kitchen Order Token (KOT) - No prices, only items, portions & spice tags
  async printKOT(bill: Bill) {
    await this.sendCommand(ESC_INIT);
    await this.sendCommand(ESC_BOLD_ON);
    await this.sendCommand(`--- KITCHEN ORDER TOKEN ---\n`);
    await this.sendCommand(`Type: ${bill.orderType.toUpperCase()}\n`);
    await this.sendCommand(`Time: ${new Date().toLocaleTimeString('en-IN')}\n`);
    await this.sendCommand(ESC_BOLD_OFF);
    await this.sendCommand(`------------------------------\n`);

    bill.items.forEach(async (item) => {
      await this.sendCommand(`${item.quantity}x ${item.item.name} (${item.selectedPortion})\n`);
      if (item.selectedSpice !== 'Normal') {
        await this.sendCommand(`   *** ${item.selectedSpice.toUpperCase()} ***\n`);
      }
    });

    await this.sendCommand(`------------------------------\n\n\n`);
    await this.sendCommand(ESC_CUT);
  }

  // Print Customer Invoice - Full financial breakdown
  async printInvoice(bill: Bill) {
    await this.sendCommand(ESC_INIT);
    await this.sendCommand(ESC_BOLD_ON);
    await this.sendCommand(`   ROYAL CHINESE & KITCHEN   \n`);
    await this.sendCommand(ESC_BOLD_OFF);
    await this.sendCommand(`Inv: #${bill.invoiceNumber}\n`);
    await this.sendCommand(`Date: ${new Date().toLocaleString('en-IN')}\n`);
    await this.sendCommand(`------------------------------\n`);
    await this.sendCommand(`Item         Qty    Price\n`);
    await this.sendCommand(`------------------------------\n`);

    bill.items.forEach(async (i) => {
      const name = i.item.name.padEnd(12).slice(0, 12);
      await this.sendCommand(`${name}   ${i.quantity}      INR ${i.finalPrice * i.quantity}\n`);
    });

    await this.sendCommand(`------------------------------\n`);
    await this.sendCommand(`Subtotal:            INR ${bill.subtotal}\n`);
    await this.sendCommand(`GST (5%):            INR ${bill.gst}\n`);
    if (bill.discount > 0) {
      await this.sendCommand(`Discount:           -INR ${bill.discount}\n`);
    }
    await this.sendCommand(ESC_BOLD_ON);
    await this.sendCommand(`GRAND TOTAL:         INR ${bill.grandTotal}\n`);
    await this.sendCommand(ESC_BOLD_OFF);
    await this.sendCommand(`------------------------------\n`);
    await this.sendCommand(`     Thank You! Visit Again!    \n\n\n`);
    await this.sendCommand(ESC_CUT);
  }
}