"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { InstagramIcon, FacebookIcon } from "@/components/icons/social-icons";

const HOURS = [
  { day: "Monday – Saturday", time: "10:00 AM – 7:00 PM" },
  { day: "Sunday", time: "12:00 PM – 5:00 PM" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/fancyjamesboutique", icon: InstagramIcon },
  { label: "Facebook", href: "https://www.facebook.com/fancyjamesboutique", icon: FacebookIcon },
];

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export function ContactPageClient() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(field: keyof typeof EMPTY_FORM) {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      toast.success("Message sent", {
        description: "Thank you for reaching out — our team will get back to you shortly.",
      });
      setForm(EMPTY_FORM);
      setSubmitting(false);
    }, 600);
  }

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 text-center sm:px-6 lg:px-10">
          <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
            Get In Touch
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl">Contact Us</h1>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Have a question about an order, a styling request, or just want to say hello? We would
            love to hear from you — reach out below or stop by our Boca Raton boutique in person.
          </p>
        </div>
      </section>

      {/* Form + Store Info */}
      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
          {/* Contact Form */}
          <div className="flex flex-col gap-6">
            <h2 className="font-heading text-2xl sm:text-3xl">Send Us A Message</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange("name")}
                    className="h-11 rounded-none"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange("email")}
                    className="h-11 rounded-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-phone">Phone (optional)</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="(561) 000-0000"
                    value={form.phone}
                    onChange={handleChange("phone")}
                    className="h-11 rounded-none"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <Input
                    id="contact-subject"
                    required
                    placeholder="What can we help with?"
                    value={form.subject}
                    onChange={handleChange("subject")}
                    className="h-11 rounded-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  required
                  placeholder="Tell us a bit about what you need..."
                  value={form.message}
                  onChange={handleChange("message")}
                  className="min-h-40 rounded-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="font-button mt-2 h-12 w-fit rounded-none bg-luxury-black px-10 text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
              >
                {submitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>

          {/* Store Info */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              <h2 className="font-heading text-2xl sm:text-3xl">Visit The Boutique</h2>
              <div className="flex flex-col gap-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                  <div>
                    <p className="font-medium">Fancy James Boutique</p>
                    <p className="text-muted-foreground">111 E Palmetto Park Rd, Boca Raton, FL 33432</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
                  <a href="tel:+15617178936" className="transition-luxury hover:text-gold">
                    (561) 717-8936
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-gold" />
                  <a href="mailto:hello@fancyjamesboutique.com" className="transition-luxury hover:text-gold">
                    hello@fancyjamesboutique.com
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-gold" />
                  <div className="flex flex-col gap-1">
                    {HOURS.map((h) => (
                      <span key={h.day}>
                        {h.day}: {h.time}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="relative min-h-72 w-full sm:min-h-80">
              <iframe
                title="Fancy James Boutique location"
                src="https://www.google.com/maps?q=111+E+Palmetto+Park+Rd,+Boca+Raton,+FL+33432&output=embed"
                className="size-full min-h-72 border-0 sm:min-h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                render={
                  <a
                    href="https://maps.google.com/?q=111+E+Palmetto+Park+Rd,+Boca+Raton,+FL+33432"
                    target="_blank"
                    rel="noreferrer"
                  />
                }
                className="font-button h-12 w-fit rounded-none bg-luxury-black px-8 text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90"
              >
                Get Directions
              </Button>
            </div>

            {/* Parking Info */}
            <div className="flex flex-col gap-3 border border-border bg-muted/40 p-6">
              <div className="flex items-center gap-2">
                <Car className="size-4 text-gold" />
                <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
                  Parking
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Metered street parking is available directly along Palmetto Park Rd, with
                additional free parking in the nearby public parking garages throughout downtown
                Boca Raton. We recommend allowing a few extra minutes to find a spot during
                weekend and evening hours.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex flex-col gap-3">
              <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
                Follow Along
              </span>
              <div className="flex items-center gap-4">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex size-10 items-center justify-center border border-border text-luxury-black transition-luxury hover:border-gold hover:text-gold"
                  >
                    <social.icon className="size-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
