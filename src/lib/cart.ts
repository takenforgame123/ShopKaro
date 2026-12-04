import { products } from './products';
export interface CartItem { id: number; quantity: number }
export function updateCart(cart: CartItem[], id: number, quantity: number): CartItem[] {
  const product = products.find(p => p.id === id);
  if (!product) return cart;
  const count = Math.min(product.stock, Math.max(0, Math.floor(quantity)));
  const rest = cart.filter(item => item.id !== id);
  return count ? [...rest, { id, quantity: count }] : rest;
}
export function cartTotals(cart: CartItem[]) {
  const subtotal = cart.reduce((sum, item) => sum + (products.find(p => p.id === item.id)?.price ?? 0) * item.quantity, 0);
  const delivery = subtotal > 0 ? 199 : 0;
  return { subtotal, delivery, total: subtotal + delivery };
}
