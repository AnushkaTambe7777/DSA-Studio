def max_window_sum(values, window_size):
    if window_size > len(values):
        return None

    current_sum = sum(values[:window_size])
    best_sum = current_sum

    for start in range(1, len(values) - window_size + 1):
        leaving = values[start - 1]
        entering = values[start + window_size - 1]
        current_sum = current_sum - leaving + entering
        best_sum = max(best_sum, current_sum)

    return best_sum

print(max_window_sum([2, 1, 5, 1, 3, 2], 3))  # 9
