export interface CartLine { sku: string; qty: number; unitPrice: number; }
export function cartTotal(lines: CartLine[]): number {
  const cents = lines.reduce((s, l) => s + Math.round(l.qty * l.unitPrice * 100), 0);
  return cents / 100;
}
