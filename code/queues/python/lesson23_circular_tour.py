def can_complete_circuit(gas,cost):
    start=tank=deficit=0
    for i,(g,c) in enumerate(zip(gas,cost)):
        tank += g-c
        if tank < 0:
            deficit += tank; start = i+1; tank = 0
    return start if tank+deficit >= 0 else -1
