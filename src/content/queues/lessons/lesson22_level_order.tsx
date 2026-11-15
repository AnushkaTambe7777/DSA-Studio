import React from 'react';
import AutoSlideDeck from '../../../components/lesson/slides/AutoSlideDeck';
import QueueVizPlayer from '../../../components/viz/QueueVizPlayer';
import { buildLevelOrderSteps } from '../../../lib/viz/queues';
import CodeTabs from '../../../components/CodeTabs';
import { SectionHeading } from '../../../components/lesson/LessonUI';

export const LevelOrderLesson: React.FC = () => (
  <AutoSlideDeck labels={['Visualize', 'BFS on Tree', 'Code']}>
    <QueueVizPlayer title="Binary Tree Level Order Traversal" description="Traverse a binary tree level by level using a queue (BFS), collecting nodes per level." accent="blue" inputKind="tree" initialInput="1, 2, 3, 4, 5, 6, 7" inputLabel="Tree (level array)" buildSteps={buildLevelOrderSteps} />
    <section className="panel rounded-3xl p-5"><SectionHeading kicker="Tree BFS" title="Level order traversal" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{[
        {t:'Initialize',b:'Enqueue root. Process nodes in FIFO order to naturally visit by levels.'},
        {t:'Level batching',b:'Capture current queue size as level size; dequeue that many nodes, record values, enqueue their children.'},
        {t:'Output',b:'Produces list of levels, e.g. [[1],[2,3],[4,5,6,7]].'},
        {t:'Complexity',b:'Time O(n), Space O(n).'},
      ].map(x=>(<div key={x.t} className="panel-muted rounded-2xl p-4"><p className="text-sm font-semibold text-slate-200">{x.t}</p><p className="mt-1 text-xs leading-5 text-slate-400">{x.b}</p></div>))}</div>
    </section>
    <div className="space-y-3"><SectionHeading kicker="Code" title="Level order traversal" /><CodeTabs snippets={{
      cpp: `vector<vector<int>> levelOrder(TreeNode* root){
  vector<vector<int>> res; if(!root) return res; queue<TreeNode*> q; q.push(root);
  while(!q.empty()){ int sz=q.size(); vector<int> lvl; for(int i=0;i<sz;i++){ auto n=q.front(); q.pop(); lvl.push_back(n->val); if(n->left) q.push(n->left); if(n->right) q.push(n->right);} res.push_back(lvl); }
  return res;
}`,
      python: `from collections import deque

def level_order(root):
    if not root: return []
    q=deque([root]); res=[]
    while q:
        lvl=[]
        for _ in range(len(q)):
            n=q.popleft(); lvl.append(n.val)
            if n.left: q.append(n.left)
            if n.right: q.append(n.right)
        res.append(lvl)
    return res`,
      java: `static List<List<Integer>> levelOrder(TreeNode root){
  List<List<Integer>> res=new ArrayList<>(); if(root==null) return res; Queue<TreeNode> q=new ArrayDeque<>(); q.offer(root);
  while(!q.isEmpty()){ int sz=q.size(); List<Integer> lvl=new ArrayList<>(); for(int i=0;i<sz;i++){ TreeNode n=q.poll(); lvl.add(n.val); if(n.left!=null) q.offer(n.left); if(n.right!=null) q.offer(n.right);} res.add(lvl); }
  return res;
}`,
    }} /></div>
  </AutoSlideDeck>
);