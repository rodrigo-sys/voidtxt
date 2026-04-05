import { useEffect, useState, useCallback } from 'react';
import { invoke } from '@tauri-apps/api/core';
import type { Note } from '../types';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refresh = useCallback(() => {
    return invoke<Note[]>('get_notes')
      .then(setNotes)
      .catch((e) => setError(e as Error))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    refresh();
  }, []);

  return { notes, loading, error, refresh };
}
