import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Dermas Apparel (Pvt) Ltd — garment exporter based in Bandarawela, Sri Lanka. Request a quote or visit our factory.",
};

export default function ContactPage() {
  return <ContactClient />;
}
