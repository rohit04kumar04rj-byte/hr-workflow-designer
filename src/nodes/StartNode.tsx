import { Handle, Position, type NodeProps } from 'reactflow';
import type { Node } from '../store/useWorkflowStore';

export function StartNode({ data, selected }: NodeProps<Node['data']>) {
  return (
    <div
      className={`w-40 rounded-lg bg-green-500 p-3 text-white shadow-md ${
        selected ? 'ring-2 ring-green-200' : ''
      }`}
    >
      <div className="font-semibold">▶ Start</div>
      <div className="text-sm mt-1">{data.label}</div>
      <Handle type="source" position={Position.Right} className="!bg-green-700" />
    </div>
  );
}
