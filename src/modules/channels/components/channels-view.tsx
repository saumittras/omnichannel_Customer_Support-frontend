"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageSquareShare, RefreshCw, ShieldCheck, Trash2 } from "lucide-react";
import { MOCK_CHANNELS, type MockChannelItem } from "@/core/data/mock-data";
import { notifyConfirm, notifySuccess, notifyWarning } from "@/core/utils/toast";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { connectChannelSchema, type ConnectChannelValues } from "../schemas";

export function ChannelsView() {
  const [channels, setChannels] = useState<MockChannelItem[]>(MOCK_CHANNELS);
  const [open, setOpen] = useState(false);

  const form = useForm<ConnectChannelValues>({
    resolver: zodResolver(connectChannelSchema),
    defaultValues: { platform: "WHATSAPP", accountName: "", identifier: "", accessToken: "" },
  });

  const onSubmit = (values: ConnectChannelValues) => {
    const created: MockChannelItem = {
      id: `ch-${channels.length + 1}`,
      platform: values.platform,
      accountName: values.accountName,
      identifier: values.identifier,
      status: "CONNECTED",
      messagesToday: 0,
    };
    setChannels((prev) => [created, ...prev]);
    notifySuccess("Channel Connected", `${values.accountName} token encrypted & webhook verified.`);
    form.reset();
    setOpen(false);
  };

  const handleDisconnect = (ch: MockChannelItem) => {
    notifyConfirm(`Disconnect ${ch.accountName}?`, {
      description: "Inbound webhooks for this channel will stop immediately.",
      confirmLabel: "Disconnect",
      onConfirm: () => {
        setChannels((prev) => prev.filter((item) => item.id !== ch.id));
        notifyWarning("Channel Disconnected", `${ch.accountName} removed.`);
      },
    });
  };

  return (
    <FadeIn className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Meta Channels</h1>
          <p className="text-sm text-muted-foreground">
            Connected WhatsApp Business, Facebook Pages, and Instagram DM accounts with AES-encrypted tokens.
          </p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <MessageSquareShare className="mr-2 h-4 w-4" />
          Connect Channel
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {channels.map((ch) => (
          <Card key={ch.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="outline">{ch.platform}</Badge>
                <Badge variant={ch.status === "CONNECTED" ? "secondary" : "destructive"}>
                  {ch.status}
                </Badge>
              </div>
              <CardTitle className="pt-2 text-lg">{ch.accountName}</CardTitle>
              <CardDescription>{ch.identifier}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                <span>AES-256 Token Encrypted &bull; {ch.messagesToday} msgs today</span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setChannels((prev) =>
                      prev.map((item) => (item.id === ch.id ? { ...item, status: "CONNECTED" } : item))
                    );
                    notifySuccess("Token Verified", `${ch.accountName} webhook & token healthy.`);
                  }}
                >
                  <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                  Verify
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-destructive hover:text-destructive"
                  onClick={() => handleDisconnect(ch)}
                  aria-label={`Disconnect ${ch.accountName}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Connect Meta Channel</DialogTitle>
            <DialogDescription>
              Tokens are encrypted at rest with AES before storage.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="ch-platform">Platform</Label>
              <select
                id="ch-platform"
                {...form.register("platform")}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="WHATSAPP">WhatsApp Business</option>
                <option value="MESSENGER">Facebook Messenger</option>
                <option value="INSTAGRAM">Instagram DM</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ch-name">Account / Page Name</Label>
              <Input id="ch-name" placeholder="DhakaKart Official" {...form.register("accountName")} />
              {form.formState.errors.accountName && (
                <p className="text-xs text-destructive">{form.formState.errors.accountName.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ch-id">Platform ID / Phone</Label>
              <Input id="ch-id" placeholder="+880 1700-000111 or Page ID" {...form.register("identifier")} />
              {form.formState.errors.identifier && (
                <p className="text-xs text-destructive">{form.formState.errors.identifier.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ch-token">System User Access Token</Label>
              <Input id="ch-token" type="password" placeholder="EAAG..." {...form.register("accessToken")} />
              {form.formState.errors.accessToken && (
                <p className="text-xs text-destructive">{form.formState.errors.accessToken.message}</p>
              )}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save &amp; Verify</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </FadeIn>
  );
}
