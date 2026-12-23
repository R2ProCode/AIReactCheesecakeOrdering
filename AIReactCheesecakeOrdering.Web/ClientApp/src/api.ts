import type { BaseFlavor, CreateOrder, Order, Topping } from './types';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch('/api/' + path, options);
  if (!response.ok) {
    let message = 'Something went wrong. Please try again.';
    try {
      const body = await response.json();
      message = body.error ?? (body.errors ? Object.values(body.errors).flat().join(' ') : body.title) ?? message;
    } catch { /* The server may return an empty response. */ }
    throw new Error(message);
  }
  return response.json() as Promise<T>;
}

export const api = {
  flavors: () => request<BaseFlavor[]>('base-flavors'),
  toppings: () => request<Topping[]>('toppings'),
  orders: () => request<Order[]>('orders'),
  order: (id: string) => request<Order>('orders/' + encodeURIComponent(id)),
  create: (order: CreateOrder) => request<Order>('orders', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(order),
  }),
};
export const money = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
export const dateLabel = (date: string) => date ? new Date(date + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Not selected';
export const localToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
