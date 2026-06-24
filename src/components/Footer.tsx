import Link from "next/link";
import { Pill, MapPin, Phone, Mail, Clock } from "lucide-react";
import { STORE } from "@/lib/store-info";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Pill className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold">{STORE.name}</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {STORE.shortDescription}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Quick links</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/#products" className="transition hover:text-primary">
                  Shop products
                </Link>
              </li>
              <li>
                <Link href="/#about" className="transition hover:text-primary">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="transition hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Categories</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Medicine</li>
              <li>Personal Care</li>
              <li>Baby Care</li>
              <li>Household</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Contact us</h3>
            <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{STORE.contact.address}</span>
              </li>
              <li className="flex gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="space-y-1">
                  {STORE.contact.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="block hover:text-primary"
                    >
                      {phone.display}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a
                  href={`mailto:${STORE.contact.email}`}
                  className="hover:text-primary"
                >
                  {STORE.contact.email}
                </a>
              </li>
              <li className="flex gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span>{STORE.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {year} {STORE.name}. All rights reserved.</p>
          <p>Genuine products · Trusted service · Local delivery</p>
        </div>
      </div>
    </footer>
  );
}
