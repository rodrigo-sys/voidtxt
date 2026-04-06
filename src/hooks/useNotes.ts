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

  const updateNote = useCallback((note: Note, ...args: unknown[]) => {
    const oldFilename = args[0] as string | undefined
    setNotes(previousNotes => {
      if (oldFilename) {
        return previousNotes
          .filter(n => n.filename !== oldFilename)
          .concat(note)
      }
      
      const exists = previousNotes.some(n => n.filename === note.filename)
      if (exists) {
        return previousNotes.map(n => 
          n.filename === note.filename ? note : n
        )
      }
      
      return [...previousNotes, note]
    })
  }, []);

  useEffect(() => {
    refresh();
  }, []);

  return { notes, loading, error, refresh, updateNote };
}
