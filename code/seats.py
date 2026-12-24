from collections import deque

answers = [20, 200, 30, 180, 25, 40, 160, 20, 30, 150, 25, 40]   # length in tokens

# Bus 1: everybody gets out at the last stop.
wait_for_all = sum(max(answers[i:i + 4]) for i in range(0, len(answers), 4))

# Bus 2: as soon as a seat is free, the next one gets in.
queue, seats, steps = deque(answers), [], 0
while queue or seats:
    while queue and len(seats) < 4:
        seats.append(queue.popleft())
    seats = [left - 1 for left in seats if left > 1]
    steps += 1

print("everybody waits for the slowest:", wait_for_all, "steps")
print("empty seats are filled at once: ", steps, "steps")
