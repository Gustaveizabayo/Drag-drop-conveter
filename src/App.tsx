
import { EditorProvider } from './context/EditorContext';
import { Editor } from './components/Editor';

function App() {
  return (
    <EditorProvider>
      <Editor />
    </EditorProvider>
  );
}

export default App;
