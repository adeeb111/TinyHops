each = 500          # tokens added by one question plus its answer
plain = cached = 0

for turn in range(1, 41):
    old = each * (turn - 1)         # everything said before
    plain += old + each             # read it all at the full price
    cached += old * 0.05 + each * 1.25    # old part from the cache
    if turn in (1, 2, 10, 40):
        print(f"turn {turn:2}: on the desk {old + each:6,}   "
              f"paid {plain:7,}   with cache {cached:6,.0f}")
