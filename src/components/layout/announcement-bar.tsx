"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "Complimentary Shipping on Orders Over $250",
  "In-Store Pickup Available — 111 E Palmetto Park Rd, Boca Raton",
  "New Arrivals Weekly — Shop the Latest Collection",
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % MESSAGES.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative flex h-9 items-center justify-center overflow-hidden bg-luxury-black px-4 text-center">
      {MESSAGES.map((message, i) => (
        <p
          key={message}
          className="font-button absolute text-[11px] uppercase tracking-luxury text-ivory transition-all duration-500"
          style={{
            opacity: i === index ? 1 : 0,
            transform: i === index ? "translateY(0)" : "translateY(6px)",
          }}
        >
          {message}
        </p>
      ))}
    </div>
  );
}
