import { useState, useCallback } from "react";
import {
  ReactFlow,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  Background,
  type Node,
  type Edge,
  type FitViewOptions,
  type OnConnect,
  type OnNodesChange,
  type OnEdgesChange,
  type OnNodeDrag,
  type DefaultEdgeOptions,
  BackgroundVariant,
  useReactFlow,
} from "@xyflow/react";
import { useOutletContext } from "react-router-dom";
import CircleNode from "../../flow/CircleNode";
import SquareNode from "../../flow/SquareNode";
import { useDnD } from "../../components/DnDContext";

type DashContext = {
  changed: boolean;
  setChanged: React.Dispatch<React.SetStateAction<boolean>>;
};

const initialNodes: Node[] = [
  { id: "1", data: { label: "Lucas" }, type: "squareNode", position: { x: 5, y: 1 } },
  { id: "2", data: { label: "Luis" }, type: "circleNode", position: { x: 5, y: 200 } },
];

const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2", animated: false },
];

const fitViewOptions: FitViewOptions = { padding: 0.2 };
const defaultEdgeOptions: DefaultEdgeOptions = { animated: true };

const nodeTypes = {
  squareNode: SquareNode,
  circleNode: CircleNode,
};

let id = 0;
const getId = () => `dndnode_${id++}`;

export default function Flow() {
  const { changed, setChanged } = useOutletContext<DashContext>();
  const { setNodes: setChangedNodes } = useOutletContext<{ setNodes: Function }>();
  const { screenToFlowPosition } = useReactFlow();
  const [type] = useDnD();

  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect: OnConnect = useCallback(
    (connection) => setEdges((eds) => addEdge(connection, eds)),
    []
  );

  const onNodeDrag: OnNodeDrag = (_, node) => {
    setChanged(true);
    setChangedNodes(nodes);
  };

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      if (!type) return;

      const position = screenToFlowPosition({ x: event.clientX, y: event.clientY });
      const newNode: Node = { id: getId(), data: { label: `${type} node` }, type, position };

      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, type]
  );

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        nodeTypes={nodeTypes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeDrag={onNodeDrag}
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
        fitViewOptions={fitViewOptions}
        defaultEdgeOptions={defaultEdgeOptions}
      >
        <Background variant={BackgroundVariant.Dots} />
      </ReactFlow>
    </div>
  );
}
