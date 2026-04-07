import { useEffect, useState, useCallback } from 'react';
import { invoke } from '@tauri-apps/api/core';
import type { Note } from '../types';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const sort = useCallback((notes: Note[]) => {
    return [...notes].sort((a, b) => (b.modified ?? 0) - (a.modified ?? 0));
  }, []);

  const refresh = useCallback(() => {
    return invoke<Note[]>('get_notes')
      .then((notes) => setNotes(sort(notes)))
      .catch((e) => setError(e as Error))
      .finally(() => setLoading(false));
  }, []);

  const updateNote = useCallback((note: Note, oldFilename?: string) => {
    setNotes(previousNotes => {
      let newNotes: Note[];
      if (oldFilename) {
        newNotes = previousNotes
          .filter(n => n.filename !== oldFilename)
          .concat(note)
      } else {
        const exists = previousNotes.some(n => n.filename === note.filename)
        if (exists) {
          newNotes = previousNotes.map(n => 
            n.filename === note.filename ? note : n
          )
        } else {
          newNotes = [...previousNotes, note]
        }
      }
      return sort(newNotes);
    })
  }, []);

  useEffect(() => {
    refresh();
  }, []);

  return { notes, loading, error, refresh, updateNote, sort };
}
