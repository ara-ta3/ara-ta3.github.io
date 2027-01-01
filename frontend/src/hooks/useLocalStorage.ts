import { useState, useEffect } from "react";

type SafeParseSchema<T> = {
  safeParse: (data: unknown) => { success: true; data: T } | { success: false };
};

function useLocalStorage<T>(
  key: string,
  initialValue: T,
  schema?: SafeParseSchema<T>,
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      if (item === null) return initialValue;
      const parsed: unknown = JSON.parse(item);
      if (schema) {
        const result = schema.safeParse(parsed);
        return result.success ? result.data : initialValue;
      }
      return parsed as T;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(key, JSON.stringify(storedValue));
      } catch {
        // ignore write errors
      }
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default useLocalStorage;
