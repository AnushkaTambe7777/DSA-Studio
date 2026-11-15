from collections import Counter

def frequency_count(values):
    counts = {}
    for value in values:
        counts[value] = counts.get(value, 0) + 1
    return counts

numbers = [4, 2, 4, 7, 2, 4, 9]
counts = frequency_count(numbers)
print(counts)  # {4: 3, 2: 2, 7: 1, 9: 1}

# Python also has a ready-made helper:
print(Counter(numbers))
