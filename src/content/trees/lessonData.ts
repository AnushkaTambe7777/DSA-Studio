import type { TreeAlgorithmId } from '../../lib/viz/trees/types';

export type TreeLessonLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface TreeLessonData {
  id: string;
  number: number;
  title: string;
  summary: string;
  level: TreeLessonLevel;
  duration: string;
  algorithmId: TreeAlgorithmId;
  initialInput?: string;
  initialTarget?: string;
  initialSource?: string;
  initialDestination?: string;
  description: string;
  note: string;
  objectives: string[];
  ideas: { title: string; body: string }[];
  complexity: { time: string; space: string; why: string };
  steps: { title: string; detail: string }[];
  mistakes: string[];
  takeaways: string[];
  code: { cpp: string; python: string; java: string };
  codeNote: string;
}

export const treeLessonData: TreeLessonData[] = [
  {
    id: 'introduction',
    number: 1,
    title: 'Introduction to Trees',
    summary: 'Roots, parents, children, leaves, subtrees, and why hierarchical data matters.',
    level: 'Beginner',
    duration: '6 min',
    algorithmId: 'tree-intro',
    description: 'A tree is a connected, acyclic structure with one distinguished root. Explore how parent-child links create hierarchy rather than a flat sequence.',
    note: 'A tree with n nodes always has exactly n - 1 edges. Every node except the root has exactly one parent.',
    objectives: [
      'Identify the root, parent, child, sibling, and leaf of a tree.',
      'Explain why a tree cannot contain a cycle.',
      'Recognize hierarchical data such as folders, HTML, and family trees.',
      'Read a level-order tree representation.',
    ],
    ideas: [
      { title: 'One root, many branches', body: 'The root is the only node without a parent. Following child links from the root reaches every node exactly once.' },
      { title: 'Subtrees', body: 'Every node is the root of its own subtree. This recursive structure is why almost every tree algorithm is naturally recursive.' },
      { title: 'Trees are not lists', body: 'A list has one next pointer. A tree node can have multiple children, so one decision can branch into several independent subproblems.' },
    ],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'A full traversal touches each node once and uses call-stack space proportional to the height h.' },
    steps: [
      { title: 'Find the root', detail: 'The top node 8 has no incoming edge. It is the entry point for every traversal.' },
      { title: 'Read parent-child links', detail: '8 is the parent of 4 and 12. Those nodes are siblings because they share a parent.' },
      { title: 'Identify leaves', detail: '2, 6, 10, and 14 have no children, so they are leaves.' },
      { title: 'Split into subtrees', detail: 'The left subtree rooted at 4 and the right subtree rooted at 12 are independent trees.' },
    ],
    mistakes: ['Calling every node with children a root.', 'Counting n edges instead of n - 1.', 'Forgetting that an empty tree is still a valid tree.'],
    takeaways: ['Trees model hierarchy, not sequence.', 'Root-to-node paths are unique in a tree.', 'Subtrees make divide-and-conquer natural.'],
    code: {
      cpp: `struct Node {
  int value;
  Node* left = nullptr;
  Node* right = nullptr;
  explicit Node(int v) : value(v) {}
};

int main() {
  Node* root = new Node(8);
  root->left = new Node(4);
  root->right = new Node(12);
  cout << root->value << " has children "
       << root->left->value << " and " << root->right->value;
}`,
      python: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

root = Node(8)
root.left = Node(4)
root.right = Node(12)
print(root.value, "has children", root.left.value, root.right.value)`,
      java: `class Node {
  int value;
  Node left, right;
  Node(int value) { this.value = value; }
}

public class Main {
  public static void main(String[] args) {
    Node root = new Node(8);
    root.left = new Node(4);
    root.right = new Node(12);
    System.out.println(root.value + " has children " + root.left.value + ", " + root.right.value);
  }
}`,
    },
    codeNote: 'A node object stores a value plus references to its children. The root reference is the only handle needed.',
  },
  {
    id: 'terminology-properties',
    number: 2,
    title: 'Tree Terminology and Properties',
    summary: 'Depth, height, degree, ancestors, descendants, and the subtree rooted at a node.',
    level: 'Beginner',
    duration: '7 min',
    algorithmId: 'tree-terminology',
    description: 'Precise vocabulary prevents off-by-one errors. Learn how depth counts downward from the root while height counts upward from leaves.',
    note: 'Depth of the root is 0 and height of a leaf is 0. The height of a tree is the maximum depth of any node.',
    objectives: [
      'Compute depth and height for every node.',
      'Distinguish degree, level, and height.',
      'Use ancestor, descendant, and sibling correctly.',
      'Relate node count to height in balanced and skewed trees.',
    ],
    ideas: [
      { title: 'Depth and height', body: 'Depth measures edges from the root down to a node. Height measures the longest downward path from a node to a leaf.' },
      { title: 'Degree', body: 'Degree is the number of children. In a binary tree every node has degree 0, 1, or 2.' },
      { title: 'Ancestors and descendants', body: 'Ancestors lie on the path to the root; descendants lie in the subtree below a node.' },
    ],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'Each node is visited once; recursion depth follows the tree height.' },
    steps: [
      { title: 'Label depths', detail: 'Root 8 has depth 0. Nodes 4 and 12 have depth 1. Leaves sit at depth 2.' },
      { title: 'Measure heights', detail: 'Leaf height is 0. Node 4 has height 1 because its deepest child is at distance 1.' },
      { title: 'Count degrees', detail: '8 has degree 2, 4 and 12 also have degree 2, and each leaf has degree 0.' },
      { title: 'Compare with skew', detail: 'A balanced tree of 7 nodes has height 2, while a 7-node skew tree has height 6.' },
    ],
    mistakes: ['Starting root depth at 1 when the convention expects 0.', 'Confusing height of a node with depth of that node.', 'Treating the tree height as a node count.'],
    takeaways: ['Depth counts down from the root.', 'Height counts down to the deepest leaf.', 'Height controls recursion space.'],
    code: {
      cpp: `int depth(Node* root, int key, int d = 0) {
  if (!root) return -1;
  if (root->value == key) return d;
  int left = depth(root->left, key, d + 1);
  return left != -1 ? left : depth(root->right, key, d + 1);
}

int height(Node* root) {
  if (!root) return -1;
  return 1 + max(height(root->left), height(root->right));
}`,
      python: `def depth(node, key, d=0):
    if node is None:
        return -1
    if node.value == key:
        return d
    found = depth(node.left, key, d + 1)
    return found if found != -1 else depth(node.right, key, d + 1)

def height(node):
    if node is None:
        return -1
    return 1 + max(height(node.left), height(node.right))`,
      java: `static int depth(Node node, int key, int d) {
  if (node == null) return -1;
  if (node.value == key) return d;
  int left = depth(node.left, key, d + 1);
  return left != -1 ? left : depth(node.right, key, d + 1);
}

static int height(Node node) {
  if (node == null) return -1;
  return 1 + Math.max(height(node.left), height(node.right));
}`,
    },
    codeNote: 'Returning -1 for an empty tree makes leaf height 0 and keeps the arithmetic consistent.',
  },
  {
    id: 'types-of-trees',
    number: 3,
    title: 'Types of Trees',
    summary: 'General, binary, full, complete, perfect, balanced, and skewed trees.',
    level: 'Beginner',
    duration: '7 min',
    algorithmId: 'tree-types',
    description: 'Tree families impose different shape constraints. Those constraints decide whether array storage is compact and whether height stays logarithmic.',
    note: 'A heap is a complete binary tree: every level is full except possibly the last, which fills left to right.',
    objectives: [
      'Classify a tree as full, complete, perfect, or skewed.',
      'Explain why completeness enables array storage.',
      'Relate balance to height and operation cost.',
      'Recognize an invalid binary tree shape.',
    ],
    ideas: [
      { title: 'Full vs complete', body: 'A full binary tree gives every node zero or two children. A complete tree fills levels left to right.' },
      { title: 'Perfect trees', body: 'A perfect binary tree has all leaves at the same depth and exactly 2^(h+1) - 1 nodes.' },
      { title: 'Balance', body: 'A balanced tree keeps subtree heights close, guaranteeing O(log n) depth for search and update.' },
    ],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'Checking shape requires a traversal of every node; the call stack follows height.' },
    steps: [
      { title: 'Check children', detail: 'The default tree is complete and full: every node has either zero or two children.' },
      { title: 'Check level filling', detail: 'No gap appears before a node on the last level, so the tree is complete.' },
      { title: 'Check perfectness', detail: 'All leaves 4, 5, 6, and 7 are at the same depth, so this tree is perfect.' },
      { title: 'Break completeness', detail: 'Remove a middle node and the left-to-right filling rule fails.' },
    ],
    mistakes: ['Treating full and complete as synonyms.', 'Assuming any binary tree is balanced.', 'Using a perfect-tree formula for an arbitrary tree.'],
    takeaways: ['Complete trees are array-friendly.', 'Perfect trees are a strict special case.', 'Skew trees degrade to list behavior.'],
    code: {
      cpp: `bool isFull(Node* root) {
  if (!root) return true;
  if (!root->left && !root->right) return true;
  if (!root->left || !root->right) return false;
  return isFull(root->left) && isFull(root->right);
}

int countNodes(Node* root) {
  return root ? 1 + countNodes(root->left) + countNodes(root->right) : 0;
}

bool isPerfect(Node* root, int depth = 0, int leafDepth = -1) {
  if (!root) return true;
  if (!root->left && !root->right) {
    if (leafDepth == -1) leafDepth = depth;
    return depth == leafDepth;
  }
  return isPerfect(root->left, depth + 1, leafDepth) &&
         isPerfect(root->right, depth + 1, leafDepth);
}`,
      python: `def is_full(node):
    if node is None:
        return True
    if node.left is None and node.right is None:
        return True
    if node.left is None or node.right is None:
        return False
    return is_full(node.left) and is_full(node.right)

def count_nodes(node):
    return 0 if node is None else 1 + count_nodes(node.left) + count_nodes(node.right)`,
      java: `static boolean isFull(Node node) {
  if (node == null) return true;
  if (node.left == null && node.right == null) return true;
  if (node.left == null || node.right == null) return false;
  return isFull(node.left) && isFull(node.right);
}

static int countNodes(Node node) {
  return node == null ? 0 : 1 + countNodes(node.left) + countNodes(node.right);
}`,
    },
    codeNote: 'Shape checks are simple recursive predicates. Completeness needs level order or an index-based traversal.',
  },
  {
    id: 'binary-properties',
    number: 4,
    title: 'Binary Trees and Properties',
    summary: 'At most two children, level capacity, height bounds, and full binary trees.',
    level: 'Beginner',
    duration: '7 min',
    algorithmId: 'binary-properties',
    description: 'Binary trees trade generality for fast indexing. Learn the level-capacity formula and how height bounds operation counts.',
    note: 'Level k holds at most 2^k nodes. A binary tree of height h has at most 2^(h+1) - 1 nodes.',
    objectives: [
      'Apply the level-capacity and total-node formulas.',
      'Compute minimum and maximum height for n nodes.',
      'Identify full and complete binary trees.',
      'Explain the cost difference between balanced and skew trees.',
    ],
    ideas: [
      { title: 'Two child slots', body: 'Each node exposes a left and right slot. Missing slots are null and still consume conceptual structure in array storage.' },
      { title: 'Level capacity', body: 'Level 0 has 1 possible node, level 1 has 2, level 2 has 4, and so on. Capacity doubles every level.' },
      { title: 'Height bounds', body: 'Minimum height is floor(log2 n); maximum height is n - 1 for a skew tree. Balance is therefore critical.' },
    ],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'Counting and height require visiting all nodes; space follows recursion depth.' },
    steps: [
      { title: 'Count level slots', detail: 'A perfect tree of height 2 has 1 + 2 + 4 = 7 nodes.' },
      { title: 'Check the formula', detail: '2^(2+1) - 1 = 7 matches the actual node count.' },
      { title: 'Compare heights', detail: 'Seven nodes can form height 2 when perfect, but height 6 when completely skew.' },
      { title: 'Read array indexes', detail: 'Index i has children 2i + 1 and 2i + 2 and parent floor((i - 1) / 2).' },
    ],
    mistakes: ['Forgetting that level numbering starts at 0.', 'Using 2^h - 1 instead of 2^(h+1) - 1.', 'Assuming n nodes always means height O(log n).'],
    takeaways: ['Capacity doubles each level.', 'Balanced height is logarithmic.', 'Skew height is linear.'],
    code: {
      cpp: `int maxNodesAtLevel(int level) {
  return 1 << level;
}

int maxNodesInTree(int height) {
  return (1 << (height + 1)) - 1;
}

int minHeight(int n) {
  return n == 0 ? -1 : (int)floor(log2(n));
}

int maxHeight(int n) {
  return n - 1;
}`,
      python: `import math

def max_nodes_at_level(level):
    return 1 << level

def max_nodes_in_tree(height):
    return (1 << (height + 1)) - 1

def min_height(n):
    return -1 if n == 0 else math.floor(math.log2(n))

def max_height(n):
    return n - 1`,
      java: `static int maxNodesAtLevel(int level) {
  return 1 << level;
}

static int maxNodesInTree(int height) {
  return (1 << (height + 1)) - 1;
}

static int minHeight(int n) {
  return n == 0 ? -1 : (int) (Math.log(n) / Math.log(2));
}

static int maxHeight(int n) {
  return n - 1;
}`,
    },
    codeNote: 'These formulas assume a perfectly packed tree; arbitrary binary trees can use far fewer nodes per level.',
  },
  {
    id: 'representation-memory',
    number: 5,
    title: 'Tree Representation and Memory',
    summary: 'Node objects, pointers, and level-order array representation of binary trees.',
    level: 'Beginner',
    duration: '7 min',
    algorithmId: 'tree-representation',
    description: 'Trees can live in linked node objects or in arrays. Compare pointer flexibility with array locality and index arithmetic.',
    note: 'Level-order arrays suit complete trees. Sparse trees waste many null slots and are better represented with node objects.',
    objectives: [
      'Represent a tree with node objects and child pointers.',
      'Map a complete tree to a level-order array.',
      'Derive child and parent indexes.',
      'Choose between linked and array representations.',
    ],
    ideas: [
      { title: 'Linked representation', body: 'Each node owns a value and references to its children. Memory follows the actual shape of the tree.' },
      { title: 'Array representation', body: 'A complete tree maps node i to children 2i + 1 and 2i + 2. Index arithmetic replaces pointers.' },
      { title: 'Trade-offs', body: 'Arrays have better locality and no pointer overhead, but waste space when the tree is sparse.' },
    ],
    complexity: { time: 'O(n)', space: 'O(n)', why: 'Both representations store one value per node plus O(n) links or array slots.' },
    steps: [
      { title: 'Index the tree', detail: 'Level order gives 8 at index 0, 4 at index 1, and 12 at index 2.' },
      { title: 'Derive children', detail: 'Node 1 has children at indexes 3 and 4; node 2 has children at 5 and 6.' },
      { title: 'Derive parent', detail: 'The parent of index 5 or 6 is floor((5 - 1) / 2) = 2.' },
      { title: 'Handle gaps', detail: 'A missing child still occupies an array slot as null, which is why skew trees waste space.' },
    ],
    mistakes: ['Using 2i and 2i + 1 with zero-based indexes.', 'Forgetting null placeholders in sparse arrays.', 'Assuming array storage speeds up inorder traversal.'],
    takeaways: ['Index arithmetic replaces pointers in complete trees.', 'Sparse arrays waste memory.', 'Linked nodes reflect arbitrary shapes.'],
    code: {
      cpp: `vector<int> toArray(Node* root) {
  vector<int> out;
  queue<Node*> q;
  if (root) q.push(root);
  while (!q.empty()) {
    Node* n = q.front(); q.pop();
    if (!n) { out.push_back(INT_MIN); continue; }
    out.push_back(n->value);
    q.push(n->left);
    q.push(n->right);
  }
  while (!out.empty() && out.back() == INT_MIN) out.pop_back();
  return out;
}`,
      python: `from collections import deque

def to_array(root):
    out = []
    q = deque([root] if root else [])
    while q:
        node = q.popleft()
        if node is None:
            out.append(None)
            continue
        out.append(node.value)
        q.append(node.left)
        q.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out`,
      java: `static List<Integer> toArray(Node root) {
  List<Integer> out = new ArrayList<>();
  Queue<Node> q = new LinkedList<>();
  if (root != null) q.add(root);
  while (!q.isEmpty()) {
    Node node = q.poll();
    if (node == null) { out.add(null); continue; }
    out.add(node.value);
    q.add(node.left);
    q.add(node.right);
  }
  while (!out.isEmpty() && out.get(out.size() - 1) == null) out.remove(out.size() - 1);
  return out;
}`,
    },
    codeNote: 'Level-order serialization writes null placeholders so the original shape can be reconstructed.',
  },
  {
    id: 'binary-tree-implementation',
    number: 6,
    title: 'Binary Tree Implementation',
    summary: 'Allocate nodes, link left/right children, and maintain a complete tree.',
    level: 'Intermediate',
    duration: '8 min',
    algorithmId: 'binary-implementation',
    initialInput: '8, 4, 12, 2, 6',
    initialTarget: '10',
    description: 'Build a binary tree from level-order values. Watch how each new node attaches to the first available child slot.',
    note: 'Building from level order is a breadth-first operation: attach to the first node with a free child.',
    objectives: [
      'Insert nodes while preserving level-order shape.',
      'Locate the first available parent with a queue.',
      'Maintain a root reference correctly.',
      'Recognize when insertion changes tree height.',
    ],
    ideas: [
      { title: 'Queue-guided insertion', body: 'Keep nodes in a queue. The front node receives a new left child, then a new right child, before it leaves the queue.' },
      { title: 'Complete-tree priority', body: 'Filling left to right keeps the tree complete, which is essential for heaps and array representation.' },
      { title: 'Height changes', body: 'A new node only increases height when it fills the last slot of the deepest level.' },
    ],
    complexity: { time: 'O(n)', space: 'O(n)', why: 'Inserting into a complete tree scans level order in the worst case; the queue holds one level.' },
    steps: [
      { title: 'Start at the root', detail: 'The first value becomes the root with both child slots empty.' },
      { title: 'Fill left first', detail: 'The next value attaches as the root left child before any right child is created.' },
      { title: 'Fill right second', detail: 'Once the left slot exists, the next value becomes the right child.' },
      { title: 'Move down a level', detail: 'After both root slots are full, insertion continues with the next queued parent.' },
    ],
    mistakes: ['Attaching a right child before the left child exists.', 'Losing the root reference after reallocation.', 'Assuming insertion always lands on the last level.'],
    takeaways: ['Complete insertion uses a queue.', 'Left slots fill before right slots.', 'Array indexes encode the same insertion order.'],
    code: {
      cpp: `void insertComplete(Node* root, int value) {
  if (!root) return;
  queue<Node*> q;
  q.push(root);
  while (!q.empty()) {
    Node* cur = q.front(); q.pop();
    if (!cur->left) { cur->left = new Node(value); return; }
    q.push(cur->left);
    if (!cur->right) { cur->right = new Node(value); return; }
    q.push(cur->right);
  }
}`,
      python: `from collections import deque

def insert_complete(root, value):
    if root is None:
        return Node(value)
    q = deque([root])
    while q:
        node = q.popleft()
        if node.left is None:
            node.left = Node(value)
            return root
        q.append(node.left)
        if node.right is None:
            node.right = Node(value)
            return root
        q.append(node.right)
    return root`,
      java: `static void insertComplete(Node root, int value) {
  Queue<Node> q = new LinkedList<>();
  q.add(root);
  while (!q.isEmpty()) {
    Node cur = q.poll();
    if (cur.left == null) { cur.left = new Node(value); return; }
    q.add(cur.left);
    if (cur.right == null) { cur.right = new Node(value); return; }
    q.add(cur.right);
  }
}`,
    },
    codeNote: 'The queue frontier identifies the first parent with an empty child slot, preserving completeness.',
  },
  {
    id: 'inorder-traversal',
    number: 7,
    title: 'Inorder Traversal',
    summary: 'Left subtree, node, right subtree: the traversal that visits BST keys in order.',
    level: 'Intermediate',
    duration: '8 min',
    algorithmId: 'inorder',
    description: 'Follow the recursion left as far as possible, visit the node, then explore right. On a BST this produces sorted output.',
    note: 'Inorder traversal of a valid binary search tree is strictly increasing.',
    objectives: [
      'Trace recursive inorder traversal.',
      'Implement inorder iteratively with an explicit stack.',
      'Use inorder output to validate a BST.',
      'Explain why recursion space is O(h).',
    ],
    ideas: [
      { title: 'Left, node, right', body: 'The node is visited between its subtrees. This ordering is what makes BST output sorted.' },
      { title: 'Recursion as a stack', body: 'Each call pauses after descending left and resumes to print the node and descend right.' },
      { title: 'Iterative form', body: 'An explicit stack stores the ancestors whose left subtrees are being explored.' },
    ],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'Every node is visited once; recursion or stack depth equals the tree height.' },
    steps: [
      { title: 'Descend left', detail: 'From 8, keep moving left through 4 to 2. No left child remains, so 2 is visited first.' },
      { title: 'Visit and turn right', detail: 'After 2, return to 4, visit it, then visit its right subtree at 6.' },
      { title: 'Visit the root', detail: 'Only after the whole left subtree is finished is root 8 visited.' },
      { title: 'Finish the right side', detail: 'The same left-node-right rule visits 10, 12, then 14.' },
    ],
    mistakes: ['Visiting the node before the left subtree.', 'Dropping the stack after a leaf.', 'Claiming space is O(1) in the recursive form.'],
    takeaways: ['Inorder is left-node-right.', 'BST inorder is sorted.', 'Iterative inorder uses an explicit ancestor stack.'],
    code: {
      cpp: `void inorder(Node* root) {
  if (!root) return;
  inorder(root->left);
  cout << root->value << ' ';
  inorder(root->right);
}

vector<int> inorderIterative(Node* root) {
  vector<int> out;
  stack<Node*> st;
  Node* cur = root;
  while (cur || !st.empty()) {
    while (cur) { st.push(cur); cur = cur->left; }
    cur = st.top(); st.pop();
    out.push_back(cur->value);
    cur = cur->right;
  }
  return out;
}`,
      python: `def inorder(node, out=None):
    if out is None:
        out = []
    if node is None:
        return out
    inorder(node.left, out)
    out.append(node.value)
    inorder(node.right, out)
    return out

def inorder_iterative(root):
    out, stack, cur = [], [], root
    while cur or stack:
        while cur:
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        out.append(cur.value)
        cur = cur.right
    return out`,
      java: `static void inorder(Node node, List<Integer> out) {
  if (node == null) return;
  inorder(node.left, out);
  out.add(node.value);
  inorder(node.right, out);
}

static List<Integer> inorderIterative(Node root) {
  List<Integer> out = new ArrayList<>();
  Deque<Node> stack = new ArrayDeque<>();
  Node cur = root;
  while (cur != null || !stack.isEmpty()) {
    while (cur != null) { stack.push(cur); cur = cur.left; }
    cur = stack.pop();
    out.add(cur.value);
    cur = cur.right;
  }
  return out;
}`,
    },
    codeNote: 'Both versions follow the same invariant: do not visit a node until its complete left subtree is finished.',
  },
  {
    id: 'preorder-postorder',
    number: 8,
    title: 'Preorder and Postorder Traversal',
    summary: 'Root-first and children-first traversals for copying, serialization, and evaluation.',
    level: 'Intermediate',
    duration: '8 min',
    algorithmId: 'preorder-postorder',
    description: 'Preorder visits a node before its subtrees; postorder visits it afterwards. Their orders reveal different structural information.',
    note: 'Preorder is root-left-right. Postorder is left-right-root. Combined with inorder, either can reconstruct a binary tree.',
    objectives: [
      'Trace preorder and postorder traversal.',
      'Choose a traversal for copying, deleting, or evaluation.',
      'Reconstruct a tree from traversal pairs.',
      'Explain why postorder is natural for freeing memory.',
    ],
    ideas: [
      { title: 'Preorder', body: 'Record a node before descending. The root comes first, making preorder useful for serialization and cloning.' },
      { title: 'Postorder', body: 'Record a node after both subtrees. Children are processed before parents, which suits evaluation and deletion.' },
      { title: 'Reconstruction', body: 'Preorder finds the root; inorder splits left and right subtrees. The process then repeats recursively.' },
    ],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'Each traversal visits every node once with stack depth bounded by height.' },
    steps: [
      { title: 'Record the root early', detail: 'Preorder starts with 8 before any descendant.' },
      { title: 'Explore left first', detail: 'Then 4, 2, and 6 appear in root-left-right order.' },
      { title: 'For postorder, descend fully', detail: 'Postorder reaches leaf 2 before recording its parent 4.' },
      { title: 'Finish at the root', detail: 'The root 8 is the final postorder value because both subtrees complete first.' },
    ],
    mistakes: ['Mixing preorder root placement with inorder placement.', 'Using postorder for a prefix expression.', 'Forgetting to record the node after both children in postorder.'],
    takeaways: ['Preorder: root, left, right.', 'Postorder: left, right, root.', 'Traversal order encodes when work happens.'],
    code: {
      cpp: `void preorder(Node* root, vector<int>& out) {
  if (!root) return;
  out.push_back(root->value);
  preorder(root->left, out);
  preorder(root->right, out);
}

void postorder(Node* root, vector<int>& out) {
  if (!root) return;
  postorder(root->left, out);
  postorder(root->right, out);
  out.push_back(root->value);
}`,
      python: `def preorder(node, out=None):
    if out is None: out = []
    if node is None: return out
    out.append(node.value)
    preorder(node.left, out)
    preorder(node.right, out)
    return out

def postorder(node, out=None):
    if out is None: out = []
    if node is None: return out
    postorder(node.left, out)
    postorder(node.right, out)
    out.append(node.value)
    return out`,
      java: `static void preorder(Node node, List<Integer> out) {
  if (node == null) return;
  out.add(node.value);
  preorder(node.left, out);
  preorder(node.right, out);
}

static void postorder(Node node, List<Integer> out) {
  if (node == null) return;
  postorder(node.left, out);
  postorder(node.right, out);
  out.add(node.value);
}`,
    },
    codeNote: 'Only the position of the visit changes. The recursion skeleton is identical.',
  },
  {
    id: 'level-order',
    number: 9,
    title: 'Level Order Traversal',
    summary: 'Breadth-first traversal with a queue, visiting one tree level at a time.',
    level: 'Intermediate',
    duration: '8 min',
    algorithmId: 'level-order',
    description: 'A queue explores the tree breadth first. Track level sizes to print each row separately or compute level averages.',
    note: 'Level order is breadth-first search on a tree. It naturally supports complete-tree insertion and serialization.',
    objectives: [
      'Trace breadth-first traversal with a queue.',
      'Separate output rows using level sizes.',
      'Compute height using level counts.',
      'Explain why DFS and BFS use different auxiliary structures.',
    ],
    ideas: [
      { title: 'Queue discipline', body: 'Remove from the front and append children at the back. This processes all nodes of depth d before depth d + 1.' },
      { title: 'Level boundaries', body: 'Record the queue size at the start of each round. Process exactly that many nodes to finish one level.' },
      { title: 'Applications', body: 'Level order serializes complete trees, finds minimum depth, and powers heap array layout.' },
    ],
    complexity: { time: 'O(n)', space: 'O(w)', why: 'Each node enters the queue once; the queue holds at most one level of width w.' },
    steps: [
      { title: 'Queue the root', detail: 'The queue starts with 8.' },
      { title: 'Process a level', detail: 'Remove 8, append 4 and 12. The queue now contains exactly the next level.' },
      { title: 'Expand children', detail: 'Remove 4 and 12, appending 2, 6, 10, and 14 in left-to-right order.' },
      { title: 'Record rows', detail: 'Levels become [8], [4, 12], and [2, 6, 10, 14].' },
    ],
    mistakes: ['Using a stack and calling it BFS.', 'Forgetting to capture the level size before the loop.', 'Appending children in right-to-left order.'],
    takeaways: ['BFS uses a queue.', 'Level size separates rows.', 'Queue width controls space.'],
    code: {
      cpp: `vector<vector<int>> levelOrder(Node* root) {
  vector<vector<int>> levels;
  if (!root) return levels;
  queue<Node*> q;
  q.push(root);
  while (!q.empty()) {
    int size = q.size();
    vector<int> level;
    for (int i = 0; i < size; i++) {
      Node* cur = q.front(); q.pop();
      level.push_back(cur->value);
      if (cur->left) q.push(cur->left);
      if (cur->right) q.push(cur->right);
    }
    levels.push_back(level);
  }
  return levels;
}`,
      python: `from collections import deque

def level_order(root):
    if root is None:
        return []
    levels, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.value)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        levels.append(level)
    return levels`,
      java: `static List<List<Integer>> levelOrder(Node root) {
  List<List<Integer>> levels = new ArrayList<>();
  if (root == null) return levels;
  Queue<Node> q = new LinkedList<>();
  q.add(root);
  while (!q.isEmpty()) {
    int size = q.size();
    List<Integer> level = new ArrayList<>();
    for (int i = 0; i < size; i++) {
      Node cur = q.poll();
      level.add(cur.value);
      if (cur.left != null) q.add(cur.left);
      if (cur.right != null) q.add(cur.right);
    }
    levels.add(level);
  }
  return levels;
}`,
    },
    codeNote: 'Capturing q.size() before the inner loop is the key to keeping levels separate.',
  },
  {
    id: 'height-depth-counting',
    number: 10,
    title: 'Height, Depth, Size, and Leaves',
    summary: 'Compute tree height, node count, leaf count, internal nodes, and degree.',
    level: 'Intermediate',
    duration: '8 min',
    algorithmId: 'tree-statistics',
    description: 'Most tree statistics are postorder recurrences: solve both subtrees, then combine their answers at the parent.',
    note: 'Number of leaves equals number of full nodes plus one in any non-empty full binary tree.',
    objectives: [
      'Compute size, height, and leaf count in one traversal.',
      'Distinguish leaf, internal, and full nodes.',
      'Use postorder recurrence thinking.',
      'Relate height and node count.',
    ],
    ideas: [
      { title: 'Postorder aggregation', body: 'A node needs child results before it can compute its own. This is why statistics use postorder.' },
      { title: 'Leaf predicate', body: 'A node is a leaf exactly when both children are absent.' },
      { title: 'Internal nodes', body: 'Internal count is total nodes minus leaves; full nodes have exactly two children.' },
    ],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'One traversal can accumulate all counts; recursion depth follows height.' },
    steps: [
      { title: 'Count leaves', detail: 'Nodes 2, 6, 10, and 14 have no children, giving four leaves.' },
      { title: 'Count internal nodes', detail: '8, 4, and 12 each have at least one child, giving three internal nodes.' },
      { title: 'Compute height', detail: 'The deepest leaf is at depth 2, so tree height is 2.' },
      { title: 'Cross-check', detail: 'Total nodes 7 equals leaves 4 plus internal nodes 3.' },
    ],
    mistakes: ['Counting the root as a leaf in a one-node tree? It is indeed a leaf.', 'Returning 0 for the height of a leaf instead of using empty height -1 consistently.', 'Recounting nodes in separate traversals when one pass suffices.'],
    takeaways: ['Postorder combines child results.', 'Leaves satisfy degree 0.', 'One traversal can gather many statistics.'],
    code: {
      cpp: `struct Stats { int size, height, leaves; };

Stats analyze(Node* root) {
  if (!root) return {0, -1, 0};
  Stats left = analyze(root->left);
  Stats right = analyze(root->right);
  return {
    1 + left.size + right.size,
    1 + max(left.height, right.height),
    left.leaves + right.leaves + (!root->left && !root->right ? 1 : 0)
  };
}`,
      python: `def analyze(node):
    if node is None:
        return {"size": 0, "height": -1, "leaves": 0}
    left = analyze(node.left)
    right = analyze(node.right)
    return {
        "size": 1 + left["size"] + right["size"],
        "height": 1 + max(left["height"], right["height"]),
        "leaves": left["leaves"] + right["leaves"] + (node.left is None and node.right is None),
    }`,
      java: `record Stats(int size, int height, int leaves) {}

static Stats analyze(Node node) {
  if (node == null) return new Stats(0, -1, 0);
  Stats left = analyze(node.left);
  Stats right = analyze(node.right);
  int leaves = left.leaves() + right.leaves() + (node.left == null && node.right == null ? 1 : 0);
  return new Stats(1 + left.size() + right.size(), 1 + Math.max(left.height(), right.height()), leaves);
}`,
    },
    codeNote: 'Returning a small statistics record avoids repeated traversals and keeps all counts consistent.',
  },
  {
    id: 'bst-fundamentals',
    number: 11,
    title: 'Binary Search Tree Fundamentals',
    summary: 'The ordering invariant that makes search, insertion, and deletion efficient.',
    level: 'Intermediate',
    duration: '8 min',
    algorithmId: 'bst-intro',
    description: 'In a BST every left descendant is smaller and every right descendant is larger. The invariant enables binary search on a tree.',
    note: 'The BST invariant applies to entire subtrees, not just immediate children.',
    objectives: [
      'State the BST ordering invariant.',
      'Trace a search using comparisons.',
      'Explain why inorder output is sorted.',
      'Recognize a tree that violates the invariant.',
    ],
    ideas: [
      { title: 'Ordering invariant', body: 'For every node, all keys in the left subtree are smaller and all keys in the right subtree are larger.' },
      { title: 'Search by elimination', body: 'Each comparison discards one entire subtree, so a balanced BST searches in O(log n).' },
      { title: 'Inorder equals sorted', body: 'Visiting left subtree, node, then right subtree yields keys in ascending order.' },
    ],
    complexity: { time: 'O(h)', space: 'O(1)', why: 'Search follows one root-to-leaf path; height h is O(log n) when balanced.' },
    steps: [
      { title: 'Start at the root', detail: 'Compare the target with 8. Smaller targets must be in the left subtree.' },
      { title: 'Discard half', detail: 'Comparing with 4 or 12 discards the subtree on the other side of the comparison.' },
      { title: 'Reach a key', detail: 'A matching node completes the search; a null child means the key is absent.' },
      { title: 'Check inorder', detail: 'Inorder visits 2, 4, 6, 8, 10, 12, 14, which is sorted.' },
    ],
    mistakes: ['Checking only immediate children instead of subtree bounds.', 'Inserting duplicates without a defined policy.', 'Assuming every binary tree is a BST.'],
    takeaways: ['BST ordering is global within subtrees.', 'Each comparison eliminates one side.', 'Balance determines search cost.'],
    code: {
      cpp: `bool isValidBst(Node* node, long long low, long long high) {
  if (!node) return true;
  if (node->value <= low || node->value >= high) return false;
  return isValidBst(node->left, low, node->value) &&
         isValidBst(node->right, node->value, high);
}

bool isValidBst(Node* root) {
  return isValidBst(root, LLONG_MIN, LLONG_MAX);
}`,
      python: `def is_valid_bst(node, low=float("-inf"), high=float("inf")):
    if node is None:
        return True
    if not (low < node.value < high):
        return False
    return (is_valid_bst(node.left, low, node.value) and
            is_valid_bst(node.right, node.value, high))`,
      java: `static boolean isValidBst(Node node, long low, long high) {
  if (node == null) return true;
  if (node.value <= low || node.value >= high) return false;
  return isValidBst(node.left, low, node.value) &&
         isValidBst(node.right, node.value, high);
}

static boolean isValidBst(Node root) {
  return isValidBst(root, Long.MIN_VALUE, Long.MAX_VALUE);
}`,
    },
    codeNote: 'Bounds propagate down the recursion; checking only parent-child pairs misses deeper violations.',
  },
  {
    id: 'bst-search-insertion',
    number: 12,
    title: 'BST Search and Insertion',
    summary: 'Follow comparisons to a key, then attach a new leaf at the first empty slot.',
    level: 'Intermediate',
    duration: '9 min',
    algorithmId: 'bst-search-insert',
    initialInput: '8, 4, 12, 2, 6, 10, 14',
    initialTarget: '6',
    description: 'Search and insertion share the same root-to-leaf path. Insertion simply creates a node where an unsuccessful search would stop.',
    note: 'A new BST key is always inserted as a leaf. Duplicate handling must be decided explicitly.',
    objectives: [
      'Trace BST search with comparisons.',
      'Insert a key while preserving ordering.',
      'Explain why insertion cost matches search cost.',
      'Handle duplicates deliberately.',
    ],
    ideas: [
      { title: 'One path', body: 'At each node, go left if the key is smaller and right if it is larger. The path is deterministic.' },
      { title: 'Insert at null', body: 'The first empty child slot on the search path is the only valid place for a new leaf.' },
      { title: 'Duplicates', body: 'Reject them, count them, or send them consistently to one side. Never place equal keys arbitrarily.' },
    ],
    complexity: { time: 'O(h)', space: 'O(1) iterative', why: 'Both operations follow one path whose length is the tree height.' },
    steps: [
      { title: 'Compare at the root', detail: 'Target 6 is smaller than 8, so the search moves left to 4.' },
      { title: 'Continue comparisons', detail: '6 is larger than 4, so move right to 6 and find the key.' },
      { title: 'Search an absent key', detail: 'A missing value follows the same path until a null child is reached.' },
      { title: 'Insert there', detail: 'The new node is attached exactly at that null slot as a leaf.' },
    ],
    mistakes: ['Inserting a duplicate on both sides.', 'Attaching a smaller key to the right subtree.', 'Rebuilding the whole tree for every insertion.'],
    takeaways: ['Search and insert share a path.', 'New keys become leaves.', 'Skew insertion degrades height to O(n).'],
    code: {
      cpp: `Node* search(Node* root, int key) {
  while (root) {
    if (key == root->value) return root;
    root = key < root->value ? root->left : root->right;
  }
  return nullptr;
}

Node* insert(Node* root, int key) {
  if (!root) return new Node(key);
  if (key < root->value) root->left = insert(root->left, key);
  else if (key > root->value) root->right = insert(root->right, key);
  return root;
}`,
      python: `def search(root, key):
    while root:
        if key == root.value:
            return root
        root = root.left if key < root.value else root.right
    return None

def insert(root, key):
    if root is None:
        return Node(key)
    if key < root.value:
        root.left = insert(root.left, key)
    elif key > root.value:
        root.right = insert(root.right, key)
    return root`,
      java: `static Node search(Node root, int key) {
  while (root != null) {
    if (key == root.value) return root;
    root = key < root.value ? root.left : root.right;
  }
  return null;
}

static Node insert(Node root, int key) {
  if (root == null) return new Node(key);
  if (key < root.value) root.left = insert(root.left, key);
  else if (key > root.value) root.right = insert(root.right, key);
  return root;
}`,
    },
    codeNote: 'The recursive insert returns the possibly-new subtree root, so the parent link updates naturally.',
  },
  {
    id: 'bst-deletion',
    number: 13,
    title: 'BST Deletion: Three Cases',
    summary: 'Delete a leaf, a node with one child, or a node with two children using a successor.',
    level: 'Advanced',
    duration: '10 min',
    algorithmId: 'bst-delete',
    initialInput: '8, 4, 12, 2, 6, 10, 14, null, null, 5, 7, 9, 11',
    initialTarget: '9, 10, 4',
    description: 'Deletion is the delicate BST operation. Leaves unlink directly, one-child nodes splice, and two-child nodes replace their key with a successor.',
    note: 'The in-order successor is the smallest key in the right subtree, or the next key on the ancestor path when no right subtree exists.',
    objectives: [
      'Delete a leaf without disturbing other nodes.',
      'Splice a node that has exactly one child.',
      'Replace a two-child node with its successor.',
      'Preserve the BST invariant through every case.',
    ],
    ideas: [
      { title: 'Leaf case', body: 'A leaf has no descendants, so removing it cannot break any ordering relationship.' },
      { title: 'One child', body: 'Promote the only child into the deleted node’s position. The parent link skips the deleted node.' },
      { title: 'Two children', body: 'Copy the successor key into the node, then recursively delete the original successor, which has no left child.' },
    ],
    complexity: { time: 'O(h)', space: 'O(h)', why: 'The search plus successor lookup follow root-to-leaf paths; recursion depth is bounded by height.' },
    steps: [
      { title: 'Find the target', detail: 'Use BST search to locate the value that must be removed.' },
      { title: 'Leaf or one child', detail: 'Unlink the leaf or splice the single child into the parent link.' },
      { title: 'Two children', detail: 'Find the leftmost node in the right subtree and copy its value into the target.' },
      { title: 'Remove the successor', detail: 'Delete the successor node itself. It has no left child, so the problem reduces to case one or two.' },
    ],
    mistakes: ['Promoting the wrong child from a two-child node.', 'Forgetting to remove the original successor after copying.', 'Losing the subtree under a deleted node.'],
    takeaways: ['Three cases cover all deletions.', 'Two-child deletion is a key replacement followed by a smaller deletion.', 'Successor or predecessor both preserve the invariant.'],
    code: {
      cpp: `Node* erase(Node* root, int key) {
  if (!root) return nullptr;
  if (key < root->value) root->left = erase(root->left, key);
  else if (key > root->value) root->right = erase(root->right, key);
  else {
    if (!root->left) return root->right;
    if (!root->right) return root->left;
    Node* succ = root->right;
    while (succ->left) succ = succ->left;
    root->value = succ->value;
    root->right = erase(root->right, succ->value);
  }
  return root;
}`,
      python: `def erase(root, key):
    if root is None:
        return None
    if key < root.value:
        root.left = erase(root.left, key)
    elif key > root.value:
        root.right = erase(root.right, key)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left
        succ = root.right
        while succ.left:
            succ = succ.left
        root.value = succ.value
        root.right = erase(root.right, succ.value)
    return root`,
      java: `static Node erase(Node root, int key) {
  if (root == null) return null;
  if (key < root.value) root.left = erase(root.left, key);
  else if (key > root.value) root.right = erase(root.right, key);
  else {
    if (root.left == null) return root.right;
    if (root.right == null) return root.left;
    Node succ = root.right;
    while (succ.left != null) succ = succ.left;
    root.value = succ.value;
    root.right = erase(root.right, succ.value);
  }
  return root;
}`,
    },
    codeNote: 'Returning the replacement subtree root handles the parent link uniformly for all three cases.',
  },
  {
    id: 'bst-extremes-neighbors',
    number: 14,
    title: 'BST Min, Max, Predecessor, Successor',
    summary: 'Extremes live at the leftmost and rightmost paths; neighbors come from the search path.',
    level: 'Advanced',
    duration: '9 min',
    algorithmId: 'bst-min-max',
    initialInput: '8, 4, 12, 2, 6, 10, 14',
    initialTarget: '6',
    description: 'BST structure makes extremes and ordered neighbors easy. Follow one path and remember the best candidate seen so far.',
    note: 'Predecessor is the largest key smaller than the target; successor is the smallest key larger than it.',
    objectives: [
      'Find minimum and maximum by path following.',
      'Compute predecessor and successor with ancestor candidates.',
      'Use right-subtree minimum for the immediate successor.',
      'Handle absent neighbors correctly.',
    ],
    ideas: [
      { title: 'Leftmost and rightmost', body: 'Minimum is reached by following left children; maximum by following right children.' },
      { title: 'Ancestor candidates', body: 'During search, a smaller current key is a possible predecessor; a larger one is a possible successor.' },
      { title: 'Right-subtree shortcut', body: 'If the node has a right subtree, its successor is that subtree’s minimum. Symmetrically for predecessor.' },
    ],
    complexity: { time: 'O(h)', space: 'O(1)', why: 'Each query follows a single path, so work is proportional to height.' },
    steps: [
      { title: 'Minimum', detail: 'From the root, keep moving left: 8 to 4 to 2. Minimum is 2.' },
      { title: 'Maximum', detail: 'Keep moving right: 8 to 12 to 14. Maximum is 14.' },
      { title: 'Successor of 6', detail: '6 has no right subtree, so the successor is the first larger ancestor, 8.' },
      { title: 'Predecessor of 6', detail: 'The first smaller ancestor is 4, which is the predecessor.' },
    ],
    mistakes: ['Assuming successor always means the right child.', 'Forgetting ancestor candidates when the right subtree is empty.', 'Returning the target itself as its own neighbor.'],
    takeaways: ['Min and max follow extreme paths.', 'Neighbors may come from ancestors.', 'All four queries are O(h).'],
    code: {
      cpp: `Node* minimum(Node* node) {
  while (node && node->left) node = node->left;
  return node;
}

Node* successor(Node* root, int key) {
  Node* best = nullptr;
  while (root) {
    if (key < root->value) { best = root; root = root->left; }
    else root = root->right;
  }
  return best;
}`,
      python: `def minimum(node):
    while node and node.left:
        node = node.left
    return node

def successor(root, key):
    best = None
    while root:
        if key < root.value:
            best = root
            root = root.left
        else:
            root = root.right
    return best`,
      java: `static Node minimum(Node node) {
  while (node != null && node.left != null) node = node.left;
  return node;
}

static Node successor(Node root, int key) {
  Node best = null;
  while (root != null) {
    if (key < root.value) { best = root; root = root.left; }
    else root = root.right;
  }
  return best;
}`,
    },
    codeNote: 'The search-path version works even when the node has no right subtree, because ancestors are checked as candidates.',
  },
  {
    id: 'bst-validation-construction',
    number: 15,
    title: 'BST Validation and Construction',
    summary: 'Validate a binary tree with min/max bounds and reason about preorder construction.',
    level: 'Advanced',
    duration: '9 min',
    algorithmId: 'bst-validate',
    initialInput: '10, 5, 15, null, null, 6, 20',
    description: 'A BST is valid only when every node fits the bounds inherited from all ancestors. Local child checks are insufficient.',
    note: 'The default demo tree is invalid: 6 lies in the right subtree of 5 but is still smaller than the root 10.',
    objectives: [
      'Validate a BST using propagated bounds.',
      'Identify violations that local checks miss.',
      'Reconstruct a BST from preorder using bounds.',
      'Choose between recursive and iterative validation.',
    ],
    ideas: [
      { title: 'Bound propagation', body: 'Left descendants inherit the parent value as an upper bound; right descendants inherit it as a lower bound.' },
      { title: 'Local checks fail', body: 'A node can satisfy its immediate parent yet violate an ancestor bound, so only global bounds are correct.' },
      { title: 'Preorder construction', body: 'The first preorder value is the root. Partition the remaining values by the root bound and recurse.' },
    ],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'Validation visits every node once; construction also consumes each key once.' },
    steps: [
      { title: 'Start with infinite bounds', detail: 'The root 10 may be any value, so its bounds are -infinity and +infinity.' },
      { title: 'Tighten bounds', detail: 'For the right child 15, the lower bound becomes 10.' },
      { title: 'Detect the violation', detail: 'Node 6 is in the right subtree of 5 but is not greater than root 10, so the tree is not a BST.' },
      { title: 'Build when valid', detail: 'Preorder construction mirrors validation: root first, then bounded left and right ranges.' },
    ],
    mistakes: ['Checking only parent-child relationships.', 'Using non-strict bounds that allow duplicates unintentionally.', 'Forgetting to pass updated bounds into recursion.'],
    takeaways: ['Bounds come from all ancestors.', 'Validation is one traversal.', 'Preorder plus bounds can rebuild a BST.'],
    code: {
      cpp: `bool valid(Node* node, long long low, long long high) {
  if (!node) return true;
  if (node->value <= low || node->value >= high) return false;
  return valid(node->left, low, node->value) &&
         valid(node->right, node->value, high);
}

Node* buildPreorder(vector<int>& pre, int& i, int low, int high) {
  if (i >= pre.size() || pre[i] < low || pre[i] > high) return nullptr;
  Node* root = new Node(pre[i++]);
  root->left = buildPreorder(pre, i, low, root->value);
  root->right = buildPreorder(pre, i, root->value, high);
  return root;
}`,
      python: `def valid(node, low=float("-inf"), high=float("inf")):
    if node is None:
        return True
    if not (low < node.value < high):
        return False
    return valid(node.left, low, node.value) and valid(node.right, node.value, high)

def build_preorder(pre, i=0, low=float("-inf"), high=float("inf")):
    if i >= len(pre) or not (low <= pre[i] <= high):
        return None, i
    root = Node(pre[i])
    root.left, i = build_preorder(pre, i + 1, low, root.value)
    root.right, i = build_preorder(pre, i + 1, root.value, high)
    return root, i`,
      java: `static boolean valid(Node node, long low, long high) {
  if (node == null) return true;
  if (node.value <= low || node.value >= high) return false;
  return valid(node.left, low, node.value) && valid(node.right, node.value, high);
}

static Node build(int[] pre, int[] i, int low, int high) {
  if (i[0] >= pre.length || pre[i[0]] < low || pre[i[0]] > high) return null;
  Node root = new Node(pre[i[0]++]);
  root.left = build(pre, i, low, root.value);
  root.right = build(pre, i, root.value, high);
  return root;
}`,
    },
    codeNote: 'Bounds make both validation and reconstruction correct. The array index is shared across recursive calls.',
  },
  {
    id: 'avl-fundamentals',
    number: 16,
    title: 'AVL Fundamentals and Balance Factor',
    summary: 'Height-balanced BSTs keep every balance factor in {-1, 0, 1}.',
    level: 'Advanced',
    duration: '9 min',
    algorithmId: 'avl-basics',
    initialInput: '30, 20, 40, 10, 25, 35, 50',
    description: 'AVL trees maintain height balance after every update. The balance factor of a node is the height of its left subtree minus the height of its right subtree.',
    note: 'Balance factor = height(left) - height(right). A valid AVL node has balance factor -1, 0, or 1.',
    objectives: [
      'Compute balance factors from subtree heights.',
      'Explain why AVL height stays logarithmic.',
      'Update heights after structural changes.',
      'Distinguish balance from perfectness.',
    ],
    ideas: [
      { title: 'Height metadata', body: 'Each node stores its height. Leaves have height 0 and null children have height -1.' },
      { title: 'Balance factor', body: 'The difference between left and right subtree heights identifies which side is too heavy.' },
      { title: 'Logarithmic guarantee', body: 'Keeping every balance factor within one bounds height to O(log n), so search is always efficient.' },
    ],
    complexity: { time: 'O(log n)', space: 'O(log n)', why: 'AVL height is logarithmic, so search and updates touch only a logarithmic number of nodes.' },
    steps: [
      { title: 'Compute leaf heights', detail: 'Leaves 10, 25, 35, and 50 have height 0.' },
      { title: 'Propagate upward', detail: 'Node 20 has one leaf child on each side, so its height is 1 and balance factor is 0.' },
      { title: 'Check the root', detail: 'Both subtrees of 30 have height 1, so the root balance factor is 0.' },
      { title: 'Spot imbalance', detail: 'Inserting into one side without rotating would push a balance factor outside the allowed range.' },
    ],
    mistakes: ['Using node counts instead of heights.', 'Forgetting to update heights after rotations.', 'Allowing balance factor 2 or -2 to remain.'],
    takeaways: ['AVL trees are height-balanced BSTs.', 'Balance factors stay in {-1, 0, 1}.', 'Height metadata drives rotations.'],
    code: {
      cpp: `int height(Node* node) {
  return node ? node->height : -1;
}

void update(Node* node) {
  node->height = 1 + max(height(node->left), height(node->right));
}

int balanceFactor(Node* node) {
  return node ? height(node->left) - height(node->right) : 0;
}`,
      python: `def height(node):
    return node.height if node else -1

def update(node):
    node.height = 1 + max(height(node.left), height(node.right))

def balance_factor(node):
    return height(node.left) - height(node.right) if node else 0`,
      java: `static int height(Node node) {
  return node == null ? -1 : node.height;
}

static void update(Node node) {
  node.height = 1 + Math.max(height(node.left), height(node.right));
}

static int balanceFactor(Node node) {
  return node == null ? 0 : height(node.left) - height(node.right);
}`,
    },
    codeNote: 'Use -1 for null height so leaf height becomes 0 without special casing.',
  },
  {
    id: 'avl-rotations',
    number: 17,
    title: 'AVL Rotations: LL, RR, LR, RL',
    summary: 'Single and double rotations restore balance while preserving in-order order.',
    level: 'Advanced',
    duration: '11 min',
    algorithmId: 'avl-rotations',
    initialInput: '30, 10, null, null, 20',
    description: 'Rotations change local parent-child links without changing the sorted order. Four cases cover every AVL imbalance.',
    note: 'LL and RR use one rotation; LR and RL use two. The middle subtree is always reattached to preserve ordering.',
    objectives: [
      'Distinguish LL, RR, LR, and RL imbalance cases.',
      'Trace a right and left rotation.',
      'Explain why rotations preserve inorder order.',
      'Choose single versus double rotation.',
    ],
    ideas: [
      { title: 'LL and RR', body: 'A left-left imbalance needs a right rotation; a right-right imbalance needs a left rotation.' },
      { title: 'LR and RL', body: 'A zig-zag shape first needs a rotation on the child, then a rotation on the unbalanced node.' },
      { title: 'Order preservation', body: 'Rotations only change which node is the local root. The relative inorder sequence of keys never changes.' },
    ],
    complexity: { time: 'O(1)', space: 'O(1)', why: 'A rotation rewires a constant number of pointers and updates a constant number of heights.' },
    steps: [
      { title: 'Detect the heavy side', detail: 'The root 30 has a left-heavy subtree. Node 10’s right child creates an LR shape.' },
      { title: 'Rotate the child left', detail: 'Promote 20 above 10, turning the zig-zag into a left-left chain.' },
      { title: 'Rotate the root right', detail: 'Promote 20 above 30. The middle subtree is reattached beneath 30.' },
      { title: 'Verify inorder', detail: 'The inorder sequence remains sorted after every pointer change.' },
    ],
    mistakes: ['Applying a double rotation when a single one suffices.', 'Losing the middle subtree during pointer rewiring.', 'Updating heights before links are complete.'],
    takeaways: ['Four imbalance cases cover AVL.', 'Double rotations first straighten the path.', 'Inorder order is invariant.'],
    code: {
      cpp: `Node* rotateRight(Node* y) {
  Node* x = y->left;
  Node* middle = x->right;
  x->right = y;
  y->left = middle;
  update(y);
  update(x);
  return x;
}

Node* rotateLeft(Node* x) {
  Node* y = x->right;
  Node* middle = y->left;
  y->left = x;
  x->right = middle;
  update(x);
  update(y);
  return y;
}`,
      python: `def rotate_right(y):
    x = y.left
    middle = x.right
    x.right = y
    y.left = middle
    update(y)
    update(x)
    return x

def rotate_left(x):
    y = x.right
    middle = y.left
    y.left = x
    x.right = middle
    update(x)
    update(y)
    return y`,
      java: `static Node rotateRight(Node y) {
  Node x = y.left;
  Node middle = x.right;
  x.right = y;
  y.left = middle;
  update(y);
  update(x);
  return x;
}

static Node rotateLeft(Node x) {
  Node y = x.right;
  Node middle = y.left;
  y.left = x;
  x.right = middle;
  update(x);
  update(y);
  return y;
}`,
    },
    codeNote: 'Rotations return the new subtree root so the parent pointer can be updated by the caller.',
  },
  {
    id: 'avl-insertion-deletion',
    number: 18,
    title: 'AVL Insertion and Deletion',
    summary: 'Insert, retrace the path, rotate the first unbalanced node, and repair deletion.',
    level: 'Advanced',
    duration: '11 min',
    algorithmId: 'avl-insert-delete',
    initialInput: '30, 20, 40, 10, 25',
    initialTarget: '5',
    description: 'AVL insertion adds a leaf and recomputes heights on the way back up. Deletion requires the same repair logic plus rebalancing at every ancestor.',
    note: 'Only the first unbalanced ancestor needs a rotation after insertion; deletion may require repairs at multiple ancestors.',
    objectives: [
      'Insert a key and retrace the recursion path.',
      'Rebalance the first unbalanced ancestor.',
      'Delete a key and repair every affected ancestor.',
      'Verify the AVL invariant after updates.',
    ],
    ideas: [
      { title: 'Repair on the way up', body: 'Heights are updated after the recursive insertion returns. The first node with balance factor outside the range is rotated.' },
      { title: 'Rotation selection', body: 'Use the balance factor and the child balance factor to identify LL, RR, LR, or RL.' },
      { title: 'Deletion is harder', body: 'Removing a node can reduce the height of a whole subtree, so multiple ancestors may become unbalanced.' },
    ],
    complexity: { time: 'O(log n)', space: 'O(log n)', why: 'The update path is logarithmic and each node on it receives constant repair work.' },
    steps: [
      { title: 'Insert as in a BST', detail: 'Attach the new key at its leaf position.' },
      { title: 'Update on return', detail: 'Each recursive frame recomputes height and balance factor.' },
      { title: 'Rotate the imbalance', detail: 'The first unbalanced ancestor is repaired with the appropriate single or double rotation.' },
      { title: 'Repeat after deletion', detail: 'Continue upward after a deletion because ancestors above the rebalanced node may also be unbalanced.' },
    ],
    mistakes: ['Stopping after the first rotation during deletion.', 'Forgetting to update heights after reattaching a child.', 'Choosing a rotation from values instead of balance factors.'],
    takeaways: ['Insertion and deletion share repair logic.', 'Insertion needs at most one rebalance point.', 'Deletion can need several.'],
    code: {
      cpp: `Node* rebalance(Node* node) {
  update(node);
  int bf = balanceFactor(node);
  if (bf > 1 && balanceFactor(node->left) >= 0) return rotateRight(node);
  if (bf > 1) { node->left = rotateLeft(node->left); return rotateRight(node); }
  if (bf < -1 && balanceFactor(node->right) <= 0) return rotateLeft(node);
  if (bf < -1) { node->right = rotateRight(node->right); return rotateLeft(node); }
  return node;
}

Node* insert(Node* node, int key) {
  if (!node) return new Node(key);
  if (key < node->value) node->left = insert(node->left, key);
  else if (key > node->value) node->right = insert(node->right, key);
  else return node;
  return rebalance(node);
}`,
      python: `def rebalance(node):
    update(node)
    bf = balance_factor(node)
    if bf > 1 and balance_factor(node.left) >= 0:
        return rotate_right(node)
    if bf > 1:
        node.left = rotate_left(node.left)
        return rotate_right(node)
    if bf < -1 and balance_factor(node.right) <= 0:
        return rotate_left(node)
    if bf < -1:
        node.right = rotate_right(node.right)
        return rotate_left(node)
    return node

def insert(node, key):
    if node is None:
        return Node(key)
    if key < node.value:
        node.left = insert(node.left, key)
    elif key > node.value:
        node.right = insert(node.right, key)
    else:
        return node
    return rebalance(node)`,
      java: `static Node rebalance(Node node) {
  update(node);
  int bf = balanceFactor(node);
  if (bf > 1 && balanceFactor(node.left) >= 0) return rotateRight(node);
  if (bf > 1) { node.left = rotateLeft(node.left); return rotateRight(node); }
  if (bf < -1 && balanceFactor(node.right) <= 0) return rotateLeft(node);
  if (bf < -1) { node.right = rotateRight(node.right); return rotateLeft(node); }
  return node;
}

static Node insert(Node node, int key) {
  if (node == null) return new Node(key);
  if (key < node.value) node.left = insert(node.left, key);
  else if (key > node.value) node.right = insert(node.right, key);
  else return node;
  return rebalance(node);
}`,
    },
    codeNote: 'Centralizing repair in rebalance() avoids duplicating the four rotation cases in insert and delete.',
  },
  {
    id: 'heap-fundamentals',
    number: 19,
    title: 'Min Heaps and Max Heaps',
    summary: 'Complete binary trees with the heap-order property and array-based storage.',
    level: 'Advanced',
    duration: '9 min',
    algorithmId: 'heap-basics',
    initialInput: '50, 30, 40, 10, 20, 35',
    description: 'A heap is a complete binary tree with a local ordering rule. It finds the extreme value in O(1) while keeping updates logarithmic.',
    note: 'A max heap requires every parent to be at least as large as its children. A min heap reverses the comparison.',
    objectives: [
      'Check the max-heap property at every parent.',
      'Map a complete tree to an array.',
      'Derive parent and child indexes.',
      'Explain why heaps are not fully sorted.',
    ],
    ideas: [
      { title: 'Two invariants', body: 'A heap must be complete and must satisfy heap order. Either invariant alone is insufficient.' },
      { title: 'Array mapping', body: 'In a zero-based array, children of i are 2i + 1 and 2i + 2; the parent is floor((i - 1) / 2).' },
      { title: 'Partial order', body: 'A heap only guarantees that the root is the extreme. Siblings and distant nodes need not be sorted relative to each other.' },
    ],
    complexity: { time: 'O(n) build', space: 'O(n)', why: 'A complete tree uses n contiguous array slots, and bottom-up heap construction is linear.' },
    steps: [
      { title: 'Check completeness', detail: 'Every level fills left to right, so the array contains no gaps.' },
      { title: 'Check each parent', detail: '50 is greater than 30 and 40; 30 is greater than 10 and 20; 40 is greater than 35.' },
      { title: 'Read the array', detail: 'The tree maps exactly to [50, 30, 40, 10, 20, 35].' },
      { title: 'Find the maximum', detail: 'The max is always at index 0, so peek is O(1).' },
    ],
    mistakes: ['Assuming heap order makes the array fully sorted.', 'Forgetting the completeness requirement.', 'Using 2i and 2i + 1 with zero-based indexing.'],
    takeaways: ['Heaps are complete and partially ordered.', 'The extreme value is at the root.', 'Array indexes replace pointers.'],
    code: {
      cpp: `bool isMaxHeap(vector<int>& a) {
  for (int i = 0; i < (int)a.size(); i++) {
    int left = 2 * i + 1, right = 2 * i + 2;
    if (left < a.size() && a[i] < a[left]) return false;
    if (right < a.size() && a[i] < a[right]) return false;
  }
  return true;
}

int parent(int i) { return (i - 1) / 2; }
int left(int i) { return 2 * i + 1; }
int right(int i) { return 2 * i + 2; }`,
      python: `def is_max_heap(a):
    for i, value in enumerate(a):
        left, right = 2 * i + 1, 2 * i + 2
        if left < len(a) and value < a[left]:
            return False
        if right < len(a) and value < a[right]:
            return False
    return True

def parent(i): return (i - 1) // 2
def left(i): return 2 * i + 1
def right(i): return 2 * i + 2`,
      java: `static boolean isMaxHeap(int[] a) {
  for (int i = 0; i < a.length; i++) {
    int left = 2 * i + 1, right = 2 * i + 2;
    if (left < a.length && a[i] < a[left]) return false;
    if (right < a.length && a[i] < a[right]) return false;
  }
  return true;
}

static int parent(int i) { return (i - 1) / 2; }
static int left(int i) { return 2 * i + 1; }
static int right(int i) { return 2 * i + 2; }`,
    },
    codeNote: 'The array form is the implementation model for heaps; the tree view is the conceptual model.',
  },
  {
    id: 'heap-operations',
    number: 20,
    title: 'Heap Operations and Heap Sort',
    summary: 'Insert with bubble-up, extract with sift-down, and repeatedly sort with a max heap.',
    level: 'Advanced',
    duration: '11 min',
    algorithmId: 'heap-operations',
    initialInput: '50, 30, 40, 10, 20, 35',
    initialTarget: '60',
    description: 'Heap updates repair one path at a time. Bubble-up moves a new value toward the root; sift-down moves a small root value toward a leaf.',
    note: 'Heap sort builds a max heap, swaps the root to the end, shrinks the heap, and sifts down. Total time is O(n log n).',
    objectives: [
      'Insert with bubble-up and O(log n) repair.',
      'Extract the maximum with sift-down.',
      'Perform heap sort in place.',
      'Explain why heap sort is not stable.',
    ],
    ideas: [
      { title: 'Bubble-up', body: 'A new node is appended at the next complete slot, then swapped with its parent while it is larger in a max heap.' },
      { title: 'Sift-down', body: 'After the root is removed, the last leaf moves to the root and sinks by swapping with its larger child.' },
      { title: 'Heap sort', body: 'Repeated extraction places maxima at the end of the array. The heap portion shrinks until the whole array is sorted.' },
    ],
    complexity: { time: 'O(log n) per update', space: 'O(1)', why: 'Bubble-up and sift-down follow one root-to-leaf path. Heap sort performs n such repairs.' },
    steps: [
      { title: 'Append at the next slot', detail: '60 is placed as the next complete leaf, keeping the shape valid.' },
      { title: 'Bubble up', detail: 'Compare 60 with its parent and swap until the heap property holds.' },
      { title: 'Extract the root', detail: 'Move the last leaf to the root, remove the maximum, then sift the new root down.' },
      { title: 'Sort in place', detail: 'Each extraction grows the sorted suffix from right to left.' },
    ],
    mistakes: ['Sifting down with the smaller child instead of the larger child in a max heap.', 'Forgetting to shrink the active heap boundary during heap sort.', 'Claiming heap sort is stable.'],
    takeaways: ['Bubble-up repairs insertions.', 'Sift-down repairs removals.', 'Heap sort is O(n log n) and in place.'],
    code: {
      cpp: `void siftDown(vector<int>& a, int i, int size) {
  while (true) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < size && a[l] > a[largest]) largest = l;
    if (r < size && a[r] > a[largest]) largest = r;
    if (largest == i) break;
    swap(a[i], a[largest]);
    i = largest;
  }
}

