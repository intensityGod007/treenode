import { useCallback, useMemo, useState } from 'react';
import ReactFlow, {
  Background,
  Controls,
  Edge,
  Node,
  ReactFlowProvider,
} from 'reactflow';
import 'reactflow/dist/style.css';
import TreeNode from './TreeNode';
import { TreeNode as TreeNodeType, calculateTreeLayout } from '../utils/treeLayout';

interface TreeViewProps {
  data: TreeNodeType;
}

const nodeTypes = {
  treeNode: TreeNode,
};

function TreeViewComponent({ data }: TreeViewProps) {
  const [collapsedNodes, setCollapsedNodes] = useState<Set<string>>(new Set());

  const toggleNode = useCallback((nodeId: string) => {
    setCollapsedNodes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      return newSet;
    });
  }, []);

  const { nodes, edges } = useMemo(() => {
    const layoutNodes = calculateTreeLayout(data, collapsedNodes);

    const reactFlowNodes: Node[] = layoutNodes.map((node) => ({
      id: node.id,
      type: 'treeNode',
      position: { x: node.x, y: node.y },
      data: {
        label: node.label,
        hasChildren: node.hasChildren,
        isCollapsed: collapsedNodes.has(node.id),
        onToggle: () => toggleNode(node.id),
      },
    }));

    const reactFlowEdges: Edge[] = [];
    layoutNodes.forEach((node) => {
      if (node.children && !collapsedNodes.has(node.id)) {
        node.children.forEach((child) => {
          reactFlowEdges.push({
            id: `${node.id}-${child.id}`,
            source: node.id,
            target: child.id,
            type: 'smoothstep',
            animated: true,
            style: {
              stroke: '#f97316',
              strokeWidth: 2,
            },
          });
        });
      }
    });

    return { nodes: reactFlowNodes, edges: reactFlowEdges };
  }, [data, collapsedNodes, toggleNode]);

  return (
    <div className="w-full h-screen">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.1}
        maxZoom={2}
        defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#1e293b" gap={16} />
        <Controls className="bg-slate-800 border-slate-700" />
      </ReactFlow>
    </div>
  );
}

export default function TreeView(props: TreeViewProps) {
  return (
    <ReactFlowProvider>
      <TreeViewComponent {...props} />
    </ReactFlowProvider>
  );
}
