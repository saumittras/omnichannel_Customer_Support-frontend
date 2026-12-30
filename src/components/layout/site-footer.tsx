import Link from "next/link";
import { Sparkles } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t bg-card/50">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-bold">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>OmniAI</span>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Multi-Tenant AI Omnichannel Customer Support for WhatsApp, Facebook Messenger, and Instagram DM.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Platform</h3>
          <ul className="space-y-1.5 text-sm">
            <li><Link href="/" className="text-muted-foreground hover:text-foreground">Home</Link></li>
            <li><Link href="/pricing" className="text-muted-foreground hover:text-foreground">Pricing</Link></li>
            <li><Link href="/inbox" className="text-muted-foreground hover:text-foreground">Unified Inbox</Link></li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company</h3>
          <ul className="space-y-1.5 text-sm">
            <li><Link href="/about" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
            <li><Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Account</h3>
          <ul className="space-y-1.5 text-sm">
            <li><Link href="/login" className="text-muted-foreground hover:text-foreground">Sign In</Link></li>
            <li><Link href="/register" className="text-muted-foreground hover:text-foreground">Create Workspace</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        &copy; 2026 OmniAI. All rights reserved.
      </div>
    </footer>
  );
}
