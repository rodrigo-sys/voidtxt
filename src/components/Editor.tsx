import { ChangeEvent, useRef, useState } from "react";
import "../styles/Editor.css";
import { invoke } from '@tauri-apps/api/core';

export function Editor() {
  const [content, setContent] = useState("")
  const filenameRef = useRef("")

  function onChange(event: ChangeEvent<HTMLTextAreaElement>) {

    if (filenameRef.current === "") {
      const timestamp = `${Math.floor(Date.now() / 1000)}`
      filenameRef.current = timestamp
      invoke('create_note', { filename: timestamp })
    }
    const firstLine = event.target.value.split("\n")[0]
    if (firstLine && firstLine !== filenameRef.current) {
      invoke('rename_note', { 
        filename: filenameRef.current, 
        newName: firstLine 
      })
      filenameRef.current = firstLine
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
