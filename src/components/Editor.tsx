import { ChangeEvent, useRef, useState } from "react";
import "../styles/Editor.css";
import { invoke } from '@tauri-apps/api/core';

function toKebabCase(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatName(content: string): string {
  const firstLine = content.split("\n")[0]
  const withoutHeader = firstLine.replace(/^#+\s*/, '')
  return toKebabCase(withoutHeader)
}

export function Editor() {
  const [content, setContent] = useState("")
  const filenameRef = useRef("")

  function onChange(event: ChangeEvent<HTMLTextAreaElement>) {
    if (filenameRef.current === "") {
      const timestamp = `${Math.floor(Date.now() / 1000)}`
      filenameRef.current = timestamp
      invoke('create_note', { filename: timestamp })
    }

    const newName = formatName(event.target.value)

    if (newName && newName !== filenameRef.current) {
      invoke('rename_note', { 
        filename: filenameRef.current, 
        newName: newName 
      })
      filenameRef.current = newName
    }

    invoke('save_note', { 
      filename: filenameRef.current, 
      content: event.target.value 
    })
    
    setContent(event.target.value)
  }

  return (
    <textarea
      value={content}
      onChange={onChange}
      id='editor'
    />
  );
}
