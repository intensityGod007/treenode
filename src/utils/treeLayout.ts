export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

export interface LayoutNode {
  id: string;
  label: string;
  x: number;
  y: number;
  children?: TreeNode[];
  hasChildren: boolean;
}

const HORIZONTAL_SPACING = 200;
const VERTICAL_SPACING = 120;

function calculateSubtreeWidth(node: TreeNode, collapsedNodes: Set<string>): number {
  if (!node.children || node.children.length === 0 || collapsedNodes.has(node.id)) {
    return 1;
  }

  let totalWidth = 0;
  for (const child of node.children) {
    totalWidth += calculateSubtreeWidth(child, collapsedNodes);
  }

  return Math.max(1, totalWidth);
}

function layoutTree(
  node: TreeNode,
  depth: number,
  leftOffset: number,
  collapsedNodes: Set<string>
): LayoutNode[] {
  const nodes: LayoutNode[] = [];

  const subtreeWidth = calculateSubtreeWidth(node, collapsedNodes);
  const nodeX = leftOffset + (subtreeWidth * HORIZONTAL_SPACING) / 2;
  const nodeY = depth * VERTICAL_SPACING;

  nodes.push({
    id: node.id,
    label: node.label,
    x: nodeX,
    y: nodeY,
    children: node.children,
    hasChildren: !!node.children && node.children.length > 0,
  });

  if (node.children && node.children.length > 0 && !collapsedNodes.has(node.id)) {
    let currentOffset = leftOffset;

    for (const child of node.children) {
      const childWidth = calculateSubtreeWidth(child, collapsedNodes);
      const childNodes = layoutTree(child, depth + 1, currentOffset, collapsedNodes);
      nodes.push(...childNodes);
      currentOffset += childWidth * HORIZONTAL_SPACING;
    }
  }

  return nodes;
}

export function calculateTreeLayout(
  rootNode: TreeNode,
  collapsedNodes: Set<string>
): LayoutNode[] {
  return layoutTree(rootNode, 0, 0, collapsedNodes);
}