void heapSort(vector<int>& a) {
  for (int i = a.size() / 2 - 1; i >= 0; i--) siftDown(a, i, a.size());
  for (int end = a.size() - 1; end > 0; end--) {
    swap(a[0], a[end]);
    siftDown(a, 0, end);
  }
}`,
      python: `def sift_down(a, i, size):
    while True:
        largest, left, right = i, 2 * i + 1, 2 * i + 2
        if left < size and a[left] > a[largest]:
            largest = left
        if right < size and a[right] > a[largest]:
            largest = right
        if largest == i:
            break
        a[i], a[largest] = a[largest], a[i]
        i = largest

def heap_sort(a):
    for i in range(len(a) // 2 - 1, -1, -1):
        sift_down(a, i, len(a))
    for end in range(len(a) - 1, 0, -1):
        a[0], a[end] = a[end], a[0]
        sift_down(a, 0, end)`,
      java: `static void siftDown(int[] a, int i, int size) {
  while (true) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < size && a[l] > a[largest]) largest = l;
    if (r < size && a[r] > a[largest]) largest = r;
    if (largest == i) break;
    int tmp = a[i]; a[i] = a[largest]; a[largest] = tmp;
    i = largest;
  }
}

static void heapSort(int[] a) {
  for (int i = a.length / 2 - 1; i >= 0; i--) siftDown(a, i, a.length);
  for (int end = a.length - 1; end > 0; end--) {
    int tmp = a[0]; a[0] = a[end]; a[end] = tmp;
    siftDown(a, 0, end);
  }
}`,
    },
    codeNote: 'The size argument marks the active heap boundary; ignoring it would re-sort already placed maxima.',
  },
  {
    id: 'tries',
    number: 21,
    title: 'Tries',
    summary: 'Prefix trees for words: each edge is a character and terminal nodes mark keys.',
    level: 'Advanced',
    duration: '10 min',
    algorithmId: 'trie',
    initialInput: 'cat, car, dog, dove',
    initialTarget: 'car',
    description: 'A trie stores strings by sharing prefixes. Lookup walks one character at a time and costs time proportional to the word length.',
    note: 'A terminal marker distinguishes a complete word from a mere prefix. Without it, “car” cannot be distinguished from a path in “cart”.',
    objectives: [
      'Insert words by creating one node per character.',
      'Share common prefixes across words.',
      'Search for a full word using terminal markers.',
      'Explain why trie lookup does not depend on the number of words.',
    ],
    ideas: [
      { title: 'Character edges', body: 'Each edge consumes exactly one character. The path from the root spells the string.' },
      { title: 'Shared prefixes', body: 'Words such as cat and car reuse the same c-a path, saving space for common prefixes.' },
      { title: 'Terminal markers', body: 'A node marked as terminal represents the end of an inserted word. Prefix search stops at a node; word search also checks the marker.' },
    ],
    complexity: { time: 'O(L)', space: 'O(total characters)', why: 'Each operation walks at most the word length L; storage is the sum of characters across all inserted words.' },
    steps: [
      { title: 'Insert cat', detail: 'Create c, a, and t, then mark t as the end of a word.' },
      { title: 'Insert car', detail: 'Reuse c and a, create r, and mark r terminal.' },
      { title: 'Insert dog and dove', detail: 'Share d-o, then branch into g and v-e.' },
      { title: 'Search car', detail: 'Follow c, a, r and verify that r is a terminal node.' },
    ],
    mistakes: ['Forgetting terminal markers and treating prefixes as words.', 'Storing entire strings at every node unnecessarily.', 'Ignoring case or normalization rules.'],
    takeaways: ['Tries optimize prefix operations.', 'Lookup is O(word length).', 'Terminal markers distinguish words from prefixes.'],
    code: {
      cpp: `struct TrieNode {
  TrieNode* next[26] = {};
  bool terminal = false;
};

