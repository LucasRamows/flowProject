import { Handle, Position } from "@xyflow/react";

export default function SquareNode() {
  return (
    <div className="bg-blue-500 text-white w-32 h-32 flex items-center justify-center shadow-lg">
      <Handle type="target" position={Position.Top} className="w-10 h-10 bg-white" />
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-white" />
    </div>
  );
}
