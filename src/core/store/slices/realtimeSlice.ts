import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type SocketStatus = "disconnected" | "connecting" | "connected" | "error";

interface AgentPresence {
  userId: string;
  name: string;
  isTyping: boolean;
}

interface RealtimeState {
  status: SocketStatus;
  presenceByConversation: Record<string, AgentPresence[]>;
}

const initialState: RealtimeState = {
  status: "disconnected",
  presenceByConversation: {},
};

const realtimeSlice = createSlice({
  name: "realtime",
  initialState,
  reducers: {
    setSocketStatus(state, action: PayloadAction<SocketStatus>) {
      state.status = action.payload;
    },
    setConversationPresence(
      state,
      action: PayloadAction<{ conversationId: string; agents: AgentPresence[] }>
    ) {
      state.presenceByConversation[action.payload.conversationId] = action.payload.agents;
    },
    resetRealtimeState() {
      return initialState;
    },
  },
});

export const { setSocketStatus, setConversationPresence, resetRealtimeState } = realtimeSlice.actions;
export default realtimeSlice.reducer;
