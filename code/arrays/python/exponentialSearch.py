def binary_search_range(values, target, low, high):
    while low <= high:
        mid = (low + high) // 2
        if values[mid] == target:
            return mid
        elif values[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

def exponential_search(values, target):
    n = len(values)
    if n == 0:
        return -1
    if values[0] == target:
        return 0

    # Double the bound until it covers the target.
    bound = 1
    while bound < n and values[bound] < target:
        bound *= 2

    low = bound // 2
    high = min(bound, n - 1)
    return binary_search_range(values, target, low, high)

data = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512]
print(exponential_search(data, 64))  # 6
