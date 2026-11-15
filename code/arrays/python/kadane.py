def max_subarray_sum(values):
    if not values:
        return 0

    current_sum = values[0]
    best_sum = values[0]

    for value in values[1:]:
        # Extend the current run, or start fresh at this value.
        current_sum = max(value, current_sum + value)
        best_sum = max(best_sum, current_sum)

    return best_sum

numbers = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
print(max_subarray_sum(numbers))  # 6 -> [4, -1, 2, 1]
