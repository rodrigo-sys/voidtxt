import { useState } from "react";
import { Note } from "../types";
import { SearchInput } from "./SearchInput";
import "../styles/NoteList.css";

type NoteListProps = {
  notes: Note[]
  onSelect: (note: Note) => void
}

export function NoteList({ notes, onSelect }: NoteListProps) {

  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();

  const filteredNotes = search
    ? notes.filter(note =>
        note.filename.toLowerCase().includes(search) ||
        note.content.toLowerCase().includes(search))
    : notes;

  return (

    <div className="note-list-container">
      <SearchInput value={query} onChange={setQuery} />

      {filteredNotes.length === 0 ? (

        <span className="empty-list-text">
          {notes.length === 0 ? "[no notes]" : "[no results]"}
        </span>

      ) : (

        filteredNotes.map((note) => (
          <a onClick={() => onSelect(note)} key={note.filename} className="note-entry" href="#">
            {note.filename}
          </a>
        ))

      )}

    </div>

  );
}