void insert(TrieNode* root, const string& word) {
  for (char ch : word) {
    int i = ch - 'a';
    if (!root->next[i]) root->next[i] = new TrieNode();
    root = root->next[i];
  }
  root->terminal = true;
}

bool search(TrieNode* root, const string& word) {
  for (char ch : word) {
    root = root->next[ch - 'a'];
    if (!root) return false;
  }
  return root->terminal;
}`,
      python: `class TrieNode:
    def __init__(self):
        self.next = {}
        self.terminal = False

def insert(root, word):
    for ch in word:
        root = root.next.setdefault(ch, TrieNode())
    root.terminal = True

def search(root, word):
    for ch in word:
        if ch not in root.next:
            return False
        root = root.next[ch]
    return root.terminal`,
      java: `class TrieNode {
  TrieNode[] next = new TrieNode[26];
  boolean terminal;
}

static void insert(TrieNode root, String word) {
  for (char ch : word.toCharArray()) {
    int i = ch - 'a';
    if (root.next[i] == null) root.next[i] = new TrieNode();
    root = root.next[i];
  }
  root.terminal = true;
}

static boolean search(TrieNode root, String word) {
  for (char ch : word.toCharArray()) {
    root = root.next[ch - 'a'];
    if (root == null) return false;
  }
  return root.terminal;
}`,
    },
    codeNote: 'A fixed 26-way array is fast for lowercase English; a hash map adapts to arbitrary alphabets.',
  },
  {
    id: 'lowest-common-ancestor',
    number: 22,
    title: 'Lowest Common Ancestor',
    summary: 'Find the deepest node that is an ancestor of both targets.',
    level: 'Advanced',
    duration: '10 min',
    algorithmId: 'lca',
    initialInput: '3, 5, 1, 6, 2, 0, 8, null, null, 7, 4',
    initialSource: '7',
    initialDestination: '4',
    description: 'The LCA is where the root-to-node paths to two targets diverge. A postorder search can return the answer in one pass.',
    note: 'In a binary tree, if both targets are found in different subtrees, the current node is the LCA.',
    objectives: [
      'Trace LCA using a postorder search.',
      'Use parent pointers or ancestor sets as alternatives.',
      'Explain why the first split point is the LCA.',
      'Handle cases where one target is an ancestor of the other.',
    ],
    ideas: [
      { title: 'Path split', body: 'Follow the unique paths from the root to each target. Their last shared node is the LCA.' },
      { title: 'Postorder return', body: 'Return a target when found. If both children return non-null, the current node is the LCA.' },
      { title: 'Ancestor case', body: 'If the current node equals one target, it is the LCA when the other target lies somewhere below it.' },
    ],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'The one-pass search may visit every node; recursion depth is tree height.' },
    steps: [
      { title: 'Search both sides', detail: 'Postorder probes the left and right subtrees of every node.' },
      { title: 'Find 7', detail: 'The search reaches 7 through the left side of 5.' },
      { title: 'Find 4', detail: 'The search reaches 4 through the right side of 5.' },
      { title: 'Return the split node', detail: 'Node 5 receives both targets from different children, so 5 is the LCA.' },
    ],
    mistakes: ['Assuming the LCA must be a leaf or the root.', 'Returning the first target found without searching the other side.', 'Using value equality when nodes may contain duplicates.'],
    takeaways: ['LCA is the deepest shared ancestor.', 'One postorder pass suffices.', 'The LCA is where the two paths split.'],
    code: {
      cpp: `Node* lca(Node* node, Node* p, Node* q) {
  if (!node || node == p || node == q) return node;
  Node* left = lca(node->left, p, q);
  Node* right = lca(node->right, p, q);
  if (left && right) return node;
  return left ? left : right;
}`,
      python: `def lca(node, p, q):
    if node is None or node is p or node is q:
        return node
    left = lca(node.left, p, q)
    right = lca(node.right, p, q)
    if left and right:
        return node
    return left or right`,
      java: `static Node lca(Node node, Node p, Node q) {
  if (node == null || node == p || node == q) return node;
  Node left = lca(node.left, p, q);
  Node right = lca(node.right, p, q);
  if (left != null && right != null) return node;
  return left != null ? left : right;
}`,
    },
    codeNote: 'The function returns whichever target or LCA it finds; a non-null result tells the parent that a target exists below.',
  },
  {
    id: 'diameter-max-path-sum',
    number: 23,
    title: 'Tree Diameter and Maximum Path Sum',
    summary: 'Use postorder heights and best branch sums to find the longest path.',
    level: 'Advanced',
    duration: '11 min',
    algorithmId: 'diameter-max-path',
    initialInput: '1, 2, 3, 4, 5, 6, 7',
    description: 'A tree path can bend at exactly one node. Postorder recursion returns the best single branch while the global answer combines two branches.',
    note: 'The diameter is measured in edges; the maximum path sum is measured in node values. Both use a one-branch return value.',
    objectives: [
      'Compute diameter with height recursion.',
      'Compute maximum path sum with branch sums.',
      'Distinguish the global answer from the recursive return.',
      'Handle paths that pass through or avoid the root.',
    ],
    ideas: [
      { title: 'One branch upward', body: 'A parent can continue a path through only one child, so the recursive return is the best downward branch.' },
      { title: 'Combine at a node', body: 'The best path bending at a node uses the best left branch plus the node plus the best right branch.' },
      { title: 'Global answer', body: 'The best path may not touch the root. Keep the answer in an outer variable while recursion explores every bend point.' },
    ],
    complexity: { time: 'O(n)', space: 'O(h)', why: 'Every node is processed once; the recursion stack follows height.' },
    steps: [
      { title: 'Reach the leaves', detail: 'Leaves 4, 5, 6, and 7 return height 0 or a single-node path value.' },
      { title: 'Combine children', detail: 'Node 2 combines branches through 4 and 5; node 3 combines 6 and 7.' },
      { title: 'Update the global best', detail: 'Each node considers the two-branch path through itself before returning the one-branch best.' },
      { title: 'Return upward', detail: 'The root may bend the path, but the answer could already have been found deeper in the tree.' },
    ],
    mistakes: ['Returning the two-branch sum to the parent.', 'Forgetting the best path may not pass through the root.', 'Mixing edge-count and node-count definitions.'],
    takeaways: ['Return one branch, combine two.', 'Keep a global best answer.', 'Both problems are linear time.'],
    code: {
      cpp: `int best = 0;

