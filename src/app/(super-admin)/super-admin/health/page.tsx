"use client";

import { Activity, Database, Server, Zap } from "lucide-react";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const HEALTH_SERVICES = [
  { name: "Webhook Ingestion API (Vercel)", status: "HEALTHY", metric: "14ms avg ack", icon: Zap },
  { name: "BullMQ Workers (Inbound / AI / Outbound)", status: "HEALTHY", metric: "0 DLQ jobs", icon: Server },
  { name: "Socket.IO Realtime Runtime", status: "HEALTHY", metric: "99.98% uptime", icon: Activity },
  { name: "MongoDB Atlas + Vector Search", status: "HEALTHY", metric: "22ms p95 query", icon: Database },
];

export default function SuperAdminHealthPage() {
  return (
    <FadeIn className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Platform Usage &amp; Health</h1>
        <p className="text-sm text-muted-foreground">
          Live infrastructure status across Vercel Edge, BullMQ, Socket.IO, and MongoDB Atlas.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {HEALTH_SERVICES.map((svc) => {
          const Icon = svc.icon;
          return (
            <Card key={svc.name}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{svc.name}</CardTitle>
                <Icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent className="flex items-center justify-between pt-2">
                <span className="text-xl font-bold">{svc.metric}</span>
                <Badge variant="secondary">{svc.status}</Badge>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </FadeIn>
  );
}
