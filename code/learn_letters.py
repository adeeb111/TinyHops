from math import exp, log

names = "anna emma nora clara lena mina marco mario leon liam omar amir".split()
letters = ".aceilmnor"
pairs = []                    # every letter with the one that follows
for name in names:
    text = "." + name + "."
    for i in range(len(text) - 1):
        pairs.append((letters.index(text[i]), letters.index(text[i + 1])))

# One knob for every pair of letters. All at zero: it knows nothing yet.
N = len(letters)
knobs = [[0.0] * N for i in range(N)]

rate = 3                      # how far do we turn the knobs each time?

for step in range(1, 31):
    turn = [[0.0] * N for i in range(N)]
    wrong = 0
    for a, b in pairs:
        points = [exp(k) for k in knobs[a]]
        total = sum(points)
        wrong = wrong - log(points[b] / total)
        for j in range(N):    # which way should each knob go?
            turn[a][j] += (1 if j == b else 0) - points[j] / total
    for a in range(N):
        for j in range(N):
            knobs[a][j] += rate * turn[a][j]
    if step == 1 or step % 5 == 0:
        print("round", step, " mistake", round(wrong / len(pairs), 2))
