import type { Metadata } from "next";
import AboutView from "@/components/AboutView";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: `About · ${SITE.name}` };

export default function About() {
  return <AboutView />;
}
