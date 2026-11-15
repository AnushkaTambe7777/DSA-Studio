def insertion_sort(values):
    for index in range(1, len(values)):
        key = values[index]
        position = index - 1

        # Shift larger values one slot to the right.
        while position >= 0 and values[position] > key:
            values[position + 1] = values[position]
            position -= 1

        values[position + 1] = key
    return values

print(insertion_sort([12, 11, 13, 5, 6]))  # [5, 6, 11, 12, 13]
