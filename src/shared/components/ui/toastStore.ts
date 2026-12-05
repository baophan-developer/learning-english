import { create } from "zustand";

export type ToastVariant = "info" | "success" | "warning" | "error";

export interface ToastInput {
    message: string;
    title?: string;
    variant?: ToastVariant;
    duration?: number;
}

export interface ToastRecord extends ToastInput {
    id: string;
}

interface ToastStore {
    toasts: ToastRecord[];
    showToast: (toast: ToastInput) => string;
    dismissToast: (id: string) => void;
    clearToasts: () => void;
}

let nextToastId = 0;

export const useToastStore = create<ToastStore>((set) => ({
    toasts: [],
    showToast: (toast) => {
        const id = `toast-${++nextToastId}`;
        set((state) => ({
            toasts: [...state.toasts, { ...toast, id, variant: toast.variant ?? "info" }],
        }));
        return id;
    },
    dismissToast: (id) => {
        set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) }));
    },
    clearToasts: () => set({ toasts: [] }),
}));
