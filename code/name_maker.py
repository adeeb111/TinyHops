# The training data: forty first names, all in small letters.
data = """anna emma nora clara laura maria sara lena lina mina
marco mario dario leon liam noah milan adam omar amir
karim samir nadia nadine marina martina carina karin colin robin
dora flora thora toma thomas jonas lucas marcus julian adrian"""
names = data.split()

# Training: write down which letter came after what we saw.
def train(look_back):
    model = {}
    for name in names:
        text = "." * look_back + name + "."
        for i in range(look_back, len(text)):
            seen = text[i - look_back:i]
            if seen not in model:
                model[seen] = []
            model[seen].append(text[i])
    return model

# Writing: start with nothing, pick a next letter, and repeat.
dice = 7
def write(model, look_back):
    global dice
    text = "." * look_back
    while len(text) < 14:
        dice = (dice * 1103 + 12345) % 65536
        options = model[text[len(text) - look_back:]]
        letter = options[dice // 7 % len(options)]
        if letter == ".":
            break
        text = text + letter
    return text.replace(".", "")

look_back = 1   # letters it sees

model = train(look_back)
copies = 0
for n in range(8):
    name = write(model, look_back)
    if name in names:
        copies = copies + 1
        name = name + "  (copied)"
    print(name)
print("copies:", copies, "of 8")
