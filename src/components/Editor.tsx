import { ChangeEvent, useEffect, useRef, useState } from "react";
import "../styles/Editor.css";
import { invoke } from '@tauri-apps/api/core';
import { useDebounce } from '../hooks/useDebounce';
import { formatName } from '../utils';

export function Editor() {
  const [content, setContent] = useState("")
  const contentDebounced = useDebounce(content, 500)
  const filenameRef = useRef("")

  useEffect(() => {
    if (!contentDebounced) return

    if (!filenameRef.current) {
      const timestamp = `${Math.floor(Date.now() / 1000)}`
      filenameRef.current = timestamp
      invoke('create_note', { filename: timestamp })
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
    setContent(value)
  }

  return (
    <textarea value={content} onChange={onChange} id="editor" />
  );
}