int height(Node* node) {
  if (!node) return -1;
  int left = height(node->left) + 1;
  int right = height(node->right) + 1;
  best = max(best, left + right);
  return max(left, right);
}

int diameter(Node* root) {
  best = 0;
  height(root);
  return best;
}`,
      python: `def diameter(root):
    best = 0
    def height(node):
        nonlocal best
        if node is None:
            return -1
        left = height(node.left) + 1
        right = height(node.right) + 1
        best = max(best, left + right)
        return max(left, right)
    height(root)
    return best`,
      java: `static int best;

static int height(Node node) {
  if (node == null) return -1;
  int left = height(node.left) + 1;
  int right = height(node.right) + 1;
  best = Math.max(best, left + right);
  return Math.max(left, right);
}

static int diameter(Node root) {
  best = 0;
  height(root);
  return best;
}`,
    },
    codeNote: 'The recursive return is the best one-way branch; the global best records the best two-way bend.',
  },
  {
    id: 'segment-trees',
    number: 24,
    title: 'Segment Trees',
    summary: 'Range query and point update in O(log n) with a binary tree of aggregate values.',
    level: 'Advanced',
    duration: '12 min',
    algorithmId: 'segment-tree',
    initialInput: '5, 8, 3, 9, 1, 6, 4, 7',
    initialTarget: '2, 5',
    description: 'A segment tree stores an aggregate for every subarray. Queries decompose a range into O(log n) stored segments.',
    note: 'Each node represents a range [left, right]. Leaves represent single indexes; internal nodes combine their children’s aggregates.',
    objectives: [
      'Build a segment tree bottom-up.',
      'Answer a range-sum query by decomposing intervals.',
      'Update a point and refresh ancestors.',
      'Explain why each operation is O(log n).',
    ],
    ideas: [
      { title: 'Range partition', body: 'Each node owns a contiguous range and splits it at the midpoint. The children partition the parent range exactly.' },
      { title: 'Query decomposition', body: 'If a query covers a node range completely, use its stored value. Otherwise recurse only into overlapping children.' },
      { title: 'Point update', body: 'Change one leaf and recompute aggregates along the unique path back to the root.' },
    ],
    complexity: { time: 'O(log n) query/update', space: 'O(n)', why: 'A range decomposes into O(log n) canonical segments; the tree stores about 2n nodes.' },
    steps: [
      { title: 'Build leaves', detail: 'Each leaf stores one array value.' },
      { title: 'Combine upward', detail: 'Internal nodes store the sum of their two children.' },
      { title: 'Decompose the query', detail: 'Range [2, 5] is covered by a small number of complete segment nodes.' },
      { title: 'Add selected sums', detail: 'The query result combines the sums of exactly those covering nodes.' },
    ],
    mistakes: ['Using inclusive/exclusive bounds inconsistently.', 'Descending into children that do not overlap the query.', 'Forgetting to recompute ancestors after an update.'],
    takeaways: ['Segment trees answer range queries fast.', 'Queries decompose into canonical segments.', 'Point updates refresh one root path.'],
    code: {
      cpp: `vector<int> tree;

