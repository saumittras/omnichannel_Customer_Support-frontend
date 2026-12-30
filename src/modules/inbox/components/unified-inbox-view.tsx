"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Bot, CheckCheck, Lock, Send, StickyNote, UserCheck } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/core/store";
import {
  selectConversation,
  setChannelFilter,
  setIsComposing,
  setModeFilter,
  setSearchQuery,
  type ChannelFilter,
  type ModeFilter,
} from "@/core/store/slices/inboxSlice";
import { useSocket } from "@/core/providers/socket-provider";
import { notifyConfirm, notifySuccess, notifyWarning } from "@/core/utils/toast";
import { InboxSkeleton } from "@/components/feedback/loading-skeletons";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  useHandbackMutation,
  useMessagesInfinite,
  useSendReplyMutation,
  useTakeoverMutation,
  useThreadsInfinite,
} from "../hooks";

export function UnifiedInboxView() {
  const dispatch = useAppDispatch();
  const { selectedConversationId, channelFilter, modeFilter, searchQuery } = useAppSelector(
    (s) => s.inbox
  );
  const { joinConversation, leaveConversation, emitTyping } = useSocket();

  const [composerTab, setComposerTab] = useState<"REPLY" | "NOTE">("REPLY");
  const [draft, setDraft] = useState("");
  const [mobileShowChat, setMobileShowChat] = useState(false);

  const threadsQuery = useThreadsInfinite({
    channel: channelFilter,
    mode: modeFilter,
    search: searchQuery,
  });

  const threads = threadsQuery.data?.pages.flatMap((p) => p.items) ?? [];
  const activeId = selectedConversationId ?? threads[0]?.id ?? null;
  const active = threads.find((t) => t.id === activeId) ?? threads[0];

  const messagesQuery = useMessagesInfinite(active?.id ?? null);
  const messages = messagesQuery.data?.pages.flatMap((p) => p.items) ?? active?.messages ?? [];

  const takeoverMut = useTakeoverMutation();
  const handbackMut = useHandbackMutation();
  const sendReplyMut = useSendReplyMutation();

  useEffect(() => {
    if (!active?.id) return;
    joinConversation(active.id);
    return () => leaveConversation(active.id);
  }, [active?.id, joinConversation, leaveConversation]);

  if (threadsQuery.isLoading) {
    return <InboxSkeleton />;
  }

  const handleTakeover = () => {
    if (!active) return;
    takeoverMut.mutate(active.id, {
      onSuccess: () => {
        notifyWarning("Human Takeover Active", `AI is paused for ${active.customerName}.`);
      },
    });
  };

  const handleHandback = () => {
    if (!active) return;
    notifyConfirm("Hand back conversation to AI?", {
      description: `OmniAI will resume automated replies for ${active.customerName}.`,
      confirmLabel: "Resume AI",
      onConfirm: () => {
        handbackMut.mutate(active.id, {
          onSuccess: () => {
            notifySuccess("AI Mode Resumed", "Automated responses are active again.");
          },
        });
      },
    });
  };

  const handleDraftChange = (value: string) => {
    setDraft(value);
    const composing = value.trim().length > 0;
    dispatch(setIsComposing(composing));
    if (active) emitTyping(active.id, composing);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!active || !draft.trim()) return;
    const isInternalNote = composerTab === "NOTE";
    sendReplyMut.mutate(
      { conversationId: active.id, text: draft.trim(), isInternalNote },
      {
        onSuccess: () => {
          notifySuccess(isInternalNote ? "Internal note added" : "Reply sent via Meta API");
          setDraft("");
          dispatch(setIsComposing(false));
          emitTyping(active.id, false);
        },
      }
    );
  };

  return (
    <FadeIn className="grid h-[calc(100vh-9rem)] grid-cols-1 gap-4 md:grid-cols-12">
      {/* Left Thread List */}
      <Card
        className={`flex flex-col overflow-hidden md:col-span-4 lg:col-span-3 ${
          mobileShowChat ? "hidden md:flex" : "flex"
        }`}
      >
        <div className="space-y-2 border-b p-3">
          <Input
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            placeholder="Search threads..."
            aria-label="Search conversations"
          />
          <div className="flex flex-wrap gap-1">
            {(["ALL", "WHATSAPP", "MESSENGER", "INSTAGRAM"] as ChannelFilter[]).map((ch) => (
              <Button
                key={ch}
                type="button"
                size="sm"
                variant={channelFilter === ch ? "default" : "ghost"}
                className="h-7 px-2 text-[11px]"
                onClick={() => dispatch(setChannelFilter(ch))}
              >
                {ch === "ALL" ? "All" : ch}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1">
            {(["ALL", "AI", "HUMAN", "ESCALATED"] as ModeFilter[]).map((m) => (
              <Button
                key={m}
                type="button"
                size="sm"
                variant={modeFilter === m ? "secondary" : "ghost"}
                className="h-6 px-2 text-[10px]"
                onClick={() => dispatch(setModeFilter(m))}
              >
                {m}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex-1 divide-y overflow-y-auto">
          {threads.map((conv) => (
            <button
              key={conv.id}
              type="button"
              onClick={() => {
                dispatch(selectConversation(conv.id));
                setMobileShowChat(true);
              }}
              className={`flex w-full flex-col gap-1 p-3 text-left transition-colors hover:bg-muted/50 ${
                conv.id === active?.id ? "bg-muted/70" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-sm font-semibold">{conv.customerName}</span>
                <span className="text-[11px] text-muted-foreground">{conv.updatedAt}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Badge variant="outline" className="text-[10px]">
                  {conv.channel}
                </Badge>
                <Badge
                  variant={
                    conv.mode === "AI"
                      ? "secondary"
                      : conv.mode === "HUMAN"
                        ? "default"
                        : "destructive"
                  }
                  className="text-[10px]"
                >
                  {conv.mode}
                </Badge>
              </div>
              <p className="truncate text-xs text-muted-foreground">{conv.lastMessage}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Center Chat Stream */}
      <Card
        className={`flex flex-col overflow-hidden md:col-span-8 lg:col-span-6 ${
          mobileShowChat ? "flex" : "hidden md:flex"
        }`}
      >
        {active ? (
          <>
            <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  onClick={() => setMobileShowChat(false)}
                  aria-label="Back to threads"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <p className="text-sm font-semibold">{active.customerName}</p>
                  <p className="text-xs text-muted-foreground">
                    {active.handle} &bull; {active.channel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {active.mode !== "HUMAN" ? (
                  <Button
                    size="sm"
                    variant="default"
                    className="gap-1.5"
                    disabled={takeoverMut.isPending}
                    onClick={handleTakeover}
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Take Ownership
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-1.5"
                    disabled={handbackMut.isPending}
                    onClick={handleHandback}
                  >
                    <Bot className="h-3.5 w-3.5" />
                    Handback to AI
                  </Button>
                )}
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className={`flex flex-col ${
                      msg.sender === "CUSTOMER"
                        ? "items-start"
                        : msg.sender === "NOTE"
                          ? "items-center"
                          : "items-end"
                    }`}
                  >
                    {msg.sender === "NOTE" ? (
                      <div className="flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs text-amber-700 dark:text-amber-300">
                        <StickyNote className="h-3 w-3" />
                        <span>{msg.text}</span>
                      </div>
                    ) : (
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                          msg.sender === "CUSTOMER"
                            ? "rounded-tl-sm border bg-muted/60"
                            : "rounded-tr-sm bg-primary text-primary-foreground"
                        }`}
                      >
                        {msg.confidence && (
                          <p className="mb-1 text-[10px] font-medium opacity-80">{msg.confidence}</p>
                        )}
                        <p>{msg.text}</p>
                        <div className="mt-1 flex items-center justify-end gap-1 text-[10px] opacity-70">
                          <span>{msg.timestamp}</span>
                          {msg.deliveryStatus && <CheckCheck className="h-3 w-3" />}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <form onSubmit={handleSend} className="space-y-2 border-t p-3">
              <Tabs value={composerTab} onValueChange={(v) => setComposerTab(v as "REPLY" | "NOTE")}>
                <TabsList className="h-8">
                  <TabsTrigger value="REPLY" className="text-xs">
                    Customer Reply
                  </TabsTrigger>
                  <TabsTrigger value="NOTE" className="text-xs">
                    Internal Note
                  </TabsTrigger>
                </TabsList>
              </Tabs>
              <div className="flex gap-2">
                <Textarea
                  rows={2}
                  value={draft}
                  onChange={(e) => handleDraftChange(e.target.value)}
                  placeholder={
                    composerTab === "NOTE"
                      ? "Add internal team note..."
                      : "Write reply via Meta API (pauses AI while composing)..."
                  }
                  className="min-h-[56px] resize-none"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={sendReplyMut.isPending}
                  className="h-auto px-4"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground">
            No conversations match your current filters.
          </div>
        )}
      </Card>

      {/* Right Context Panel */}
      <Card className="hidden flex-col gap-4 p-4 lg:col-span-3 lg:flex">
        <CardHeader className="p-0">
          <CardTitle className="text-sm">Conversation Guardrails</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 p-0 text-xs">
          <div className="rounded-lg border bg-muted/40 p-3">
            <p className="font-semibold">Ownership Lock</p>
            <p className="mt-1 flex items-center gap-1.5 text-muted-foreground">
              <UserCheck className="h-3.5 w-3.5 text-primary" />
              Current Mode: <strong className="text-foreground">{active?.mode ?? "AI"}</strong>
            </p>
          </div>
          {messages.find((m) => m.productMatch)?.productMatch && (
            <div className="rounded-lg border bg-primary/5 p-3">
              <p className="font-semibold text-primary">Active Catalog Match</p>
              <p className="mt-1 font-medium">
                {messages.find((m) => m.productMatch)?.productMatch?.name}
              </p>
              <p className="text-muted-foreground">
                {messages.find((m) => m.productMatch)?.productMatch?.price} &bull;{" "}
                {messages.find((m) => m.productMatch)?.productMatch?.stock}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </FadeIn>
  );
}
