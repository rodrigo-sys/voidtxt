import { Note } from "../types";
import "../styles/NoteList.css";

export function NoteList({ notes }: { notes: Note[] }) {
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