void build(vector<int>& a, int node, int lo, int hi) {
  if (lo == hi) { tree[node] = a[lo]; return; }
  int mid = (lo + hi) / 2;
  build(a, 2 * node, lo, mid);
  build(a, 2 * node + 1, mid + 1, hi);
  tree[node] = tree[2 * node] + tree[2 * node + 1];
}

int query(int node, int lo, int hi, int l, int r) {
  if (r < lo || hi < l) return 0;
  if (l <= lo && hi <= r) return tree[node];
  int mid = (lo + hi) / 2;
  return query(2 * node, lo, mid, l, r) + query(2 * node + 1, mid + 1, hi, l, r);
}`,
      python: `def build(a):
    tree = [0] * (4 * len(a))
    def go(node, lo, hi):
        if lo == hi:
            tree[node] = a[lo]
            return
        mid = (lo + hi) // 2
        go(2 * node, lo, mid)
        go(2 * node + 1, mid + 1, hi)
        tree[node] = tree[2 * node] + tree[2 * node + 1]
    if a:
        go(1, 0, len(a) - 1)
    return tree

def query(tree, node, lo, hi, l, r):
    if r < lo or hi < l:
        return 0
    if l <= lo and hi <= r:
        return tree[node]
    mid = (lo + hi) // 2
    return query(tree, 2 * node, lo, mid, l, r) + query(tree, 2 * node + 1, mid + 1, hi, l, r)`,
      java: `static int[] tree;

