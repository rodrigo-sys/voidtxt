import { ChangeEvent, useEffect, useRef, useState } from "react";
import "../styles/Editor.css";
import { invoke } from '@tauri-apps/api/core';
import { useDebounce } from '../hooks/useDebounce';
import { formatName } from '../utils';
import { Note } from "../types";

type EditorProps = {
  note: Note
  onNoteChange?: (note: Note, oldFilename?: string) => void
}

export function Editor({ note, onNoteChange }: EditorProps) {
  const [content, setContent] = useState(note.content)
  const contentDebounced = useDebounce(content, 500)
  const filenameRef = useRef(note.filename)
  const hasChangeRef = useRef(false)

  useEffect(() => {
    if (!contentDebounced) return;
    if (!hasChangeRef.current) return;

    if (!filenameRef.current) {
      const timestamp = `${Math.floor(Date.now() / 1000)}`
      filenameRef.current = timestamp
      invoke<Note>('create_note', { filename: timestamp })
        .then((newNote) => onNoteChange?.(newNote))
    }

    const newName = formatName(contentDebounced)
    if (newName && newName !== filenameRef.current) {
      const oldFilename = filenameRef.current
      invoke('rename_note', { filename: filenameRef.current, newName }).then(() => {
        onNoteChange?.({ filename: newName, content: contentDebounced }, oldFilename)
      })
      filenameRef.current = newName
    }

    invoke<number>('save_note', { filename: filenameRef.current, content: contentDebounced })
      .then((modified) => {
        onNoteChange?.({ 
          filename: filenameRef.current!, 
          content: contentDebounced,
          modified 
        })
      })

  }, [contentDebounced])

  useEffect(() => {
    if (note.filename !== filenameRef.current) {
      filenameRef.current = note.filename
      setContent(note.content)
      hasChangeRef.current = false
    }
  }, [note.filename, note.content])

  function onChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const value = event.target.value
    hasChangeRef.current = true;
    setContent(value)
  }

  return (
    <textarea placeholder="[new note]" value={content} onChange={onChange} id="editor" />
  );
}
