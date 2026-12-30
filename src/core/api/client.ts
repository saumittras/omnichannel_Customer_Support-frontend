import { z } from "zod";
import { clientEnv } from "@/core/config/env";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly code?: string,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  baseUrl?: string;
}

export async function apiRequest<T>(
  endpoint: string,
  schema?: z.ZodType<T>,
  options: RequestOptions = {}
): Promise<T> {
  const { body, baseUrl = clientEnv.NEXT_PUBLIC_API_URL, headers, ...rest } = options;
  const url = endpoint.startsWith("http") ? endpoint : `${baseUrl}${endpoint}`;

  const response = await fetch(url, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    ...rest,
  });

  const isJson = response.headers.get("content-type")?.includes("application/json");
  const payload = isJson ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    const message =
      (payload && typeof payload === "object" && "message" in payload && String(payload.message)) ||
      `Request failed with status ${response.status}`;
    const code =
      payload && typeof payload === "object" && "code" in payload ? String(payload.code) : undefined;
    throw new ApiError(response.status, message, code, payload);
  }

  if (schema) {
    const parsed = schema.safeParse(payload);
    if (!parsed.success) {
      throw new ApiError(500, "Invalid server response format", "SCHEMA_MISMATCH", parsed.error.flatten());
    }
    return parsed.data;
  }

  return payload as T;
}
