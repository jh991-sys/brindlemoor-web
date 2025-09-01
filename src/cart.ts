export interface CartLine { sku: string; qty: number; unitPrice: number; }
export function cartTotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.qty * l.unitPrice, 0);
}
