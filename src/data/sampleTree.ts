import { TreeNode } from '../utils/treeLayout';

export const sampleTreeData: TreeNode = {
  id: 'root',
  label: 'Root',
  children: [
    {
      id: 'child-1',
      label: 'Child 1',
      children: [
        {
          id: 'child-1-1',
          label: 'New Node',
        },
        {
          id: 'child-1-2',
          label: 'New Node',
        },
        {
          id: 'child-1-3',
          label: 'New Node',
        },
      ],
    },
    {
      id: 'child-2',
      label: 'Child 2',
      children: [
        {
          id: 'child-2-1',
          label: 'New Node',
        },
        {
          id: 'child-2-2',
          label: 'New Node',
        },
        {
          id: 'child-2-3',
          label: 'New Node',
        },
      ],
    },
    {
      id: 'child-3',
      label: 'New Node',
      children: [
        {
          id: 'child-3-1',
          label: 'New Node',
        },
      ],
    },
    {
      id: 'child-4',
      label: 'New Node',
    },
    {
      id: 'child-5',
      label: 'New Node',
    },
    {
      id: 'child-6',
      label: 'New Node',
    },
  ],
};
