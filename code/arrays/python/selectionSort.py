def selection_sort(values):
    n = len(values)
    for start in range(n - 1):
        min_index = start
        for index in range(start + 1, n):
            if values[index] < values[min_index]:
                min_index = index
        if min_index != start:
            values[start], values[min_index] = values[min_index], values[start]
    return values

print(selection_sort([64, 25, 12, 22, 11]))  # [11, 12, 22, 25, 64]
