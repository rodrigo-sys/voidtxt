import { useEffect, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import type { Note } from '../types';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    invoke<Note[]>("get_notes")
      .then(setNotes)
      .catch((e) => setError(e as Error))
      .finally(() => setLoading(false));
  }, []);

  return { notes, loading, error };
}
