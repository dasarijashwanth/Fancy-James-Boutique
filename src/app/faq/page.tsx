import type { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqCategories } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about shipping, returns, sizing, store pickup, gift cards, payments, and care instructions at Fancy James Boutique.",
};

const categorySlugs: Record<string, string> = {
  Shipping: "shipping",
  "Returns & Exchanges": "returns",
  Sizing: "sizing",
  "Store Pickup": "store-pickup",
  "Gift Cards": "gift-cards",
  Payments: "payments",
  "Care Instructions": "care-instructions",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="mb-10 text-center">
        <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
          Support
        </span>
        <h1 className="mt-2 font-heading text-4xl sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Answers to common questions about shopping with Fancy James
          Boutique. Can&apos;t find what you&apos;re looking for? Our
          concierge team is happy to help.
        </p>
      </div>

      <nav
        aria-label="FAQ categories"
        className="mb-12 flex flex-wrap justify-center gap-2"
      >
        {faqCategories.map((cat) => {
          const slug = categorySlugs[cat.category];
          return (
            <a
              key={slug}
              href={`#${slug}`}
              className="font-button rounded-full border border-border px-4 py-1.5 text-[11px] uppercase tracking-luxury text-foreground transition-luxury hover:border-gold hover:text-gold"
            >
              {cat.category}
            </a>
          );
        })}
      </nav>

      <div className="flex flex-col gap-14">
        {faqCategories.map((cat) => {
          const slug = categorySlugs[cat.category];
          return (
            <section key={slug}>
              <h2
                id={slug}
                className="scroll-mt-24 font-heading text-2xl sm:text-3xl"
              >
                {cat.category}
              </h2>
              <Accordion
                defaultValue={[]}
                className="mt-4 border-t border-border"
              >
                {cat.items.map((item, index) => {
                  const value = `${slug}-${index}`;
                  return (
                    <AccordionItem key={value} value={value}>
                      <AccordionTrigger className="font-heading text-sm">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </section>
          );
        })}
      </div>
    </div>
  );
}
