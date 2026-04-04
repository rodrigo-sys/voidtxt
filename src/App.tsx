import './styles/App.css'
import { Editor } from './components/Editor';
import Bar from './components/Bar';
import { NoteList } from './components/NoteList';
import { useState } from 'react';
import { useNotes } from './hooks/useNotes';
import { Note, View } from './types';
import { emptyNote } from './constants';

function App() {
  const [currentView, setCurrentView] = useState<View>('list');
  const [currentNote, setCurrentNote] = useState<Note>(emptyNote);
  const { notes } = useNotes();

  (globalThis as any).currentNote = currentNote;

  function onSelect(note: Note) {
    setCurrentNote(note);
    setCurrentView('editor');
  }
  function onList() {
    setCurrentView(currentView === 'list' ? 'editor' : 'list');
  }
  function onNew() {
    setCurrentNote(emptyNote);
    setCurrentView('editor');
  }

  return (
    <main className="container">

      <Bar
        onList={onList}
        onDelete={() => { }}
        onNew={onNew}
      />

      {currentView === 'list' && <NoteList notes={notes} onSelect={onSelect} />}
      {currentView === 'editor' && <Editor key={currentNote.filename} note={currentNote} />}
    </main>
  );
}

export default App;
