def analyze(node):
    if node is None:
        return {"size": 0, "height": -1, "leaves": 0}
    left = analyze(node.left)
    right = analyze(node.right)
    return {
        "size": 1 + left["size"] + right["size"],
        "height": 1 + max(left["height"], right["height"]),
        "leaves": left["leaves"] + right["leaves"] + (node.left is None and node.right is None),
    }
