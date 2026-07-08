import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Review the terms and conditions governing your use of the Fancy James Boutique website and purchases.",
};

const SECTIONS = [
  {
    heading: "Acceptance of Terms",
    body: "By accessing or using the Fancy James Boutique website, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our website or services.",
  },
  {
    heading: "Products & Pricing",
    body: "All product descriptions, images, and prices are subject to change without notice. We reserve the right to limit quantities, refuse service, and correct pricing errors at our discretion, including on orders already placed.",
  },
  {
    heading: "Orders & Payment",
    body: "By placing an order, you represent that you are authorized to use the payment method provided. Orders are subject to acceptance and availability. We reserve the right to cancel or refuse any order for any reason, including suspected fraud.",
  },
  {
    heading: "Shipping & Delivery",
    body: "Estimated delivery times are provided for convenience and are not guaranteed. Fancy James Boutique is not responsible for delays caused by shipping carriers or circumstances beyond our control.",
  },
  {
    heading: "Returns & Exchanges",
    body: "Returns and exchanges are accepted in accordance with our published Returns Policy, available on our FAQ page. Final sale items, as noted at checkout, are not eligible for return.",
  },
  {
    heading: "Intellectual Property",
    body: "All content on this website, including images, text, logos, and design, is the property of Fancy James Boutique and may not be reproduced or used without written permission.",
  },
  {
    heading: "Limitation of Liability",
    body: "Fancy James Boutique shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website or products purchased through it.",
  },
  {
    heading: "Governing Law",
    body: "These Terms & Conditions are governed by the laws of the State of Florida, without regard to its conflict of law principles.",
  },
  {
    heading: "Contact Us",
    body: "Questions about these Terms & Conditions can be directed to hello@fancyjamesboutique.com or (561) 717-8936.",
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <span className="font-button text-[11px] uppercase tracking-luxury text-gold">Legal</span>
      <h1 className="font-heading mt-3 text-4xl">Terms &amp; Conditions</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: January 1, 2026</p>

      <div className="mt-10 flex flex-col gap-8">
        {SECTIONS.map((s) => (
          <section key={s.heading}>
            <h2 className="font-heading mb-3 text-xl">{s.heading}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
