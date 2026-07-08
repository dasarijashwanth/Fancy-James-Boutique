import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "Fancy James Boutique is committed to making our website accessible to all customers, including those with disabilities.",
};

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <span className="font-button text-[11px] uppercase tracking-luxury text-gold">Legal</span>
      <h1 className="font-heading mt-3 text-4xl">Accessibility Statement</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: January 1, 2026</p>

      <div className="mt-10 flex flex-col gap-8 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="font-heading mb-3 text-xl text-foreground">Our Commitment</h2>
          <p>
            Fancy James Boutique is committed to ensuring digital accessibility for people of all
            abilities. We are continually improving the user experience for everyone and applying
            the relevant accessibility standards, including the Web Content Accessibility
            Guidelines (WCAG) 2.1, Level AA.
          </p>
        </section>
        <section>
          <h2 className="font-heading mb-3 text-xl text-foreground">Accessibility Features</h2>
          <p>
            Our website is designed with keyboard navigation, screen reader compatibility,
            descriptive alt text for images, sufficient color contrast, and clear focus
            indicators to support customers using assistive technology.
          </p>
        </section>
        <section>
          <h2 className="font-heading mb-3 text-xl text-foreground">Feedback</h2>
          <p>
            We welcome your feedback on the accessibility of our website. If you encounter any
            barriers or have suggestions for improvement, please contact us at{" "}
            <a href="mailto:hello@fancyjamesboutique.com" className="underline hover:text-gold">
              hello@fancyjamesboutique.com
            </a>{" "}
            or (561) 717-8936, and we will do our best to address your concerns promptly.
          </p>
        </section>
        <section>
          <h2 className="font-heading mb-3 text-xl text-foreground">In-Store Accessibility</h2>
          <p>
            Our Boca Raton boutique at 111 E Palmetto Park Rd is designed to accommodate all
            guests. Please contact us in advance if you require any special accommodations for
            your visit.
          </p>
        </section>
      </div>
    </div>
  );
}
