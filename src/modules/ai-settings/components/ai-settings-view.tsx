"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { notifySuccess } from "@/core/utils/toast";
import { PlanLimitBanner } from "@/components/feedback/status-states";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { aiSettingsSchema, type AiSettingsInput, type AiSettingsValues } from "../schemas";

export function AiSettingsView() {
  const router = useRouter();
  const used = 13200;
  const limit = 15000;

  const form = useForm<AiSettingsInput, unknown, AiSettingsValues>({
    resolver: zodResolver(aiSettingsSchema),
    defaultValues: {
      tone: "Friendly, concise, and helpful in both English and Bengali.",
      instructions:
        "Never fabricate prices or stock counts. Escalate refund or damaged-order queries immediately.",
      confidenceThreshold: 0.82,
    },
  });

  const onSubmit = (values: AiSettingsValues) => {
    notifySuccess(
      "AI Settings Saved",
      `Confidence gate set to ${Math.round(values.confidenceThreshold * 100)}%.`
    );
  };

  return (
    <FadeIn className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">AI Settings &amp; Quota</h1>
        <p className="text-sm text-muted-foreground">
          Configure bilingual tone, escalation thresholds, and monitor monthly AI allowance.
        </p>
      </div>

      <PlanLimitBanner used={used} limit={limit} onUpgrade={() => router.push("/billing")} />

      <Card>
        <CardHeader>
          <CardTitle>Monthly AI Quota Metering</CardTitle>
          <CardDescription>
            {used.toLocaleString()} / {limit.toLocaleString()} AI replies used this cycle (atomic Redis counter)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full w-[88%] rounded-full bg-amber-500 transition-all" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tenant Tone &amp; Guardrails</CardTitle>
          <CardDescription>Applied to all Text/RAG and Vision Match replies.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="ai-tone">Brand Tone (EN / BN)</Label>
              <Input id="ai-tone" {...form.register("tone")} />
              {form.formState.errors.tone && (
                <p className="text-xs text-destructive">{form.formState.errors.tone.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ai-instructions">System Guardrail Instructions</Label>
              <Textarea id="ai-instructions" rows={3} {...form.register("instructions")} />
              {form.formState.errors.instructions && (
                <p className="text-xs text-destructive">{form.formState.errors.instructions.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ai-threshold">Confidence Gate Threshold (0.50 – 0.99)</Label>
              <Input
                id="ai-threshold"
                type="number"
                step="0.01"
                min="0.5"
                max="0.99"
                className="max-w-xs"
                {...form.register("confidenceThreshold")}
              />
              {form.formState.errors.confidenceThreshold && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.confidenceThreshold.message}
                </p>
              )}
            </div>
            <Button type="submit" className="gap-2">
              <Save className="h-4 w-4" />
              Save Settings
            </Button>
          </form>
        </CardContent>
      </Card>
    </FadeIn>
  );
}
