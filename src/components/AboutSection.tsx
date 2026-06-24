import { Heart, Award, Users } from "lucide-react";
import { STORE } from "@/lib/store-info";

const highlights = [
  {
    icon: Heart,
    title: "Community first",
    text: "We treat every customer like family and prioritise your health and wellbeing.",
  },
  {
    icon: Award,
    title: "Genuine products",
    text: "Only licensed, sealed medicines and authentic brands from trusted suppliers.",
  },
  {
    icon: Users,
    title: "Expert guidance",
    text: "Our knowledgeable staff is always ready to help you find the right products.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-border bg-muted/30 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            About us
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            Caring for your family&apos;s health
          </h2>
          <p className="mt-3 text-muted-foreground">
            {STORE.shortDescription}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 space-y-4 rounded-xl border border-border bg-card p-6 sm:p-8">
          {STORE.about.map((paragraph, i) => (
            <p key={i} className="text-sm leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
