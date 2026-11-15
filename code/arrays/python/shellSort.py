def shell_sort(values):
    n = len(values)
    gap = n // 2

    while gap > 0:
        for index in range(gap, n):
            key = values[index]
            position = index

            # Insertion sort inside the gap-separated chain.
            while position >= gap and values[position - gap] > key:
                values[position] = values[position - gap]
                position -= gap

            values[position] = key
        gap //= 2
    return values

print(shell_sort([12, 34, 54, 2, 3]))  # [2, 3, 12, 34, 54]
