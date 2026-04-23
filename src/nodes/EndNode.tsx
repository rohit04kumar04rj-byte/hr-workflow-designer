import { Handle, Position, type NodeProps } from 'reactflow';
import type { Node } from '../store/useWorkflowStore';

export function EndNode({ data, selected }: NodeProps<Node['data']>) {
  return (
    <div
      className={`w-40 rounded-lg bg-red-500 p-3 text-white shadow-md ${
        selected ? 'ring-2 ring-red-200' : ''
      }`}
    >
      <Handle type="target" position={Position.Left} className="!bg-red-700" />
      <div className="font-semibold">■ End</div>
      <div className="text-sm mt-1">{data.label}</div>
    </div>
  );
}
