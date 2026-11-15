import math

def jump_search(values, target):
    n = len(values)
    if n == 0:
        return -1

    block_size = int(math.sqrt(n))
    previous = 0
    current = min(block_size, n) - 1

    # Jump forward until the block may contain the target.
    while values[current] < target:
        previous = current + 1
        current = min(current + block_size, n - 1)
        if previous >= n:
            return -1

    # Linear scan inside the chosen block.
    for index in range(previous, current + 1):
        if values[index] == target:
            return index
        if values[index] > target:
            break
    return -1

data = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21]
print(jump_search(data, 13))  # 6
