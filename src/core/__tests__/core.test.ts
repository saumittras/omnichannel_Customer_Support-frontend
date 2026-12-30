import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";
import {
  canAccessRoute,
  getDefaultRouteForRole,
  hasRole,
  isValidRole,
  USER_ROLES,
} from "../auth/rbac.ts";
import {
  buildQueryString,
  createPaginatedResponseSchema,
  parsePaginationParams,
} from "../utils/pagination.ts";
import { createTtlCache } from "../cache/memory-cache.ts";
import { loginSchema, registerSchema } from "../../modules/auth/schemas.ts";
import { productSchema } from "../../modules/catalog/schemas.ts";
import { aiSettingsSchema } from "../../modules/ai-settings/schemas.ts";
import { inviteMemberSchema } from "../../modules/team/schemas.ts";
import { sendReplySchema } from "../../modules/inbox/schemas.ts";

describe("RBAC Guards", () => {
  it("validates roles and route permissions accurately", () => {
    assert.equal(isValidRole("ADMIN"), true);
    assert.equal(isValidRole("UNKNOWN"), false);
    assert.equal(hasRole("SUPER_ADMIN", [USER_ROLES.SUPER_ADMIN]), true);
    assert.equal(hasRole("AGENT", [USER_ROLES.ADMIN]), false);

    assert.equal(canAccessRoute("/super-admin/tenants", USER_ROLES.SUPER_ADMIN), true);
    assert.equal(canAccessRoute("/super-admin/tenants", USER_ROLES.ADMIN), false);
    assert.equal(canAccessRoute("/billing", USER_ROLES.ADMIN), true);
    assert.equal(canAccessRoute("/billing", USER_ROLES.AGENT), false);
    assert.equal(canAccessRoute("/inbox", USER_ROLES.AGENT), true);

    assert.equal(getDefaultRouteForRole(USER_ROLES.SUPER_ADMIN), "/super-admin/tenants");
    assert.equal(getDefaultRouteForRole(USER_ROLES.ADMIN), "/inbox");
  });
});

describe("Pagination Utilities", () => {
  it("parses search params and builds clean query strings", () => {
    const parsed = parsePaginationParams({ page: "2", limit: "50", search: "sneaker" });
    assert.equal(parsed.page, 2);
    assert.equal(parsed.limit, 50);
    assert.equal(parsed.search, "sneaker");

    const qs = buildQueryString({ page: 2, limit: 50, search: "", sort: undefined });
    assert.equal(qs, "?page=2&limit=50");

    const schema = createPaginatedResponseSchema(z.object({ id: z.string() }));
    const res = schema.parse({
      items: [{ id: "1" }],
      total: 1,
      page: 1,
      limit: 20,
      totalPages: 1,
    });
    assert.equal(res.items.length, 1);
  });
});

describe("TTL Memory Cache", () => {
  it("stores values and evicts oldest entry when maxEntries is reached", () => {
    const cache = createTtlCache<string, number>({ maxEntries: 2, ttlMs: 10000 });
    cache.set("a", 1);
    cache.set("b", 2);
    assert.equal(cache.get("a"), 1); // refreshes "a", so "b" is oldest
    cache.set("c", 3);
    assert.equal(cache.get("b"), undefined);
    assert.equal(cache.get("a"), 1);
    assert.equal(cache.get("c"), 3);
  });
});

describe("Zod Validation Schemas", () => {
  it("rejects invalid inputs and accepts valid inputs", () => {
    assert.equal(loginSchema.safeParse({ email: "bad", password: "123" }).success, false);
    assert.equal(loginSchema.safeParse({ email: "a@b.com", password: "password123" }).success, true);

    assert.equal(
      registerSchema.safeParse({
        name: "Jane",
        businessName: "Acme",
        email: "jane@acme.com",
        password: "Password1",
        confirmPassword: "Password2",
      }).success,
      false
    );

    assert.equal(
      productSchema.safeParse({
        sku: "SNK-1",
        name: "Sneaker",
        category: "Footwear",
        price: "৳4,250",
        stock: -1,
      }).success,
      false
    );

    assert.equal(
      aiSettingsSchema.safeParse({
        tone: "Friendly bilingual tone",
        instructions: "Never fabricate prices or stock.",
        confidenceThreshold: 0.85,
      }).success,
      true
    );

    assert.equal(
      inviteMemberSchema.safeParse({ name: "Ali", email: "ali@acme.com", role: "AGENT" }).success,
      true
    );

    assert.equal(
      sendReplySchema.safeParse({ conversationId: "conv-1", text: "   " }).success,
      false
    );
  });
});
