import { z } from "zod";

export const productSchema = z.object({
  sku: z.string().trim().min(2, "SKU is required").max(40),
  name: z.string().trim().min(2, "Product name is required").max(120),
  category: z.string().trim().min(2, "Category is required").max(60),
  price: z.string().trim().min(1, "Price is required").max(30),
  stock: z.coerce.number().int().min(0, "Stock cannot be negative"),
  active: z.boolean().default(true),
});

export type ProductFormInput = z.input<typeof productSchema>;
export type ProductFormValues = z.output<typeof productSchema>;
