"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function RoiCalculator() {
  const [monthlyTickets, setMonthlyTickets] = useState(5000);

  const autoResolved = Math.round(monthlyTickets * 0.78);
  const hoursSaved = Math.round((autoResolved * 4) / 60);
  const estimatedSavingsUsd = Math.round(hoursSaved * 6);

  return (
    <section className="border-y bg-muted/20 py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Card className="glass-panel overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="space-y-6 p-6 sm:p-8 md:col-span-7">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Calculator className="h-4 w-4" />
                <span>Interactive ROI Calculator</span>
              </div>
              <CardHeader className="p-0">
                <CardTitle className="text-2xl">Estimate Your Monthly AI Savings</CardTitle>
                <CardDescription>
                  Slide to match your monthly WhatsApp, Messenger &amp; Instagram message volume.
                </CardDescription>
              </CardHeader>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Monthly Customer Conversations</span>
                  <span className="font-bold text-foreground">{monthlyTickets.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={50000}
                  step={500}
                  value={monthlyTickets}
                  onChange={(e) => setMonthlyTickets(Number(e.target.value))}
                  aria-label="Monthly customer conversations"
                  className="h-2 w-full cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>1,000</span>
                  <span>25,000</span>
                  <span>50,000</span>
                </div>
              </div>
            </div>

            <CardContent className="flex flex-col justify-between gap-6 bg-primary/5 p-6 sm:p-8 md:col-span-5">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Auto-Resolved by AI (78%)
                  </p>
                  <p className="text-3xl font-bold text-primary">{autoResolved.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Agent Hours Saved / Month
                  </p>
                  <p className="text-2xl font-bold">{hoursSaved.toLocaleString()} hrs</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Est. Support Cost Reduction
                  </p>
                  <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    ${estimatedSavingsUsd.toLocaleString()} / mo
                  </p>
                </div>
              </div>

              <Link href="/register">
                <Button className="w-full gap-2">
                  Start Saving Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </div>
        </Card>
      </div>
    </section>
  );
}
