import type { Metadata } from "next";
import { AuthCard } from "@/modules/auth/components/auth-card";

export const metadata: Metadata = {
  title: "Create Workspace",
  description: "Register your business on OmniAI to automate WhatsApp, Messenger & Instagram support.",
};

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-10">
      <AuthCard mode="register" />
    </main>
  );
}
