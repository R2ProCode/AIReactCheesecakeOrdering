export interface BaseFlavor { id: number; name: string; price: number; imageUrl: string }
export interface Topping { id: number; name: string; price: number }
export interface Order {
  id: number; customerName: string; email: string; baseFlavorId: number;
  baseFlavor: string; imageUrl: string; basePrice: number; toppings: Topping[];
  specialRequests: string | null; quantity: number; deliveryDate: string; total: number;
}
export interface CreateOrder {
  customerName: string; email: string; baseFlavorId: number; toppingIds: number[];
  specialRequests: string; quantity: number; deliveryDate: string;
}
