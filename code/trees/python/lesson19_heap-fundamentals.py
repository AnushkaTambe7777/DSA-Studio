def is_max_heap(a):
    for i, value in enumerate(a):
        left, right = 2 * i + 1, 2 * i + 2
        if left < len(a) and value < a[left]:
            return False
        if right < len(a) and value < a[right]:
            return False
    return True

def parent(i): return (i - 1) // 2
def left(i): return 2 * i + 1
def right(i): return 2 * i + 2
