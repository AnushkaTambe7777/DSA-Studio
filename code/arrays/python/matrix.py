matrix = [
    [10, 20, 30, 40],
    [50, 60, 70, 80],
    [90, 100, 110, 120],
]

def traverse_row_wise(grid):
    rows = len(grid)
    cols = len(grid[0])
    for row in range(rows):
        for col in range(cols):
            print(f"M[{row}][{col}] = {grid[row][col]}")

def traverse_column_wise(grid):
    rows = len(grid)
    cols = len(grid[0])
    for col in range(cols):
        for row in range(rows):
            print(f"M[{row}][{col}] = {grid[row][col]}")

traverse_row_wise(matrix)
