import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay: number) {
  const [debounced, setDebounced] = useState<T | null>(null);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
