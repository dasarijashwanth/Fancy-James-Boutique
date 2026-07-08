"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function NewsletterSignup({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    setSubmitted(true);
    toast.success("Welcome to Fancy James", {
      description: "Enjoy 10% off your first order — check your inbox.",
    });
  }

  if (submitted) {
    return (
      <p className={cn("text-sm", variant === "dark" ? "text-ivory" : "text-foreground", className)}>
        Thank you for joining our list. Watch your inbox for your welcome offer.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("flex w-full max-w-md gap-2", className)}>
      <Input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className={cn(
          "h-11 rounded-none border-0 border-b bg-transparent px-0 focus-visible:ring-0",
          variant === "dark"
            ? "border-ivory/30 text-ivory placeholder:text-ivory/50"
            : "border-luxury-black/30 text-foreground placeholder:text-muted-foreground"
        )}
      />
      <Button
        type="submit"
        className={cn(
          "font-button h-11 shrink-0 rounded-none px-6 text-xs uppercase tracking-luxury",
          variant === "dark"
            ? "bg-ivory text-luxury-black hover:bg-ivory/90"
            : "bg-luxury-black text-ivory hover:bg-luxury-black/90"
        )}
      >
        Subscribe
      </Button>
    </form>
  );
}
