def partition(values, low, high):
    pivot = values[high]
    boundary = low

    for index in range(low, high):
        if values[index] < pivot:
            values[boundary], values[index] = values[index], values[boundary]
            boundary += 1

    values[boundary], values[high] = values[high], values[boundary]
    return boundary

def quick_sort(values, low, high):
    if low < high:
        pivot_index = partition(values, low, high)
        quick_sort(values, low, pivot_index - 1)
        quick_sort(values, pivot_index + 1, high)
    return values

numbers = [10, 7, 8, 9, 1, 5]
print(quick_sort(numbers, 0, len(numbers) - 1))
