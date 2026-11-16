class Fenwick:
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
        return total
