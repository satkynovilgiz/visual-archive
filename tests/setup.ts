import { afterEach } from "vitest";

// Component tests opt into jsdom per file; clean up rendered trees between tests.
afterEach(async () => {
  if (typeof document === "undefined") return;
  const { cleanup } = await import("@testing-library/react");
  cleanup();
});
