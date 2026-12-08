import { SITE } from "./site";

/** "" when no price is listed (undefined), "Not for sale" for null. */
export function formatPrice(price: number | null | undefined): string {
  if (price === undefined) return "";
  if (price === null) return "Not for sale";
  return `$${price.toLocaleString("en-US")}`;
}

export const SITE_NAME = SITE.name;
