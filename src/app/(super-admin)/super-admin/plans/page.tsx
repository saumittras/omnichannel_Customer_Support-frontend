"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Save } from "lucide-react";
import { notifySuccess } from "@/core/utils/toast";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const planConfigSchema = z.object({
  starterPrice: z.coerce.number().min(1),
  starterQuota: z.coerce.number().int().min(100),
  proPrice: z.coerce.number().min(1),
  proQuota: z.coerce.number().int().min(100),
  bizPrice: z.coerce.number().min(1),
  bizQuota: z.coerce.number().int().min(100),
});

type PlanConfigInput = z.input<typeof planConfigSchema>;
type PlanConfigValues = z.output<typeof planConfigSchema>;

export default function SuperAdminPlansPage() {
  const form = useForm<PlanConfigInput, unknown, PlanConfigValues>({
    resolver: zodResolver(planConfigSchema),
    defaultValues: {
      starterPrice: 19,
      starterQuota: 2500,
      proPrice: 49,
      proQuota: 15000,
      bizPrice: 129,
      bizQuota: 60000,
    },
  });

  const onSubmit = (values: PlanConfigValues) => {
    notifySuccess(
      "Plan Limits Updated",
      `Starter ($${values.starterPrice}), Pro ($${values.proPrice}), Biz ($${values.bizPrice}) saved.`
    );
  };

  return (
    <FadeIn className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Plan Limits &amp; Pricing Config</h1>
        <p className="text-sm text-muted-foreground">
          Configure global Starter, Pro, and Biz monthly pricing and AI reply quotas.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tier Configuration</CardTitle>
          <CardDescription>Enforced across server RBAC middleware and BullMQ workers.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="space-y-3 rounded-lg border p-4">
                <h2 className="font-semibold">Starter</h2>
                <div className="space-y-1">
                  <Label htmlFor="st-price">Monthly Price ($)</Label>
                  <Input id="st-price" type="number" {...form.register("starterPrice")} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="st-quota">AI Quota / mo</Label>
                  <Input id="st-quota" type="number" {...form.register("starterQuota")} />
                </div>
              </div>

              <div className="space-y-3 rounded-lg border p-4">
                <h2 className="font-semibold">Pro</h2>
                <div className="space-y-1">
                  <Label htmlFor="pro-price">Monthly Price ($)</Label>
                  <Input id="pro-price" type="number" {...form.register("proPrice")} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="pro-quota">AI Quota / mo</Label>
                  <Input id="pro-quota" type="number" {...form.register("proQuota")} />
                </div>
              </div>

              <div className="space-y-3 rounded-lg border p-4">
                <h2 className="font-semibold">Biz</h2>
                <div className="space-y-1">
                  <Label htmlFor="biz-price">Monthly Price ($)</Label>
                  <Input id="biz-price" type="number" {...form.register("bizPrice")} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="biz-quota">AI Quota / mo</Label>
                  <Input id="biz-quota" type="number" {...form.register("bizQuota")} />
                </div>
              </div>
            </div>
            <Button type="submit" className="gap-2">
              <Save className="h-4 w-4" />
              Save Plan Config
            </Button>
          </form>
        </CardContent>
      </Card>
    </FadeIn>
  );
}
