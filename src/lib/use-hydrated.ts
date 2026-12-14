import { useSyncExternalStore } from "react";

const subscribeNever = () => () => {};

/**
 * True after hydration, false during SSR and the hydration render.
 *
 * Replaces the classic `const [mounted, setMounted] = useState(false);
 * useEffect(() => setMounted(true), [])` flag — same observable behavior
 * (false on the server-matching first render, true right after), but without
 * the setState-in-effect cascade the React compiler rejects. Used to gate
 * `createPortal` targets that don't exist during SSR.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
}
