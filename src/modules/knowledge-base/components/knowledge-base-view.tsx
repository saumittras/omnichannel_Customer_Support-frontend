"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, RefreshCw } from "lucide-react";
import { MOCK_KB_ITEMS, type MockKbItem } from "@/core/data/mock-data";
import { notifySuccess } from "@/core/utils/toast";
import { DataTable, type DataTableColumn } from "@/components/data-table/data-table";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { Textarea } from "@/components/ui/textarea";
import { kbItemSchema, type KbItemValues } from "../schemas";

export function KnowledgeBaseView() {
  const [items, setItems] = useState<MockKbItem[]>(MOCK_KB_ITEMS);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const limit = 5;

  const form = useForm<KbItemValues>({
    resolver: zodResolver(kbItemSchema),
    defaultValues: { title: "", category: "Shipping", language: "EN / BN", content: "" },
  });

  const filtered = items.filter(
    (i) =>
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.category.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / limit));
  const paginated = filtered.slice((page - 1) * limit, page * limit);

  const handleSyncAll = () => {
    setItems((prev) => prev.map((i) => ({ ...i, vectorStatus: "INDEXED" })));
    notifySuccess("Vector Embeddings Synced", "All FAQs & policies are indexed for RAG search.");
  };

  const onSubmit = (values: KbItemValues) => {
    const created: MockKbItem = {
      id: `kb-${items.length + 1}`,
      title: values.title,
      category: values.category,
      language: values.language,
      vectorStatus: "SYNCING",
      updatedAt: "2026-12-28",
    };
    setItems((prev) => [created, ...prev]);
    notifySuccess("FAQ Added", "Queued for tenant vector embedding.");
    form.reset();
    setOpen(false);
  };

  const columns: DataTableColumn<MockKbItem>[] = [
    { key: "title", header: "Document / FAQ", render: (r) => <span className="font-medium">{r.title}</span> },
    { key: "category", header: "Category", render: (r) => r.category },
    { key: "language", header: "Language", render: (r) => <Badge variant="outline">{r.language}</Badge> },
    {
      key: "vectorStatus",
      header: "Vector Status",
      render: (r) => (
        <Badge variant={r.vectorStatus === "INDEXED" ? "secondary" : "default"}>
          {r.vectorStatus}
        </Badge>
      ),
    },
    { key: "updatedAt", header: "Updated", render: (r) => r.updatedAt },
  ];

  return (
    <FadeIn className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Knowledge Base</h1>
          <p className="text-sm text-muted-foreground">
            Approved FAQs &amp; policies used for tenant-scoped RAG responses.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={handleSyncAll}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Sync Vector Index
          </Button>
          <Button onClick={() => setOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add FAQ / Policy
          </Button>
        </div>
      </div>

      <Input
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        placeholder="Search FAQs or policies..."
        className="max-w-sm"
      />

      <DataTable
        columns={columns}
        data={paginated}
        rowKey={(r) => r.id}
        pagination={{ page, limit, total: filtered.length, totalPages, onPageChange: setPage }}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Knowledge Base Entry</DialogTitle>
            <DialogDescription>
              Indexed into your tenant-scoped MongoDB Atlas Vector Search store.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="kb-title">Title</Label>
              <Input id="kb-title" placeholder="Same-day Dhaka delivery policy" {...form.register("title")} />
              {form.formState.errors.title && (
                <p className="text-xs text-destructive">{form.formState.errors.title.message}</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="kb-cat">Category</Label>
                <Input id="kb-cat" placeholder="Shipping" {...form.register("category")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="kb-lang">Language</Label>
                <select
                  id="kb-lang"
                  {...form.register("language")}
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="EN / BN">EN / BN</option>
                  <option value="EN">EN</option>
                  <option value="BN">BN</option>
                </select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="kb-content">Approved Policy / Answer</Label>
              <Textarea id="kb-content" rows={4} placeholder="Write the exact policy OmniAI should follow..." {...form.register("content")} />
              {form.formState.errors.content && (
                <p className="text-xs text-destructive">{form.formState.errors.content.message}</p>
              )}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Save &amp; Index</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </FadeIn>
  );
}
