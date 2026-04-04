import './styles/App.css'
import { Editor } from './components/Editor';
import Bar from './components/Bar';
import { NoteList } from './components/NoteList';
import { useState } from 'react';
import { useNotes } from './hooks/useNotes';

function App() {
  const [showList, setShowList] = useState(false)
  const { notes } = useNotes();

  return (
    <main className="container">

      <Bar
        onList={() => { setShowList(v => !v) }}
      />

      {showList ? <NoteList notes={notes}/> : null}

      <Editor note={{filename: '', content: ''}}/>
    </main>
  );
}

export default App;
