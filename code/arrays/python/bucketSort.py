def bucket_sort(values):
    if not values:
        return []

    bucket_count = max(1, int(len(values) ** 0.5))
    smallest = min(values)
    largest = max(values)
    width = (largest - smallest + 1) / bucket_count

    buckets = [[] for _ in range(bucket_count)]
    for value in values:
        index = min(bucket_count - 1, int((value - smallest) / width))
        buckets[index].append(value)

    output = []
    for bucket in buckets:
        output.extend(sorted(bucket))
    return output

print(bucket_sort([42, 15, 7, 23, 9, 31]))
