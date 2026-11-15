# A Python list is dynamic and stores references to objects.
# This model shows the address formula conceptually.
values = [10, 20, 30, 40]
base_address = 4096
element_size = 4  # hypothetical number of bytes per slot

for index, value in enumerate(values):
    address = base_address + index * element_size
    print(f"A[{index}] = {value} at address {address}")

# address = base + (index * element_size)
