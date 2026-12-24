import random
random.seed(4)

def test(emails, truly_right=0.80):
    right = sum(random.random() < truly_right for _ in range(emails))
    return round(100 * right / emails)

print(" 20 emails:", [test(20) for _ in range(8)])
print("500 emails:", [test(500) for _ in range(8)])
