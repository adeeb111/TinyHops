# Learn to sort helpdesk mail from examples. No libraries needed.
examples = [
    ("Fault",   "my internet is down again"),
    ("Fault",   "modem light is red and wifi is down"),
    ("Fault",   "internet is slow and the modem is hot"),
    ("Billing", "my bill is too high this month"),
    ("Billing", "please send the bill for march again"),
    ("Billing", "i paid the bill twice"),
]
count = {"Fault": {}, "Billing": {}}
for label, text in examples:
    for word in text.split():
        count[label][word] = count[label].get(word, 0) + 1

def sort_mail(text):
    points = {label: 0 for label in count}
    for word in text.split():
        for label in count:
            points[label] += count[label].get(word, 0)
    return points

print("down:", count["Fault"].get("down", 0), count["Billing"].get("down", 0))
print("bill:", count["Fault"].get("bill", 0), count["Billing"].get("bill", 0))
print(sort_mail("the modem is down"))
print(sort_mail("question about the bill"))
