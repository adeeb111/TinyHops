from math import exp

# What "it" is looking for, and what the earlier words offer.
question = [2, 1]                  # a thing: 2 points, a problem: 1 point
labels = {"modem": [1, 0], "cable": [1, 2], "loose": [0, 1]}

scores = {}
for word, label in labels.items():
    scores[word] = question[0] * label[0] + question[1] * label[1]
print("scores:", scores)

total = sum(exp(s) for s in scores.values())
for word, s in scores.items():
    print(f"{word}: {100 * exp(s) / total:.0f}%")
