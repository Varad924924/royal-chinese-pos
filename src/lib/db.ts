import Dexie, { type EntityTable } from 'dexie';
import { Bill, MenuItem } from '@/types';

const db = new Dexie('RoyalChineseDB') as Dexie & {
  bills: EntityTable<Bill, 'id'>;
  menuItems: EntityTable<MenuItem, 'id'>;
};

// Schema declaration
db.version(1).stores({
  bills: '++id, invoiceNumber, createdAt, isSynced, orderType',
  menuItems: 'id, category, name, isAvailable'
});

export { db };