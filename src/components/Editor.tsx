import { ChangeEvent, useEffect, useRef, useState } from "react";
import "../styles/Editor.css";
import { invoke } from '@tauri-apps/api/core';
import { useDebounce } from '../hooks/useDebounce';
import { formatName } from '../utils';
import { Note } from "../types";

type EditorProps = {
  note: Note
  onNoteCreated?: () => void
}

export function Editor({ note, onNoteCreated }: EditorProps) {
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
      invoke('create_note', { filename: timestamp })
        .then(onNoteCreated)
    }

    const newName = formatName(contentDebounced)
    if (newName && newName !== filenameRef.current) {
      invoke('rename_note', { filename: filenameRef.current, newName })
      filenameRef.current = newName
    }

    invoke('save_note', { filename: filenameRef.current, content: contentDebounced })

  }, [contentDebounced])

  function onChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const value = event.target.value
    hasChangeRef.current = true;
    setContent(value)
  }

  return (
    <textarea placeholder="[new note]" value={content} onChange={onChange} id="editor" />
  );
}
