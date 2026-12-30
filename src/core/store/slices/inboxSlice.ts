import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ChannelFilter = "ALL" | "WHATSAPP" | "MESSENGER" | "INSTAGRAM";
export type ModeFilter = "ALL" | "AI" | "HUMAN" | "ESCALATED";

interface InboxState {
  selectedConversationId: string | null;
  channelFilter: ChannelFilter;
  modeFilter: ModeFilter;
  searchQuery: string;
  isComposing: boolean;
}

const initialState: InboxState = {
  selectedConversationId: null,
  channelFilter: "ALL",
  modeFilter: "ALL",
  searchQuery: "",
  isComposing: false,
};

const inboxSlice = createSlice({
  name: "inbox",
  initialState,
  reducers: {
    selectConversation(state, action: PayloadAction<string | null>) {
      state.selectedConversationId = action.payload;
    },
    setChannelFilter(state, action: PayloadAction<ChannelFilter>) {
      state.channelFilter = action.payload;
    },
    setModeFilter(state, action: PayloadAction<ModeFilter>) {
      state.modeFilter = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setIsComposing(state, action: PayloadAction<boolean>) {
      state.isComposing = action.payload;
    },
  },
});

export const {
  selectConversation,
  setChannelFilter,
  setModeFilter,
  setSearchQuery,
  setIsComposing,
} = inboxSlice.actions;
export default inboxSlice.reducer;
