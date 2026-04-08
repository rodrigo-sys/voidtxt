import './styles/App.css'
import { Editor } from './components/Editor';
import Bar from './components/Bar';
import { NoteList } from './components/NoteList';
import { useState } from 'react';
import { useNotes } from './hooks/useNotes';
import { Note, View } from './types';
import { emptyNote } from './constants';
import { invoke } from '@tauri-apps/api/core';
import DeleteDialogProps from './components/DeleteDialog';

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

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  function onDelete() { setShowDeleteDialog(true); }
  async function onConfirmDelete() {
    try {
      await invoke('delete_note', { filename: currentNote.filename })
      setCurrentNote(emptyNote);
      setShowDeleteDialog(false);
      refresh()
    } catch (error) {
      console.error(error)
      alert(error)
    }
  }
  function onCancelDelete() { setShowDeleteDialog(false); }

  return (
    <main className="container">

      <Bar
        onList={onList}
        onDelete={onDelete}
        onNew={onNew}
        deleteDisabled={currentView != 'editor' || !currentNote.filename}
      />

      <DeleteDialogProps
        showDialog={showDeleteDialog} onConfirm={onConfirmDelete}
        onCancel={onCancelDelete}
      />

      {currentView === 'list' && <NoteList notes={notes} onSelect={onSelect} />}
      {currentView === 'editor' && <Editor note={currentNote} onNoteChange={handleNoteChange} />}
    </main>
  );
}

export default App;
