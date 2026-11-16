def preorder(node, out=None):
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
    return out
