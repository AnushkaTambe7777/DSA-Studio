def heapify(values, size, root):
    largest = root
    left = 2 * root + 1
    right = 2 * root + 2

    if left < size and values[left] > values[largest]:
        largest = left
    if right < size and values[right] > values[largest]:
        largest = right

    if largest != root:
        values[root], values[largest] = values[largest], values[root]
        heapify(values, size, largest)

def heap_sort(values):
    n = len(values)
    for root in range(n // 2 - 1, -1, -1):
        heapify(values, n, root)

    for end in range(n - 1, 0, -1):
        values[0], values[end] = values[end], values[0]
        heapify(values, end, 0)
    return values

print(heap_sort([12, 11, 13, 5, 6, 7]))  # [5, 6, 7, 11, 12, 13]
