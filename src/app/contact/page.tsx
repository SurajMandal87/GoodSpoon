import type { Metadata } from "next";
import ContactPageContent from "./ContactPageContent";

export const metadata: Metadata = {
  title: "Contact | Good Spoon - Reserve a Table in Ranchi",
  description:
    "Get in touch with Good Spoon restaurant. Reserve a table, find directions, or contact us via phone and WhatsApp. Located opposite Nucleus Mall, Lalpur, Ranchi.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
