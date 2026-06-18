import type { Metadata } from "next";
import ManufacturingClient from "./ManufacturingClient";

export const metadata: Metadata = {
  title: "Manufacturing",
  description:
    "Explore Dermas Apparel's modern manufacturing facility in Bandarawela — JUKI machinery, skilled workforce, full production capabilities and quality processes.",
};

export default function ManufacturingPage() {
  return <ManufacturingClient />;
}
