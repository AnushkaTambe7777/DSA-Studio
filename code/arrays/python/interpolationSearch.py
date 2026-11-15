def interpolation_search(values, target):
    low = 0
    high = len(values) - 1

    while low <= high and values[low] <= target <= values[high]:
        if values[high] == values[low]:
            return low if values[low] == target else -1

        # Estimate where the target should be.
        position = low + ((target - values[low]) * (high - low)) // (
            values[high] - values[low]
        )

        if values[position] == target:
            return position
        elif values[position] < target:
            low = position + 1
        else:
            high = position - 1

    return -1

data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
print(interpolation_search(data, 70))  # 6
