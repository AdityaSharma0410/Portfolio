import { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Aditya Sharma — Java Backend Developer. Email adisharma0410@gmail.com, LinkedIn adityasharma0410, or GitHub AdityaSharma0410.",
  path: "/contact",
  keywords: ["contact Aditya Sharma", "hire Aditya Sharma", "Java developer contact"],
});

export default function ContactPage() {
  return <ContactPageClient />;
}
