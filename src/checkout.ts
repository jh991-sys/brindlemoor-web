import { cartTotal, CartLine } from "./cart.js";
export interface CheckoutResult { total: number; steps: string[]; }
export function checkout(lines: CartLine[]): CheckoutResult {
  return { total: cartTotal(lines), steps: ["address", "payment", "review"] };
}
