import math

def max_nodes_at_level(level):
    return 1 << level

def max_nodes_in_tree(height):
    return (1 << (height + 1)) - 1

def min_height(n):
    return -1 if n == 0 else math.floor(math.log2(n))

def max_height(n):
    return n - 1
