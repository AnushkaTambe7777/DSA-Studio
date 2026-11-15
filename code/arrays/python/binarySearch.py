def binary_search(values, target):
    """Iterative binary search on a sorted list."""
    low = 0
    high = len(values) - 1

    while low <= high:
        mid = (low + high) // 2
        if values[mid] == target:
            return mid
        elif values[mid] < target:
            low = mid + 1   # discard the left half
        else:
            high = mid - 1  # discard the right half

    return -1

sorted_values = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print(binary_search(sorted_values, 23))  # 5
