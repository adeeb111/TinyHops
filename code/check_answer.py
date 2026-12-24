import json

email = "Hi, I paid the bill twice and since Monday my internet is down. Regards, Nadia"
PILES = ["Faults", "Billing", "Moving", "Unclear"]

# Four answers, the way a model could send them back.
answers = [
    '{"quote": "my internet is down", "pile": "Faults", "customer_number": null}',
    '{"quote": "my internet is down", "pile": "Outages", "customer_number": null}',
    '{"quote": "my modem is broken", "pile": "Faults", "customer_number": null}',
    '{"quote": "my internet is down", "pile": "Faults", "customer_number": "10000"}',
]

def check(text):
    answer = json.loads(text)
    if answer["pile"] not in PILES:
        return "no such pile: " + answer["pile"]
    if answer["quote"] not in email:
        return "the email never says: " + answer["quote"]
    number = answer["customer_number"]
    if number is not None and number not in email:
        return "made-up customer number: " + number
    return "ok, goes to " + answer["pile"]

for text in answers:
    print(check(text))
