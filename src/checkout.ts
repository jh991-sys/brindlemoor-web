import { cartTotal, CartLine } from "./cart.js";
export function checkout(lines: CartLine[]): { total: number } {
  return { total: cartTotal(lines) };
}
