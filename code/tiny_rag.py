# A search engine for four help pages. No libraries needed.
pages = {
    "Slow connection": "if your connection is slow restart the box then run a speed test",
    "Error codes":     "err-4471 means the modem has lost its signal check the cable",
    "Billing dates":   "the bill is sent on the first day and covers one month",
    "Moving house":    "tell us two weeks before you move and we transfer your service",
}
# Where each page sits on our hand-drawn map of meaning.
spot = {"Slow connection": (2, 8), "Error codes": (4, 6),
        "Billing dates": (9, 2), "Moving house": (8, 8)}

def by_words(question):
    score = {}
    for name, text in pages.items():
        score[name] = 0
        for word in question.lower().split():
            if word in text.split():
                pages_with_word = sum(word in t.split() for t in pages.values())
                score[name] += 1 / pages_with_word      # rare word, more points
    return sorted(pages, key=lambda n: -score[n])

def by_meaning(point):
    x, y = point
    return sorted(pages, key=lambda n: (spot[n][0] - x)**2 + (spot[n][1] - y)**2)

def merge(list1, list2):
    points = {n: 1/(60 + list1.index(n) + 1) + 1/(60 + list2.index(n) + 1) for n in pages}
    return sorted(points.items(), key=lambda item: -item[1])

question = "the modem says err-4471 and my internet is crawling"
words = by_words(question)
meaning = by_meaning((2.6, 7.4))

print("By words:  ", words)
print("By meaning:", meaning)
for name, p in merge(words, meaning):
    print(f"{p * 1000:5.1f}  {name}")
