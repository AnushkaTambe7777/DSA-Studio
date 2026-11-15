def counting_sort(values):
    if not values:
        return []

    smallest = min(values)
    largest = max(values)
    counts = [0] * (largest - smallest + 1)

    for value in values:
        counts[value - smallest] += 1

    output = []
    for offset, count in enumerate(counts):
        output.extend([smallest + offset] * count)
    return output

print(counting_sort([4, 2, 2, 8, 3, 3, 1]))
