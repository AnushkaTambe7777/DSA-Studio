vector<vector<int>> levelOrder(TreeNode* root){
  vector<vector<int>> res; if(!root) return res; queue<TreeNode*> q; q.push(root);
  while(!q.empty()){ int sz=q.size(); vector<int> lvl; for(int i=0;i<sz;i++){ auto n=q.front(); q.pop(); lvl.push_back(n->val); if(n->left) q.push(n->left); if(n->right) q.push(n->right);} res.push_back(lvl); }
  return res;
}
