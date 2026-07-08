import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons/social-icons";
import { NewsletterSignup } from "@/components/marketing/newsletter-signup";
import { categories } from "@/data/categories";

export function SiteFooter() {
  return (
    <footer className="bg-luxury-black text-ivory">
      <div className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-6">
          <div className="col-span-2 lg:col-span-2">
            <span className="font-heading text-2xl tracking-luxury">FANCY JAMES</span>
            <p className="mt-4 max-w-xs text-sm text-ivory/70">
              Luxury fashion. Modern glamour. Curated collections for the confident, stylish woman.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm text-ivory/70">
              <span className="flex items-center gap-2">
                <MapPin className="size-3.5 shrink-0" /> 111 E Palmetto Park Rd, Boca Raton, FL 33432
              </span>
              <a href="tel:+15617178936" className="flex items-center gap-2 hover:text-gold">
                <Phone className="size-3.5 shrink-0" /> (561) 717-8936
              </a>
              <a href="mailto:hello@fancyjamesboutique.com" className="flex items-center gap-2 hover:text-gold">
                <Mail className="size-3.5 shrink-0" /> hello@fancyjamesboutique.com
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" aria-label="Instagram" className="hover:text-gold">
                <InstagramIcon className="size-5" />
              </a>
              <a href="#" aria-label="Facebook" className="hover:text-gold">
                <FacebookIcon className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-button mb-4 text-[11px] uppercase tracking-luxury text-ivory/50">
              Shop
            </p>
            <ul className="flex flex-col gap-2.5 text-sm text-ivory/80">
              {categories.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link href={`/shop?category=${c.slug}`} className="hover:text-gold">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-button mb-4 text-[11px] uppercase tracking-luxury text-ivory/50">
              Quick Links
            </p>
            <ul className="flex flex-col gap-2.5 text-sm text-ivory/80">
              <li><Link href="/about" className="hover:text-gold">About Us</Link></li>
              <li><Link href="/lookbook" className="hover:text-gold">Lookbook</Link></li>
              <li><Link href="/reviews" className="hover:text-gold">Reviews</Link></li>
              <li><Link href="/contact" className="hover:text-gold">Contact</Link></li>
              <li><Link href="/collections/gift-cards" className="hover:text-gold">Gift Cards</Link></li>
              <li><Link href="/account" className="hover:text-gold">My Account</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-button mb-4 text-[11px] uppercase tracking-luxury text-ivory/50">
              Customer Service
            </p>
            <ul className="flex flex-col gap-2.5 text-sm text-ivory/80">
              <li><Link href="/faq" className="hover:text-gold">FAQ</Link></li>
              <li><Link href="/faq#shipping" className="hover:text-gold">Shipping Policy</Link></li>
              <li><Link href="/faq#returns" className="hover:text-gold">Returns &amp; Exchanges</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-gold">Terms &amp; Conditions</Link></li>
              <li><Link href="/accessibility" className="hover:text-gold">Accessibility Statement</Link></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <p className="font-button mb-4 text-[11px] uppercase tracking-luxury text-ivory/50">
              Stay In Touch
            </p>
            <p className="mb-4 text-sm text-ivory/70">
              Sign up for 10% off your first order and early access to new arrivals.
            </p>
            <NewsletterSignup variant="dark" />
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Fancy James Boutique. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold">Terms &amp; Conditions</Link>
            <Link href="/accessibility" className="hover:text-gold">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
