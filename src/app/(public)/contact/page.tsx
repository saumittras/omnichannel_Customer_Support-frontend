import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare } from "lucide-react";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/modules/marketing/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the OmniAI team for enterprise onboarding, custom integrations, or support.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 md:py-20">
      <FadeIn className="mx-auto max-w-2xl space-y-3 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Contact Us</h1>
        <p className="text-base text-muted-foreground sm:text-lg">
          Have questions about OmniAI? Reach out and our team will respond promptly.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <FadeIn className="space-y-4 md:col-span-5">
          <Card>
            <CardContent className="flex items-start gap-3 p-5">
              <Mail className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <h2 className="font-semibold">Email Support</h2>
                <p className="text-sm text-muted-foreground">support@omniai.app</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-start gap-3 p-5">
              <MessageSquare className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <h2 className="font-semibold">Omnichannel Onboarding</h2>
                <p className="text-sm text-muted-foreground">
                  WhatsApp Business API, Facebook Pages &amp; Instagram DM setup assistance.
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-start gap-3 p-5">
              <MapPin className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <h2 className="font-semibold">Regions</h2>
                <p className="text-sm text-muted-foreground">Dhaka, Bangladesh &amp; Global Cloud</p>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.08} className="md:col-span-7">
          <ContactForm />
        </FadeIn>
      </div>
    </main>
  );
}
