import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Dermas Apparel (Pvt) Ltd — our story, leadership, values and the passionate team behind Sri Lanka's growing garment export company.",
};

export default function AboutPage() {
  return <AboutClient />;
}
