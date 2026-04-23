import { Handle, Position, type NodeProps } from 'reactflow';
import type { Node } from '../store/useWorkflowStore';

export function ApprovalNode({ data, selected }: NodeProps<Node['data']>) {
  const statusColors = {
    pending: 'bg-gray-400',
    in_progress: 'bg-blue-500',
    completed: 'bg-green-500',
    rejected: 'bg-red-500',
  };

  return (
    <div
      className={`w-48 rounded-lg bg-yellow-500 p-3 text-white shadow-md ${
        selected ? 'ring-2 ring-yellow-200' : ''
      }`}
    >
      <Handle type="target" position={Position.Left} className="!bg-yellow-700" />
      <div className="flex items-center justify-between">
        <span className="font-semibold">✅ Approval</span>
        <span className={`w-3 h-3 rounded-full ${statusColors[data.status as keyof typeof statusColors] || 'bg-gray-400'}`} />
      </div>
      <div className="text-sm mt-1">{data.label}</div>
      {data.assignee && (
        <div className="text-xs mt-1 opacity-80">👤 {data.assignee}</div>
      )}
      <Handle type="source" position={Position.Right} className="!bg-yellow-700" />
    </div>
  );
}
