def radix_sort(values):
    if not values:
        return values

    highest = max(values)
    place = 1

    while highest // place > 0:
        buckets = [[] for _ in range(10)]
        for value in values:
            digit = (value // place) % 10
            buckets[digit].append(value)

        values[:] = [value for bucket in buckets for value in bucket]
        place *= 10

    return values

print(radix_sort([170, 45, 75, 90, 802, 24, 2, 66]))
