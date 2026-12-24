# 100 emails. For each one: how sure the small model is, and who gets it right.
emails = []
for i in range(100):
    sure = (i * 37 % 100) / 100
    small_right = sure > 0.40 or i % 4 == 0
    big_right = i % 33 != 5
    emails.append((sure, small_right, big_right))

SMALL, BIG = 1, 20            # what one email costs, in cents per 100

def sort_all(limit):
    right = cost = sent_on = 0
    for sure, small_right, big_right in emails:
        cost += SMALL
        if sure >= limit:
            right += small_right
        else:                 # not sure enough: ask the big model
            cost += BIG
            sent_on += 1
            right += big_right
    return right, cost, sent_on

limit = 0.10

right, cost, sent_on = sort_all(limit)
print("sent to the big model:", sent_on)
print("right:", right, "of 100")
print("cost: ", cost)
print("big model for all:", 100 * BIG)
