"use client";

import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/core/cache/query-keys";
import {
  fetchMessagesPage,
  fetchThreadsPage,
  handbackConversation,
  sendInboxReply,
  takeoverConversation,
} from "./api";
import type { SendReplyInput } from "./schemas";

export function useThreadsInfinite(filters: {
  channel?: string;
  mode?: string;
  search?: string;
}) {
  return useInfiniteQuery({
    queryKey: queryKeys.inbox.threads(filters),
    queryFn: ({ pageParam }) => fetchThreadsPage({ page: pageParam, ...filters }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
}

export function useMessagesInfinite(conversationId: string | null) {
  return useInfiniteQuery({
    queryKey: queryKeys.inbox.messages(conversationId ?? "none"),
    queryFn: ({ pageParam }) =>
      fetchMessagesPage({ conversationId: conversationId ?? "", page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    enabled: Boolean(conversationId),
  });
}

export function useTakeoverMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: takeoverConversation,
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.inbox.all });
    },
  });
}

export function useHandbackMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: handbackConversation,
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.inbox.all });
    },
  });
}

export function useSendReplyMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: SendReplyInput) => sendInboxReply(input),
    onSuccess: (_, vars) => {
      void qc.invalidateQueries({ queryKey: queryKeys.inbox.all });
      void qc.invalidateQueries({ queryKey: queryKeys.inbox.messages(vars.conversationId) });
    },
  });
}
