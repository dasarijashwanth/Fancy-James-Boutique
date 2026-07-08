import type { FaqCategory } from "@/lib/types";

export const faqCategories: FaqCategory[] = [
  {
    category: "Shipping",
    items: [
      {
        question: "What are your shipping options?",
        answer:
          "We offer standard shipping (5-7 business days), express shipping (2-3 business days), and complimentary in-store pickup at our Boca Raton boutique. Orders over $250 ship free within the continental US.",
      },
      {
        question: "Do you ship internationally?",
        answer:
          "Currently we ship within the United States and Canada. Please contact our concierge team for special international shipping requests.",
      },
      {
        question: "How can I track my order?",
        answer:
          "You'll receive an email and SMS notification with tracking information as soon as your order ships. You can also view order status anytime from your account's Order History.",
      },
    ],
  },
  {
    category: "Returns & Exchanges",
    items: [
      {
        question: "What is your return policy?",
        answer:
          "We accept returns within 14 days of delivery for unworn items with tags attached. Evening wear and final sale items are not eligible for return. Refunds are issued to the original payment method.",
      },
      {
        question: "How do I exchange an item?",
        answer:
          "Start an exchange from your account's Order History, or visit us in-store for a same-day size or color exchange, subject to availability.",
      },
      {
        question: "Can I return an online order in-store?",
        answer: "Yes, online orders can be returned or exchanged at our Boca Raton boutique with proof of purchase.",
      },
    ],
  },
  {
    category: "Sizing",
    items: [
      {
        question: "How do I find my size?",
        answer:
          "Each product page includes a detailed size guide with measurements. Our styling concierge is also available via chat or phone at (561) 717-8936 for personalized fit advice.",
      },
      {
        question: "Do you offer petite or plus sizing?",
        answer:
          "Select styles are available in extended sizing. Filter by size on the Shop page or contact us to check availability for a specific piece.",
      },
    ],
  },
  {
    category: "Store Pickup",
    items: [
      {
        question: "How does in-store pickup work?",
        answer:
          "Select 'In-Store Pickup' at checkout. We'll notify you by email and SMS as soon as your order is ready, typically within a few hours during business hours.",
      },
      {
        question: "Where do I pick up my order?",
        answer: "Fancy James Boutique, 111 E Palmetto Park Rd, Boca Raton, FL 33432. Please bring a photo ID and your order confirmation.",
      },
    ],
  },
  {
    category: "Gift Cards",
    items: [
      {
        question: "Do gift cards expire?",
        answer: "No, Fancy James Boutique gift cards never expire and can be used both online and in-store.",
      },
      {
        question: "Can I use multiple gift cards on one order?",
        answer: "Yes, gift cards can be combined with each other and with most coupon codes at checkout.",
      },
    ],
  },
  {
    category: "Payments",
    items: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards, Apple Pay, Google Pay, PayPal, and Fancy James gift cards. In-store, we also accept cash and contactless payment.",
      },
      {
        question: "Is my payment information secure?",
        answer:
          "Yes. All transactions are processed through encrypted, PCI-compliant payment gateways. We never store your full card details on our servers.",
      },
    ],
  },
  {
    category: "Care Instructions",
    items: [
      {
        question: "How should I care for delicate fabrics like silk and satin?",
        answer:
          "Most of our silk, satin, and beaded pieces require dry cleaning only. Always check the care label on each garment, listed in detail on its product page.",
      },
      {
        question: "How do I store my evening wear?",
        answer:
          "Store gowns and delicate dresses on padded hangers in a garment bag, away from direct sunlight, to preserve fabric and embellishments.",
      },
    ],
  },
];
