"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil, Plus } from "lucide-react";
import { MOCK_PRODUCTS, type MockProduct } from "@/core/data/mock-data";
import { notifySuccess, notifyWarning } from "@/core/utils/toast";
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
import { productSchema, type ProductFormInput, type ProductFormValues } from "../schemas";

export function CatalogView() {
  const [products, setProducts] = useState<MockProduct[]>(MOCK_PRODUCTS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [editing, setEditing] = useState<MockProduct | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const form = useForm<ProductFormInput, unknown, ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: { sku: "", name: "", category: "Apparel", price: "", stock: 10, active: true },
  });

  const categories = ["ALL", ...Array.from(new Set(products.map((p) => p.category)))];

  const filtered = products.filter((p) => {
    const matchesCat = categoryFilter === "ALL" || p.category === categoryFilter;
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / limit));
  const paginated = filtered.slice((page - 1) * limit, page * limit);

  const openCreate = () => {
    setEditing(null);
    form.reset({ sku: "", name: "", category: "Apparel", price: "", stock: 10, active: true });
    setModalOpen(true);
  };

  const openEdit = (product: MockProduct) => {
    setEditing(product);
    form.reset(product);
    setModalOpen(true);
  };

  const onSubmit = (values: ProductFormValues) => {
    if (editing) {
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...values } : p)));
      notifySuccess("Product Updated", `${values.name} saved.`);
    } else {
      const created: MockProduct = { id: `p-${products.length + 1}`, ...values };
      setProducts((prev) => [created, ...prev]);
      notifySuccess("Product Added", `${values.name} added to catalog.`);
    }
    setModalOpen(false);
  };

  const toggleStatus = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextActive = !p.active;
        if (nextActive) {
          notifySuccess("Product Activated", `${p.name} is now searchable by Vision AI.`);
        } else {
          notifyWarning("Product Deactivated", `${p.name} hidden from AI catalog search.`);
        }
        return { ...p, active: nextActive };
      })
    );
  };

  const columns: DataTableColumn<MockProduct>[] = [
    { key: "sku", header: "SKU", render: (r) => <span className="font-mono text-xs">{r.sku}</span> },
    { key: "name", header: "Product", render: (r) => <span className="font-medium">{r.name}</span> },
    { key: "category", header: "Category", render: (r) => r.category },
    { key: "price", header: "Price", render: (r) => r.price },
    { key: "stock", header: "Stock", render: (r) => r.stock },
    {
      key: "active",
      header: "Vision AI",
      render: (r) => (
        <Button size="sm" variant="ghost" onClick={() => toggleStatus(r.id)}>
          <Badge variant={r.active ? "secondary" : "outline"}>
            {r.active ? "Active" : "Inactive"}
          </Badge>
        </Button>
      ),
    },
    {
      key: "actions",
      header: "Edit",
      render: (r) => (
        <Button size="icon" variant="ghost" onClick={() => openEdit(r)} aria-label={`Edit ${r.name}`}>
          <Pencil className="h-3.5 w-3.5" />
        </Button>
      ),
    },
  ];

  return (
    <FadeIn className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Product Catalog</h1>
          <p className="text-sm text-muted-foreground">
            Only Active products are returned by Vision Match &amp; RAG.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search by product name or SKU..."
          className="max-w-sm"
        />
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <Button
              key={cat}
              size="sm"
              variant={categoryFilter === cat ? "default" : "outline"}
              onClick={() => {
                setCategoryFilter(cat);
                setPage(1);
              }}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={paginated}
        rowKey={(r) => r.id}
        pagination={{
          page,
          limit,
          total: filtered.length,
          totalPages,
          onPageChange: setPage,
          onLimitChange: (nextLimit) => {
            setLimit(nextLimit);
            setPage(1);
          },
        }}
      />

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Product" : "Add Product"}</DialogTitle>
            <DialogDescription>
              Keep stock &amp; prices accurate—OmniAI never fabricates catalog values.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3" noValidate>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="prod-sku">SKU</Label>
                <Input id="prod-sku" placeholder="SNK-101" {...form.register("sku")} />
                {form.formState.errors.sku && (
                  <p className="text-xs text-destructive">{form.formState.errors.sku.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prod-cat">Category</Label>
                <Input id="prod-cat" placeholder="Footwear" {...form.register("category")} />
                {form.formState.errors.category && (
                  <p className="text-xs text-destructive">{form.formState.errors.category.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prod-name">Product Name</Label>
              <Input id="prod-name" placeholder="AirMax Pro Sneaker" {...form.register("name")} />
              {form.formState.errors.name && (
                <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="prod-price">Price</Label>
                <Input id="prod-price" placeholder="৳4,250" {...form.register("price")} />
                {form.formState.errors.price && (
                  <p className="text-xs text-destructive">{form.formState.errors.price.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prod-stock">Stock</Label>
                <Input id="prod-stock" type="number" {...form.register("stock")} />
                {form.formState.errors.stock && (
                  <p className="text-xs text-destructive">{form.formState.errors.stock.message}</p>
                )}
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">{editing ? "Save Changes" : "Create Product"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </FadeIn>
  );
}
