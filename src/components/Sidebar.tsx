import { useWorkflowStore } from '../store/useWorkflowStore';
import type { Node } from '../store/useWorkflowStore';
import { v4 as uuidv4 } from 'uuid';

export default function Sidebar() {
  const { addNode, nodes } = useWorkflowStore();

  const nodeTypes = [
    { type: 'task', label: 'Task', icon: '📋', color: 'bg-blue-500' },
    { type: 'approval', label: 'Approval', icon: '✅', color: 'bg-yellow-500' },
    { type: 'end', label: 'End', icon: '🔴', color: 'bg-red-500' },
  ];

  const handleAddNode = (type: Node['type']) => {
    const newNode: Node = {
      id: `${type}-${uuidv4()}`,
      type,
      position: { x: 100 + nodes.length * 50, y: 100 + nodes.length * 50 },
      data: {
        label: `New ${type}`,
        status: 'pending',
      },
    };
    addNode(newNode);
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4">
      <h2 className="text-lg font-semibold mb-4">Nodes</h2>
      
      <div className="space-y-2">
        {nodeTypes.map((item) => (
          <button
            key={item.type}
            onClick={() => handleAddNode(item.type as Node['type'])}
            className="w-full flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-200"
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-medium text-gray-500 mb-2">Instructions</h3>
        <p className="text-sm text-gray-600">
          Click on a node type above to add it to the canvas. Click on nodes in the canvas to edit them.
        </p>
      </div>
    </div>
  );
}
