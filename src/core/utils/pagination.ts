import { z } from "zod";

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export type PaginationQuery = z.infer<typeof paginationQuerySchema>;

export function createPaginatedResponseSchema<T extends z.ZodTypeAny>(itemSchema: T) {
  return z.object({
    items: z.array(itemSchema),
    total: z.number().int().nonnegative(),
    page: z.number().int().min(1),
    limit: z.number().int().min(1),
    totalPages: z.number().int().nonnegative(),
  });
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export function buildQueryString(params: Record<string, string | number | boolean | undefined | null>): string {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  });
  const qs = searchParams.toString();
  return qs ? `?${qs}` : "";
}

export function parsePaginationParams(
  searchParams: Record<string, string | string[] | undefined>
): PaginationQuery {
  const raw = {
    page: Array.isArray(searchParams.page) ? searchParams.page[0] : searchParams.page,
    limit: Array.isArray(searchParams.limit) ? searchParams.limit[0] : searchParams.limit,
    search: Array.isArray(searchParams.search) ? searchParams.search[0] : searchParams.search,
    sortBy: Array.isArray(searchParams.sortBy) ? searchParams.sortBy[0] : searchParams.sortBy,
    sortOrder: Array.isArray(searchParams.sortOrder) ? searchParams.sortOrder[0] : searchParams.sortOrder,
  };
  return paginationQuerySchema.parse(raw);
}
