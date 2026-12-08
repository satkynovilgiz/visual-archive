// Site-wide settings. Replace the placeholders with your own details.
export const SITE = {
  name: "Visual Archive",
  description: "A catalogue of paintings, drawings, prints and objects.",
  /** Shown on the About page; external links open in a new tab. */
  links: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Portfolio", href: "https://example.com/" },
  ],
  /** Shown bottom-right on the About page; clicking copies it. */
  contactEmail: "hello@example.com",
} as const;
