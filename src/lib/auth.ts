import {useSyncExternalStore} from 'react';

export type AuthUser = {name: string; email: string; salon?: string};

let open = false;
let user: AuthUser | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const authStore = {
  setOpen(v: boolean) {
    open = v;
    emit();
  },
  signIn(u: AuthUser) {
    user = u;
    emit();
  },
  signOut() {
    user = null;
    emit();
  },
};

export const useAuthOpen = () => useSyncExternalStore(subscribe, () => open);
export const useAuthUser = () => useSyncExternalStore(subscribe, () => user);
