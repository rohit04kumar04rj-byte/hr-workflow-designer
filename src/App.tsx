import Canvas from './components/Canvas';
import Sidebar from './components/Sidebar';
import NodeFormPanel from './components/NodeFormPanel';

function App() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <Canvas />
      <NodeFormPanel />
    </div>
  );
}

export default App;