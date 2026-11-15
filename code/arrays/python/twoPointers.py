def two_sum_sorted(values, target):
    left = 0
    right = len(values) - 1

    while left < right:
        current_sum = values[left] + values[right]

        if current_sum == target:
            return left, right
        elif current_sum < target:
            left += 1       # need a larger sum
        else:
            right -= 1      # need a smaller sum

    return -1, -1

numbers = [1, 2, 3, 4, 6, 8, 11]
print(two_sum_sorted(numbers, 10))  # (3, 4) -> 4 + 6
