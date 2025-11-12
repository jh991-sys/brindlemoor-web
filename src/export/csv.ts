import { CartLine } from "../cart.js";
export function toCsv(lines: CartLine[]): string {
  return ["sku,qty,unitPrice", ...lines.map(l => l.sku + "," + l.qty + "," + l.unitPrice)].join("\n");
}
