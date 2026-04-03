import './styles/App.css'
import { Editor } from './components/Editor';
import Bar from './components/Bar';
import { NoteList } from './components/NoteList';
import { useState } from 'react';

function App() {
  const [showList, setShowList] = useState(false)

  return (
    <main className="container">

      <Bar
        onList={() => { setShowList(v => !v) }}
      />

      {showList ? <NoteList /> : null}

      <Editor />
    </main>
  );
}

export default App;
