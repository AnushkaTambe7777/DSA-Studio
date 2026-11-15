import React from 'react';
import type { LLNode } from '../../lib/viz/types';
import LinkedListChain, { type LinkedListKind } from './LinkedListChain';

interface IterationLinkedListProps {
  nodes: LLNode[];
  listType?: LinkedListKind;
  showAddresses?: boolean;
}

const IterationLinkedList: React.FC<IterationLinkedListProps> = ({
  nodes,
  listType = 'singly',
  showAddresses = false,
}) => {
  if (nodes.length === 0) {
    return <span className="text-xs text-slate-500">Empty list</span>;
  }

  return (
    <LinkedListChain nodes={nodes} listType={listType} showAddresses={showAddresses} dense />
  );
};

export default IterationLinkedList;
