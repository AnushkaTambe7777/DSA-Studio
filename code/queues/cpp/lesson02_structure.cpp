struct Queue { int arr[100], front=-1, rear=-1; };
bool isEmpty(Queue &q){ return q.front==-1; }
bool isFull(Queue &q){ return q.rear==99; }
