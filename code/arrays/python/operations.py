def traverse(values):
    for index in range(len(values)):
        print(f"index={index}, value={values[index]}")

def access(values, index):
    if 0 <= index < len(values):
        return values[index]
    return None

def update(values, index, new_value):
    if 0 <= index < len(values):
        values[index] = new_value

def insert_at(values, index, value):
    values.append(0)                 # make room
    for position in range(len(values) - 1, index, -1):
        values[position] = values[position - 1]
    values[index] = value

def delete_at(values, index):
    for position in range(index, len(values) - 1):
        values[position] = values[position + 1]
    values.pop()
