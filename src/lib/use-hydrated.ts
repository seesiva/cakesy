import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Returns false during SSR and the first client render, true thereafter —
 * without setState-in-effect. Use to gate client-only values (e.g. a persisted
 * cart count) so hydration output matches the server.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
