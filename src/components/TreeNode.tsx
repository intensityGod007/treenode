import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface TreeNodeProps {
  data: {
    label: string;
    hasChildren: boolean;
    isCollapsed: boolean;
    onToggle: () => void;
  };
}

function TreeNode({ data }: TreeNodeProps) {
  const { label, hasChildren, isCollapsed, onToggle } = data;

  return (
    <div className="relative">
      <Handle type="target" position={Position.Top} className="!bg-orange-500 !w-2 !h-2" />

      <div className="bg-slate-700 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 border-2 border-slate-600 hover:border-orange-500">
        <div className="px-6 py-3 flex items-center gap-2">
          {hasChildren && (
            <button
              onClick={onToggle}
              className="text-orange-500 hover:text-orange-400 transition-colors p-1 hover:bg-slate-600 rounded"
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          )}
          <span className="text-white font-medium text-sm">{label}</span>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-orange-500 !w-2 !h-2"
      />
    </div>
  );
}

export default memo(TreeNode);
