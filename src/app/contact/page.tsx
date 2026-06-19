import { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Aditya Sharma — Java Backend Developer. Email, phone, or use the contact form.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
