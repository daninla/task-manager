import { create } from 'zustand';

export interface Toast {
  id: number;
  kind: 'success' | 'error';
  message: string;
}

const TOAST_DURATION_MS = 5000;
let nextId = 0;

interface ToastState {
  toasts: Toast[];
  dismiss: (id: number) => void;
}

/** Feedback has to survive the navigation that follows a mutation, hence a shared store. */
export const useToastStore = create<ToastState>()((set) => ({
  toasts: [],
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
}));

export function showToast(kind: Toast['kind'], message: string): void {
  const id = nextId++;
  useToastStore.setState((state) => ({ toasts: [...state.toasts, { id, kind, message }] }));
  setTimeout(() => useToastStore.getState().dismiss(id), TOAST_DURATION_MS);
}
