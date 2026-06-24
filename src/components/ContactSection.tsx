import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { STORE } from "@/lib/store-info";

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-16 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            Visit us or get in touch
          </h2>
          <p className="mt-3 text-muted-foreground">
            Have a question about a product or need help? We&apos;re happy to assist.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-semibold text-foreground">Address</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {STORE.contact.address}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Phone className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-semibold text-foreground">Phone</h3>
            <div className="mt-2 space-y-1">
              {STORE.contact.phones.map((phone) => (
                <a
                  key={phone.tel}
                  href={`tel:${phone.tel}`}
                  className="block text-sm text-primary hover:underline"
                >
                  {phone.display}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-semibold text-foreground">Email</h3>
            <a
              href={`mailto:${STORE.contact.email}`}
              className="mt-2 block text-sm text-primary hover:underline"
            >
              {STORE.contact.email}
            </a>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Clock className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-semibold text-foreground">Store hours</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {STORE.contact.hours}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-primary/30 bg-primary/5 p-8 text-center sm:flex-row">
          <MessageCircle className="h-8 w-8 text-primary" />
          <div>
            <p className="font-medium text-foreground">Need help choosing a product?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Call us at{" "}
              {STORE.contact.phones.map((phone, i) => (
                <span key={phone.tel}>
                  {i > 0 && " or "}
                  <a href={`tel:${phone.tel}`} className="text-primary hover:underline">
                    {phone.display}
                  </a>
                </span>
              ))}{" "}
              or visit our store — we&apos;re here to help.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
