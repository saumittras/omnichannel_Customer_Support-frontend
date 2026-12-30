import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type AppLocale = "en" | "bn";

interface UiState {
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  locale: AppLocale;
}

const initialState: UiState = {
  sidebarCollapsed: false,
  mobileMenuOpen: false,
  locale: "en",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSidebarCollapsed(state, action: PayloadAction<boolean>) {
      state.sidebarCollapsed = action.payload;
    },
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.mobileMenuOpen = action.payload;
    },
    setLocale(state, action: PayloadAction<AppLocale>) {
      state.locale = action.payload;
    },
  },
});

export const { toggleSidebar, setSidebarCollapsed, setMobileMenuOpen, setLocale } = uiSlice.actions;
export default uiSlice.reducer;
