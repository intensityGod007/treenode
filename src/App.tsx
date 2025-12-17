import TreeView from './components/TreeView';
import { sampleTreeData } from './data/sampleTree';

function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      <TreeView data={sampleTreeData} />
    </div>
  );
}

export default App;
