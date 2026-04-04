import { Note } from "../types";
import "../styles/NoteList.css";

type NoteListProps = {
  notes: Note[]
  onSelect: (note: Note) => void
}

export function NoteList({ notes, onSelect }: NoteListProps) {
  return (
    <div className="note-list-container">
      {notes.length === 0 ? (
        <span className="empty-list-text">[no notes]</span>
      ) : (
        notes.map((note) => (
          <a onClick={() => onSelect(note)} key={note.filename} className="note-entry" href="#">
            {note.filename}
          </a>
        ))
      )}
    </div>
  );
}
