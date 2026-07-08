import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Product } from "@/lib/types";

export function ProductInfoAccordion({ product }: { product: Product }) {
  return (
    <Accordion defaultValue={["description"]} className="border-t border-border">
      <AccordionItem value="description">
        <AccordionTrigger className="font-heading text-sm uppercase tracking-wide">
          Description
        </AccordionTrigger>
        <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="fabric">
        <AccordionTrigger className="font-heading text-sm uppercase tracking-wide">
          Fabric &amp; Care
        </AccordionTrigger>
        <AccordionContent>
          <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
            {product.fabricDetails.map((d) => (
              <li key={d}>{d}</li>
            ))}
            {product.careInstructions.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="shipping">
        <AccordionTrigger className="font-heading text-sm uppercase tracking-wide">
          Shipping &amp; Returns
        </AccordionTrigger>
        <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
          Complimentary shipping on orders over $250. Standard delivery in 5-7 business days, or
          select in-store pickup at our Boca Raton boutique. Returns accepted within 14 days of
          delivery for unworn items with tags attached.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
