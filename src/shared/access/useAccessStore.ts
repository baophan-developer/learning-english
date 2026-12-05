import { create } from "zustand";
import type { CurrentUser } from "./types";

interface AccessStore {
    currentUser: CurrentUser | null;
    setCurrentUser: (user: CurrentUser | null) => void;
}

export const useAccessStore = create<AccessStore>((set) => ({
    currentUser: null,
    setCurrentUser: (currentUser) => set({ currentUser }),
}));
