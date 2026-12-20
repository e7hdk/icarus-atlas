/** A reader's choice kept in the browser, as a small store for
 *  `useSyncExternalStore`: the server and the first paint know nothing of it,
 *  and the choice arrives after. Null until the reader has chosen. */
export function keptChoice<T extends string>(key: string, values: readonly T[]) {
  const listeners = new Set<() => void>();
  let kept: T | null | undefined;
  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    read(): T | null {
      if (kept !== undefined) return kept;
      try {
        const value = window.localStorage.getItem(key);
        kept = values.find((candidate) => candidate === value) ?? null;
      } catch {
        // a private window may refuse storage: the choice lasts for the page
        kept = null;
      }
      return kept;
    },
    keep(value: T) {
      kept = value;
      try {
        window.localStorage.setItem(key, value);
      } catch {
        // as above
      }
      for (const listener of listeners) listener();
    },
  };
}
