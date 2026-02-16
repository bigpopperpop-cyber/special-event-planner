
export interface GiftCardLog {
  id: string;
  date: string;
  amount: number;
  description: string;
  notes?: string;
}

export interface GiftCard {
  id: string;
  cardNumber: string;
  accessCode: string;
  originalBalance: number;
  currentBalance: number;
  source: string;
  dateReceived: string;
  dateCompleted?: string;
  logs?: GiftCardLog[];
}

export interface CashEntry {
  id: string;
  description: string;
  amount: number;
  dateAdded: string;
}

export interface CreditCardEntry {
  id: string;
  last4: string;
  amount: number;
  date: string;
  description: string;
  notes?: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
}

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Fixed missing Category export
export type Category = 'Documents' | 'Clothing' | 'Medical/Personal';

// Fixed missing PackingItem export
export interface PackingItem {
  id: string;
  category: Category;
  name: string;
  quantity: number;
  isPacked: boolean;
}
