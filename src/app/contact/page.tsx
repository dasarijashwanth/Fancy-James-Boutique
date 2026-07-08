import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/contact-page-client";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Fancy James Boutique in Boca Raton, FL. Visit us in-store, call, or send a message — we're here to help with styling, orders, and more.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
