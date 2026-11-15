def linear_search(values, target):
    """Return the index of target, or -1 if it is absent."""
    for index in range(len(values)):
        if values[index] == target:
            return index
    return -1

numbers = [12, 7, 25, 3, 18]
print(linear_search(numbers, 25))  # 2
print(linear_search(numbers, 99))  # -1
