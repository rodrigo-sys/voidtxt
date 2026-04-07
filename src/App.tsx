import './styles/App.css'
import { Editor } from './components/Editor';
import Bar from './components/Bar';
import { NoteList } from './components/NoteList';
import { useState } from 'react';
import { useNotes } from './hooks/useNotes';
import { Note, View } from './types';
import { emptyNote } from './constants';
import { invoke } from '@tauri-apps/api/core';

function App() {
  const [currentView, setCurrentView] = useState<View>('editor');
  const [currentNote, setCurrentNote] = useState<Note>(emptyNote);
  const { notes, refresh, updateNote } = useNotes();

  if (import.meta.env.DEV) {
    (globalThis as any).currentNote = currentNote;
  }

  function onSelect(note: Note) {
    setCurrentNote(note);
    setCurrentView('editor');
  }

  function handleNoteChange(note: Note, oldFilename?: string) {
    if (oldFilename) { setCurrentNote(note) }
    updateNote(note, oldFilename);
  }

  function onList() {
    setCurrentView(currentView === 'list' ? 'editor' : 'list');
  }
  function onNew() {
    setCurrentNote(emptyNote);
    setCurrentView('editor');
  }
  async function onDelete() {
    try {
      await invoke('delete_note', { filename: currentNote.filename })
      setCurrentNote(emptyNote);
      refresh()
    } catch (error) {
      console.error(error)
      alert(error)
    }
  }

  return (
    <main className="container">

      <Bar
        onList={onList}
        onDelete={onDelete}
        onNew={onNew}
        deleteDisabled={currentView != 'editor' || !currentNote.filename}
      />

      {currentView === 'list' && <NoteList notes={notes} onSelect={onSelect} />}
      {currentView === 'editor' && <Editor note={currentNote} onNoteChange={handleNoteChange} />}
    </main>
  );
}

export default App;
