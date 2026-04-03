import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "../styles/NoteList.css";

interface Note {
  filename: string;
  content: string;
}

export function NoteList() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    invoke<Note[]>("get_notes")
      .then(setNotes)
      .catch(console.error);
  }, []);

  return (
    <div className="note-list-container">
      {notes.length === 0 ? (
        <span className="empty-list-text">[no notes]</span>
      ) : (
        notes.map((note) => (
          <a key={note.filename} className="note-entry" href="#">
            {note.filename}
          </a>
        ))
      )}
    </div>
  );
}
