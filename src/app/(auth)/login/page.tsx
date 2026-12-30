import type { Metadata } from "next";
import { AuthCard } from "@/modules/auth/components/auth-card";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your OmniAI omnichannel AI customer support workspace.",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-10">
      <AuthCard mode="login" />
    </main>
  );
}
