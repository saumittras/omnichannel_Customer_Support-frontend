"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { io, type Socket } from "socket.io-client";
import { useQueryClient } from "@tanstack/react-query";
import { clientEnv } from "@/core/config/env";
import { queryKeys } from "@/core/cache/query-keys";
import { useAppDispatch } from "@/core/store";
import {
  resetRealtimeState,
  setConversationPresence,
  setSocketStatus,
} from "@/core/store/slices/realtimeSlice";
import { notifyInfo, notifyWarning } from "@/core/utils/toast";

interface PresencePayload {
  conversationId: string;
  agents: Array<{ userId: string; name: string; isTyping: boolean }>;
}

interface InboxEventPayload {
  conversationId: string;
  customerName?: string;
}

interface SocketContextValue {
  joinConversation: (conversationId: string) => void;
  leaveConversation: (conversationId: string) => void;
  emitTyping: (conversationId: string, isTyping: boolean) => void;
}

const SocketContext = createContext<SocketContextValue>({
  joinConversation: () => undefined,
  leaveConversation: () => undefined,
  emitTyping: () => undefined,
});

export function SocketProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    dispatch(setSocketStatus("connecting"));

    const socket = io(clientEnv.NEXT_PUBLIC_SOCKET_URL, {
      withCredentials: true,
      transports: ["websocket", "polling"],
      reconnectionAttempts: 3,
      timeout: 5000,
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      dispatch(setSocketStatus("connected"));
    });

    socket.on("disconnect", () => {
      dispatch(setSocketStatus("disconnected"));
    });

    socket.on("connect_error", () => {
      dispatch(setSocketStatus("error"));
    });

    socket.on("presence:update", (payload: PresencePayload) => {
      dispatch(setConversationPresence(payload));
    });

    socket.on("inbox:message", (payload: InboxEventPayload) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.inbox.all });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.inbox.messages(payload.conversationId),
      });
    });

    socket.on("inbox:takeover", (payload: InboxEventPayload) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.inbox.all });
      notifyInfo("Human Takeover", `Agent locked conversation ${payload.customerName ?? ""}`.trim());
    });

    socket.on("inbox:handback", () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.inbox.all });
    });

    socket.on("inbox:escalation", (payload: InboxEventPayload) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.inbox.all });
      notifyWarning(
        "Escalation Alert",
        `${payload.customerName ?? "A customer"} needs human assistance.`
      );
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
      dispatch(resetRealtimeState());
    };
  }, [dispatch, queryClient]);

  const joinConversation = useCallback((conversationId: string) => {
    socketRef.current?.emit("conversation:join", { conversationId });
  }, []);

  const leaveConversation = useCallback((conversationId: string) => {
    socketRef.current?.emit("conversation:leave", { conversationId });
  }, []);

  const emitTyping = useCallback((conversationId: string, isTyping: boolean) => {
    socketRef.current?.emit("conversation:typing", { conversationId, isTyping });
  }, []);

  return (
    <SocketContext.Provider value={{ joinConversation, leaveConversation, emitTyping }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  return useContext(SocketContext);
}
