rooms, real_hours = 2, 6      # one job from the past
knob = 1.0                    # our first guess: 1 hour per room
rate = 0.1                    # how boldly we turn the knob

for step in range(1, 9):
    guess = knob * rooms
    error = real_hours - guess
    knob = knob + rate * error * rooms
    print(f"step {step}: guessed {guess:.2f} hours, off by {error:.2f}, knob is now {knob:.2f}")
