import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Dermas Apparel offers cut & sew manufacturing, bulk order production, export garments, quality control, custom uniforms and sample development.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
