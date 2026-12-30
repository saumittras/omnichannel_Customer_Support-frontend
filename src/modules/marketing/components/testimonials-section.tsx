import { Star } from "lucide-react";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const TESTIMONIALS = [
  {
    quote:
      "Our Instagram and WhatsApp DM volume tripled during Eid. OmniAI handled 80% of price & stock questions in Bengali automatically.",
    author: "Tariq Mahmud",
    role: "Head of CX, DhakaKart",
    impact: "80% Auto-Resolved",
  },
  {
    quote:
      "The Vision Match feature is a game changer. Customers send product screenshots and get the exact SKU price and stock in under 2 seconds.",
    author: "Nadia Rahman",
    role: "Founder, StyleLoft",
    impact: "3x Faster Replies",
  },
  {
    quote:
      "Human Takeover with the server-side lock gives our support team total confidence. AI never talks over an agent.",
    author: "Farhan Ahmed",
    role: "Operations Lead, TechHaat",
    impact: "Zero Collision",
  },
];

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6 md:py-20">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Loved by Support &amp; Commerce Teams
        </h2>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Real results from teams automating WhatsApp, Messenger, and Instagram support.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((item, idx) => (
          <FadeIn key={item.author} delay={idx * 0.06}>
            <Card className="glass-card flex h-full flex-col justify-between">
              <CardContent className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Badge variant="secondary">{item.impact}</Badge>
                </div>
                <p className="text-sm leading-relaxed text-foreground/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="border-t pt-3">
                  <p className="text-sm font-semibold">{item.author}</p>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
