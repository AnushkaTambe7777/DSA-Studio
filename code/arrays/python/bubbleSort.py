def bubble_sort(values):
    n = len(values)
    for pass_number in range(n - 1):
        swapped = False
        for index in range(n - 1 - pass_number):
            if values[index] > values[index + 1]:
                values[index], values[index + 1] = (
                    values[index + 1],
                    values[index],
                )
                swapped = True
        if not swapped:
            break  # already sorted
    return values

print(bubble_sort([5, 1, 4, 2, 8]))  # [1, 2, 4, 5, 8]
