def build_prefix(values):
    # prefix[i] is the sum of the first i values.
    prefix = [0] * (len(values) + 1)
    for index, value in enumerate(values):
        prefix[index + 1] = prefix[index] + value
    return prefix

def range_sum(prefix, left, right):
    # Inclusive range [left, right].
    return prefix[right + 1] - prefix[left]

numbers = [3, 1, 4, 1, 5, 9]
prefix = build_prefix(numbers)
print(prefix)                 # [0, 3, 4, 8, 9, 14, 23]
print(range_sum(prefix, 1, 4))  # 11
