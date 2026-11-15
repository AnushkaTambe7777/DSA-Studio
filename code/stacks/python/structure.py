class StackNode:
    def __init__(self, data):
        self.data = data
        self.next = None

class Stack:
    def __init__(self):
        self.top = None  # stack tracks only TOP

    def is_empty(self):
        return self.top is None

st = Stack()
print(st.is_empty())  # True
st.top = StackNode(42)
print(st.top.data)    # 42
