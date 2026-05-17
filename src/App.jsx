import { useEffect, useState } from 'react';
import { fetchGraph } from './api/neo4j';
import GraphView from './components/GraphView';
import Sidebar from './components/Sidebar';
import GapPanel from './components/GapPanel';
import ChatPanel from './components/ChatPanel';

export default function App() {
  const [graph, setGraph] = useState({ nodes: [], links: [] });
  const [selectedNode, setSelectedNode] = useState(null);

  useEffect(() => {
    fetchGraph().then(setGraph);
  }, []);

  return (
    <div className="app">
      <Sidebar nodes={graph.nodes} onSelect={setSelectedNode} />

      <div className="main-content">
        <div className="graph-area">
          <GraphView
            data={graph}
            selectedNode={selectedNode}
            onSelect={setSelectedNode}
          />
        </div>

        <div className="right-panel">
          <ChatPanel onSelect={setSelectedNode} nodes={graph.nodes} />
          <GapPanel nodes={graph.nodes} onSelect={setSelectedNode} />
        </div>
      </div>
    </div>
  );
}
