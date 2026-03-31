import './styles/App.css'
import { Editor } from './components/Editor';
import Bar from './components/Bar';

function App() {
  return (
    <main className="container">
      <Bar></Bar>
      <Editor/>
    </main>
  );
}

export default App;