static void build(int[] a, int node, int lo, int hi) {
  if (lo == hi) { tree[node] = a[lo]; return; }
  int mid = (lo + hi) / 2;
  build(a, 2 * node, lo, mid);
  build(a, 2 * node + 1, mid + 1, hi);
  tree[node] = tree[2 * node] + tree[2 * node + 1];
}

static int query(int node, int lo, int hi, int l, int r) {
  if (r < lo || hi < l) return 0;
  if (l <= lo && hi <= r) return tree[node];
  int mid = (lo + hi) / 2;
  return query(2 * node, lo, mid, l, r) + query(2 * node + 1, mid + 1, hi, l, r);
}`,
    },
    codeNote: 'The non-overlap check returns the identity value for the aggregate, which is 0 for sums.',
  },
  {
    id: 'fenwick-trees',
    number: 25,
    title: 'Fenwick Trees',
    summary: 'Binary indexed trees use lowbit jumps for compact prefix sums and point updates.',
    level: 'Advanced',
    duration: '12 min',
    algorithmId: 'fenwick-tree',
    initialInput: '5, 8, 3, 9, 1, 6, 4, 7',
    initialTarget: '7',
    description: 'A Fenwick tree stores partial sums in a flat array. Each index covers a lowbit-sized block, enabling fast prefix queries with tiny code.',
    note: 'lowbit(i) = i & -i. A Fenwick index stores the sum of the lowbit(i) elements ending at i.',
    objectives: [
      'Build a Fenwick tree from an array.',
      'Compute prefix sums with lowbit jumps.',
      'Apply point updates to covering indexes.',
      'Explain the O(log n) bound.',
    ],
    ideas: [
      { title: 'Lowbit blocks', body: 'Index 6 (binary 110) has lowbit 2 and covers two elements: indexes 5 and 6 in one-based indexing.' },
      { title: 'Prefix query', body: 'Subtract lowbit repeatedly: 7 to 6 to 4 to 0, adding the blocks that partition the prefix.' },
      { title: 'Update path', body: 'Add lowbit to climb from an index to every block that contains it.' },
    ],
    complexity: { time: 'O(log n) query/update', space: 'O(n)', why: 'Each step removes or adds the lowest set bit, so at most log n steps occur.' },
    steps: [
      { title: 'Start at the target index', detail: 'A prefix query for index 7 begins at 7.' },
      { title: 'Add the block', detail: 'Add tree[7], which covers exactly the last one element.' },
      { title: 'Jump by lowbit', detail: '7 -> 6 -> 4 -> 0 visits disjoint blocks that cover the prefix.' },
      { title: 'Update upward', detail: 'A point update climbs 5 -> 6 -> 8 and refreshes every covering block.' },
    ],
    mistakes: ['Mixing zero-based and one-based indexes.', 'Using lowbit incorrectly for odd and even indexes.', 'Forgetting to update every covering block.'],
    takeaways: ['Fenwick trees are compact prefix-sum structures.', 'Lowbit drives both query and update.', 'Both operations are logarithmic.'],
    code: {
      cpp: `struct Fenwick {
  vector<int> tree;
  Fenwick(vector<int>& a) : tree(a.size() + 1, 0) {
    for (int i = 0; i < (int)a.size(); i++) add(i, a[i]);
  }
  void add(int index, int delta) {
    for (int i = index + 1; i < (int)tree.size(); i += i & -i) tree[i] += delta;
  }
  int prefix(int index) {
    int sum = 0;
    for (int i = index + 1; i > 0; i -= i & -i) sum += tree[i];
    return sum;
  }
};`,
      python: `class Fenwick:
    def __init__(self, values):
        self.tree = [0] * (len(values) + 1)
        for i, value in enumerate(values):
            self.add(i, value)

    def add(self, index, delta):
        i = index + 1
        while i < len(self.tree):
            self.tree[i] += delta
            i += i & -i

    def prefix(self, index):
        total, i = 0, index + 1
        while i > 0:
            total += self.tree[i]
            i -= i & -i
        return total`,
      java: `class Fenwick {
  int[] tree;
  Fenwick(int[] values) {
    tree = new int[values.length + 1];
    for (int i = 0; i < values.length; i++) add(i, values[i]);
  }
  void add(int index, int delta) {
    for (int i = index + 1; i < tree.length; i += i & -i) tree[i] += delta;
  }
  int prefix(int index) {
    int sum = 0;
    for (int i = index + 1; i > 0; i -= i & -i) sum += tree[i];
    return sum;
  }
}`,
    },
    codeNote: 'The public API uses zero-based indexes; the internal tree is one-based to make lowbit arithmetic work cleanly.',
  },
];
