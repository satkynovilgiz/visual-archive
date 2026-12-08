import { SITE } from "./site";

export function formatPrice(price: number | null): string {
  if (price === null) return "Not for sale";
  return `$${price.toLocaleString("en-US")}`;
}

export const SITE_NAME = SITE.name;
