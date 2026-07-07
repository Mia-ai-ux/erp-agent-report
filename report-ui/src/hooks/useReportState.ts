import { useCallback, useState } from "react";

export type SetReportState<T> = (action: T | ((prev: T) => T)) => void;

const storage = new Map<string, unknown>();

export function useReportState<T>(key: string, defaultValue: T): [T, SetReportState<T>] {
  const [value, setValue] = useState<T>(() => {
    if (storage.has(key)) return storage.get(key) as T;
    return defaultValue;
  });

  const set: SetReportState<T> = useCallback(
    (action) => {
      setValue((prev) => {
        const next = typeof action === "function" ? (action as (p: T) => T)(prev) : action;
        storage.set(key, next);
        return next;
      });
    },
    [key],
  );

  return [value, set];
}
