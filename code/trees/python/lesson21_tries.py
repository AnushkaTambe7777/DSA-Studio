class TrieNode:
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
    return root.terminal
