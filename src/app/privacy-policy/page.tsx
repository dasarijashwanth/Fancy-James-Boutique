import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the Fancy James Boutique privacy policy to learn how we collect, use, and protect your personal information.",
};

const SECTIONS = [
  {
    heading: "Information We Collect",
    body: "When you shop with Fancy James Boutique online or in-store, we may collect information such as your name, email address, phone number, shipping and billing address, and payment details. We also collect information automatically through cookies and similar technologies, including browsing behavior, device information, and IP address.",
  },
  {
    heading: "How We Use Your Information",
    body: "We use your information to process orders, provide customer support, personalize your shopping experience, send order and shipping confirmations, and — with your consent — send marketing communications about new arrivals, promotions, and events. We may also use aggregated, anonymized data to improve our website and services.",
  },
  {
    heading: "Sharing Your Information",
    body: "We do not sell your personal information. We may share information with trusted third-party service providers who help us operate our business, including payment processors, shipping carriers, and marketing platforms, solely for the purpose of providing services on our behalf.",
  },
  {
    heading: "Cookies & Tracking",
    body: "Our website uses cookies and similar technologies to remember your preferences, keep items in your cart and wishlist, and analyze site traffic. You can control cookie preferences through your browser settings.",
  },
  {
    heading: "Data Security",
    body: "We implement industry-standard security measures, including encrypted payment processing, to protect your personal information. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.",
  },
  {
    heading: "Your Rights",
    body: "You may request access to, correction of, or deletion of your personal information at any time by contacting us at hello@fancyjamesboutique.com. You may also unsubscribe from marketing emails at any time using the link provided in those communications.",
  },
  {
    heading: "Contact Us",
    body: "If you have questions about this Privacy Policy, please contact us at hello@fancyjamesboutique.com or (561) 717-8936, or visit us at 111 E Palmetto Park Rd, Boca Raton, FL 33432.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <span className="font-button text-[11px] uppercase tracking-luxury text-gold">Legal</span>
      <h1 className="font-heading mt-3 text-4xl">Privacy Policy</h1>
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
