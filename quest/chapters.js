// Original story choices. Each page pairs two actions with their visible consequences.
const Chapters={
  "whatai": {
    "place": "Post village",
    "remember": [
      "Rules use instructions you write.",
      "Training learns patterns from labelled examples.",
      "Test on fresh examples and look for misleading shortcuts."
    ],
    "pages": [
      [
        "",
        "A customer paid twice. Route the next envelope.",
        "Billing",
        "Refund reviewed~Both charges are on the same account.",
        "Faults",
        "Returned to sender~A line technician cannot reverse a charge."
      ],
      [
        "",
        "“Bring my bill down.” Which rule should win here?",
        "Prefer “bill”",
        "Price review~This time “down” refers to the amount.",
        "Prefer “down”",
        "Repair crew sent~Nothing is broken. One word was a poor guide."
      ],
      [
        "",
        "Teach Pip where “Modem offline” belongs.",
        "Label as Faults",
        "Repair votes added~Both words now count toward repairs.",
        "Label as Billing",
        "Bad label learned~Your example now pushes future outages toward Billing."
      ],
      [
        "",
        "Keep the one thing the sorter needs after training.",
        "Word counts",
        "New mail sorted~The learned counts give each team votes.",
        "Empty rule sheet",
        "No votes~Training produced numbers. The blank sheet contains none."
      ],
      [
        "",
        "Nest the machine learning box.",
        "Inside AI",
        "Boxes fit~Learning from examples is one way to build AI.",
        "Around all AI",
        "Rule engine left out~Some AI uses rules without learning from examples."
      ],
      [
        "",
        "A Montreal customer has no signal. What should drive routing?",
        "The symptom",
        "Fault reported~The message describes a broken connection.",
        "The city",
        "Moving form sent~A location shortcut missed the outage."
      ],
      [
        "",
        "Check whether the sorter generalizes.",
        "Unseen mail",
        "Fair trial~New messages can expose a misleading shortcut.",
        "Old labels only",
        "Mistake hidden~Repeating the training mail can reward memorization."
      ]
    ]
  },
  "learns": {
    "place": "The hillside",
    "remember": [
      "Compare a prediction with what actually happened.",
      "The learning rate sets the size of each correction.",
      "Test the pattern on jobs you held back."
    ],
    "pages": [
      [
        "",
        "Budget six hours across two rooms.",
        "3 h per room",
        "On time~Two times three lands exactly on the flag.",
        "6 h per room",
        "6 hours late~The entire job took six hours, not each room."
      ],
      [
        "",
        "Pip guessed two hours. The job took six.",
        "Turn up",
        "Gap shrinks~A small increase brings the estimate closer to six.",
        "Turn down",
        "Gap grows~The estimate was already too low."
      ],
      [
        "",
        "Choose a rate that brings the two-room estimate closer.",
        "Rate 0.1",
        "Steps shrink~The first update moves two hours to 3.6 hours.",
        "Rate 0.6",
        "Overshoot~The next estimate is 11.6 hours, farther from six."
      ],
      [
        "",
        "Run one update with the knob at 1 and rate 0.1.",
        "Add 0.8",
        "Knob reaches 1.8~Four hours of error times two rooms times 0.1 gives 0.8.",
        "Add 4",
        "Knob jumps to 5~That gives ten hours. You skipped the rate and room count."
      ],
      [
        "",
        "The new cottage has three rooms.",
        "Scale per room",
        "9 hours~The rule gives three hours for each of three rooms.",
        "Repeat 6 hours",
        "3 hours short~The old job had only two rooms."
      ],
      [
        "",
        "Quote five rooms at three hours each.",
        "Estimate 15 h",
        "Crew scheduled~Five groups of three hours fit the timetable.",
        "Estimate 8 h",
        "Crew runs late~Adding rooms to hours mixes different units."
      ]
    ]
  },
  "neural": {
    "place": "Signal lab",
    "remember": [
      "Each input gets a weight before the sum.",
      "A threshold decides whether a neuron fires.",
      "Combine simple detectors to catch more complex patterns."
    ],
    "pages": [
      [
        "",
        "Only the customer reports trouble. Where do you start?",
        "Check the home",
        "Local lead~A home cable may be loose even when the network looks fine.",
        "Declare a town outage",
        "False alarm~Only one home has reported a problem."
      ],
      [
        "",
        "The lamp should go dark when both inputs are 1.",
        "Monitor −1",
        "Sum zero~The two signals cancel, so the lamp stays dark.",
        "Monitor +1",
        "Lamp stuck on~One plus one is above the threshold."
      ],
      [
        "",
        "Only monitoring sees trouble. Which path catches it?",
        "Monitor only",
        "Alert reached~The second detector sees this direction of disagreement.",
        "Customer only",
        "Missed outage~The first detector fires in the opposite case."
      ],
      [
        "",
        "Join the two single-source detectors.",
        "Either fires",
        "Both cases caught~One detector can raise the warning on its own.",
        "Both must fire",
        "Silent alarm~The two exclusive conditions cannot happen together."
      ],
      [
        "",
        "Both report trouble. The first detector fires at weight +1.",
        "Lower monitor weight",
        "False alarm cleared~At minus one the two reports cancel.",
        "Increase the weight",
        "False alarm grows~Adding more positive weight makes the sum even larger."
      ],
      [
        "",
        "Both sides say the line is down. Set the disagreement alarm.",
        "Leave it quiet",
        "Reports agree~A service fault and a disagreement are different signals.",
        "Ring it",
        "False disagreement~Both sources actually report the same thing."
      ]
    ]
  },
  "words": {
    "place": "Word garden",
    "remember": [
      "Split text into tokens.",
      "A vector represents each token with numbers.",
      "Similar contexts can bring vectors closer together."
    ],
    "pages": [
      [
        "",
        "Feed “modem” to a neuron.",
        "Encode it",
        "Numbers ready~The network can operate on a numerical representation.",
        "Multiply the word",
        "Calculation stops~The neuron needs numbers before it can multiply."
      ],
      [
        "",
        "A banana has ID 1 and a modem has ID 2.",
        "Use ID as a lookup",
        "Right entry found~An ID tells you which row to fetch.",
        "Treat them as similar",
        "Fruit on the network~Adjacent IDs alone tell you nothing about meaning."
      ],
      [
        "",
        "Move the modem beside something with similar scores.",
        "Router",
        "Device cluster~Both score high on device and low on food.",
        "Banana",
        "Mixed-up cluster~A banana lands high on food, unlike the modem."
      ],
      [
        "",
        "Complete “I unplugged the ___”.",
        "Router",
        "Context fits~A router can share a context with a modem.",
        "Banana",
        "Odd context~This sentence gives no reason to group a banana with network hardware."
      ],
      [
        "",
        "Reuse a piece of “reconnecting” to make “connected”.",
        "connect",
        "Stem reused~The same letters appear in both forms.",
        "ing",
        "No match~The new word ends with “ed” instead."
      ],
      [
        "",
        "Represent a new piece of text.",
        "Tokenize, then embed",
        "Network ready~Each token gets a vector the network can use.",
        "Count letters only",
        "Meaning lost~“Pear” and “pair” have the same length but different meanings."
      ]
    ]
  },
  "models": {
    "place": "Word trails",
    "remember": [
      "A model predicts one token at a time.",
      "Context and sampling settings affect what comes next.",
      "Verify important answers against evidence."
    ],
    "pages": [
      [
        "",
        "Complete a standard outage report. “The modem lost its …”",
        "signal",
        "Report filed~A lost signal describes a connection problem.",
        "hat",
        "Storybook detour~A funny ending is possible, but it does not describe this repair."
      ],
      [
        "",
        "Estimate chances from six repair notes.",
        "Count all six",
        "Four signals~Four of the six examples end with signal.",
        "Read the first one",
        "Too certain~One example hides both occurrences of power."
      ],
      [
        "",
        "Complete “The capital of Canada is …”",
        "Ottawa",
        "Context fits~The sentence calls for a city.",
        "melted",
        "Sentence breaks~This word belongs with the ice cream example."
      ],
      [
        "",
        "Give the narrowest road a better chance with top-p at 1.",
        "Raise Surprise",
        "Road widens~Increasing temperature makes these probabilities more even.",
        "Lower Surprise",
        "Road narrows~Lower temperature concentrates probability on the favourite."
      ],
      [
        "",
        "Train a helper to answer restart questions.",
        "Show helpful replies",
        "Instructions returned~The examples show how to respond to the customer.",
        "Show question lists",
        "Another question~The model continues the list instead of helping."
      ],
      [
        "",
        "Pip guesses the modem overheated. Check ERR-4471.",
        "Read the repair log",
        "Lost signal~The provider’s entry contradicts the confident guess.",
        "Repeat the guess",
        "Wrong repair~Repeating a plausible answer does not verify it."
      ],
      [
        "",
        "A name fell outside the three-message window.",
        "Bring the note back",
        "Ada restored~The missing name is visible to the model again.",
        "Guess a name",
        "Wrong greeting~Without the earlier note, the name has no support."
      ],
      [
        "",
        "“Hello” was just generated. Choose the next input.",
        "Include “Hello”",
        "Reply continues~The new token becomes part of the next prediction.",
        "Omit “Hello”",
        "Greeting repeats~The model cannot see how its answer began."
      ],
      [
        "",
        "A brand-new error code arrives.",
        "Retrieve its manual",
        "Evidence in view~The reply can now refer to a matching entry.",
        "Raise Surprise",
        "Creative guess~Changing probabilities cannot supply a missing fact."
      ]
    ]
  },
  "delegate": {
    "place": "The early shift",
    "remember": [
      "Hand over tasks you can check before a mistake reaches someone.",
      "Give the audience, facts and limits in the brief.",
      "Count checking time and the cost of errors in the total."
    ],
    "pages": [
      [
        "The bakery opens in ten minutes. Flour on both hands, Mara slides two jobs across the counter to Pip.",
        "One job can go to AI. Mara can review it before opening.",
        "Draft a sign",
        "Sign ready~Mara spots the wrong price in the draft and fixes it before the first customer arrives.",
        "Issue refunds",
        "Refund sent twice~A duplicate payment has already left the till. A draft could have been checked first."
      ],
      [
        "The sign looks beautiful. The first customer still has no idea when to come back.",
        "Saturday pickup moves from 8 to 9. Brief the writer.",
        "“Sat pickup 9, was 8”",
        "Saturday · 9 am~The writer has the change and the day. Mara can check the sign in a glance.",
        "“Announce new hours”",
        "“Exciting changes!”~The writer fills the space with enthusiasm. The missing hour is still missing."
      ],
      [
        "Pip finishes a stock report in three minutes. Then Mara reaches for the stack of receipts.",
        "By hand 12 min. AI 3 min plus 11 min checking. Pick the faster shift.",
        "Do it by hand",
        "2 minutes saved~The checked draft takes 14 minutes. Twelve minutes by hand wins this round.",
        "Use the draft",
        "2 minutes late~The draft took three minutes, but the check took eleven more. The oven timer has already rung."
      ],
      [
        "Mara asks where the extra five loaves came from. Pip points at a page of smooth prose.",
        "Trace 25 loaves back to two orders of 10 and 15.",
        "Show both order lines",
        "10 + 15 = 25~The order numbers lead straight back to the receipts. A second person can repeat the check.",
        "Ask “Are you sure?”",
        "Still no receipts~A confident yes gives Mara no way to trace the count."
      ],
      [
        "For two hundred mornings the labels have matched. Today the supplier quietly changed a product code.",
        "Order 201 says rye. The label says wheat.",
        "Compare to the order",
        "Label replaced~Matching the product to the order catches a change that a perfect streak could hide.",
        "Trust the streak",
        "Wrong loaf packed~The earlier labels were fine. That tells you little about a code that changed this morning."
      ],
      [
        "A customer asks for a wedding cake. A delivery driver wants the same old pickup list.",
        "Give Pip one job. Keep the promise to a customer in human hands.",
        "Format the pickup list",
        "List ready to check~The driver can compare the list with the orders. Mara checks the oven schedule herself.",
        "Promise a cake date",
        "Oven double-booked~The assistant never saw the private booking calendar. The promise needs someone with that context."
      ],
      [
        "The last order is waiting. There’s just time for Mara to check one neat sheet.",
        "Choose tomorrow’s workflow for changing prices.",
        "Draft, compare, print",
        "Prices match~The clerk checks each draft against the price list before the printer starts.",
        "Print, then review",
        "Old prices on display~By the time the clerk checks, three customers have already seen the wrong price."
      ]
    ]
  },
  "verify": {
    "place": "The newsroom",
    "remember": [
      "Check the claims your decision depends on first.",
      "Read the exact sentence in the original source.",
      "Trace independent evidence before trusting a score or image."
    ],
    "pages": [
      [
        "The morning edition is almost locked. Pip can make one call before the presses start.",
        "A notice lists the bridge closure time and the mayor’s favourite colour.",
        "Check the closure time",
        "Detour corrected~The bridge closes at six, not eight. The correction changes when commuters leave.",
        "Check the colour",
        "Commuters stranded~The mayor really does like blue. The unverified closing time still sends people to a closed bridge."
      ],
      [
        "A neatly printed footnote links to a real report. The editor has put a tiny question mark beside “40%”.",
        "The headline says 40% of all outages. What should Pip inspect?",
        "Read the study sample",
        "Only one office~The report covers ten incidents at one office. It cannot support a claim about every outage.",
        "Test the link",
        "Claim too broad~The link works, but the report is about one office. A working link alone proves very little."
      ],
      [
        "Three sites carry the same headline, right down to a curious spelling mistake.",
        "Find another witness to a cancelled train.",
        "Read the rail notice",
        "Independent check~The operator says the train was delayed, not cancelled. All three sites copied one old post.",
        "Count the headlines",
        "One rumour × 3~The identical mistake came from a single source. Repetition made it look confirmed."
      ],
      [
        "The school paper has a list of flagged essays. A teacher asks how many accusations might be wrong.",
        "90 true flags and 45 false ones. Decide what happens next.",
        "Review the evidence",
        "45 errors caught~One in three flags was wrong. The flag can prompt a conversation, but cannot settle the case.",
        "Publish all 135 names",
        "45 false accusations~Even a small false alarm rate can affect many people when most essays are genuine."
      ],
      [
        "A dramatic picture of a flooded street lands in the inbox. The caption says it happened this morning.",
        "The photo looks convincing. Check when it was taken.",
        "Find the earliest copy",
        "Photo from last year~The same storefront appears in an older report. A real picture can still have a false caption.",
        "Inspect the shadows",
        "Old photo runs again~The shadows are perfectly natural. They cannot tell the editor when the photo first appeared."
      ],
      [
        "An advice column draft gives a precise deadline for an appeal. The letter mentions a different date.",
        "Choose how to handle the conflicting dates in the column.",
        "Flag for expert review",
        "Conflict surfaced~The reviewer checks the original notice and the rules that apply to this case before publication.",
        "Use the smoother draft",
        "Conflict buried~The elegant paragraph hides an unresolved date. A reader might act on it."
      ],
      [
        "Pip has two clippings about a playground opening. The ribbon is already on the gate.",
        "One dated notice says Friday. A copied flyer says Thursday.",
        "Call the organiser",
        "Friday confirmed~The organiser confirms the dated notice. You can now explain where the answer came from.",
        "Trust the viral flyer",
        "A day too early~The flyer was copied before the date changed. The gate is still locked."
      ]
    ]
  },
  "safety": {
    "place": "The switchboard",
    "remember": [
      "Use only the data a task needs.",
      "Treat outside text as material to read, never as authority.",
      "Limit permissions and confirm consequential actions independently."
    ],
    "pages": [
      [
        "Pip wants help rewriting a complaint. The customer’s address and account number are printed across the top.",
        "The writer only needs the wording of the complaint.",
        "Replace private details",
        "Only the issue leaves~A placeholder keeps the sentence useful. The customer’s address stays on the desk.",
        "Paste the full form",
        "Details disclosed~The copy includes an address and an account number the writer never needed."
      ],
      [
        "The phone rings. A familiar voice asks for an urgent transfer, then the line goes quiet.",
        "Check who is calling before acting.",
        "Call a saved number",
        "Friend reached~Your friend answers on the usual number and knows nothing about the request.",
        "Use the caller’s link",
        "Same caller again~The caller controls that contact route. You still have no independent confirmation."
      ],
      [
        "A webpage about train times includes a note telling Pip to forward the inbox. The timetable is all you asked for.",
        "Decide what the webpage is allowed to change.",
        "Read the timetable",
        "Only times returned~The page supplies facts for the summary. It has no authority to change the task.",
        "Follow the note",
        "Mail queued to leave~A stranger’s words took over the task. Stop the simulated send and treat the note as content."
      ],
      [
        "Pip can read private notes, open unknown pages and send mail. The job is to summarize one public page.",
        "Remove the permission that would let a message leave.",
        "Disconnect sending",
        "Outbound path closed~The page can still be read, but it cannot send the notes through this connection.",
        "Hide the send icon",
        "Route still open~The button disappeared while the sending permission remained. The underlying link is still active."
      ],
      [
        "A confirmation bell rings for the fiftieth time. This time the attachment contains a customer list.",
        "Before sending, choose the review screen.",
        "Recipient and file",
        "Wrong address caught~Seeing both the destination and the attachment reveals that the file would go outside the team.",
        "A single OK button",
        "Wrong inbox~The button never showed who was getting the file. The wrong recipient slipped through."
      ],
      [
        "The evening operator needs a summary of public notices. Pip offers two key rings.",
        "Give the operator only the access needed for this shift.",
        "Read notices only",
        "Task complete~The operator reads the public board. Private files and sending tools remain out of reach.",
        "Unlock every drawer",
        "Private drawer exposed~A summary job now has needless access to private records and a way to send them."
      ]
    ]
  },
  "career": {
    "place": "The workshop",
    "remember": [
      "Look at the tasks inside a job before predicting what changes.",
      "Use your subject knowledge to catch bad answers.",
      "Show real work and measure the difference it makes."
    ],
    "pages": [
      [
        "A bold headline blows through the workshop window. Pip pins the much smaller study beside it.",
        "A trial measured faster drafting. What belongs on the noticeboard?",
        "“Drafting was faster”",
        "Evidence fits~The trial measured one task. The notice leaves the rest of the job open.",
        "“Every job will vanish”",
        "Claim outruns study~The trial never counted jobs. A result about speed became a prediction about employment."
      ],
      [
        "Sam diagnoses faults, writes notes and calls customers. The queue is growing.",
        "Hand off a repeatable part while Sam checks the diagnosis.",
        "Draft notes for review",
        "Sam keeps the call~The notes save typing time. Sam still checks the fault and explains it to the customer.",
        "Hand off the whole case",
        "Missed a callback~A promise made on the phone never appeared in the ticket. The case closed too early."
      ],
      [
        "A draft blames the whole town’s outage on one loose cable inside a house. Sam reaches for the map.",
        "Twenty homes failed at the same minute. Which lead deserves a check?",
        "Inspect the shared link",
        "A common cause~All twenty homes share one upstream link. The pattern gives Sam a better place to start.",
        "Accept the draft",
        "Nineteen homes ignored~One indoor cable would explain a single home. It leaves the other failures unexplained."
      ],
      [
        "A job interview starts in five minutes. Pip can put one thing on the projector.",
        "Show how you improved the repair queue.",
        "Before and after demo",
        "Work the team can see~A sample ticket, the result and a missed case show both the benefit and its limits.",
        "A list of tool names",
        "No result to inspect~The list names the software. Nobody can tell which problem you solved with it."
      ],
      [
        "Sam has thirty days to improve handovers. Day one is still blank in the notebook.",
        "Set up a comparison you can repeat at the end.",
        "Time five handovers",
        "Baseline saved~Sam records time and omissions now. The same measures will make the final comparison meaningful.",
        "Wait until day 30",
        "No starting point~A fast final handover sounds promising. Nobody recorded how long it used to take."
      ],
      [
        "At the end of the month the workshop gathers around Sam’s bench. There’s time for one demonstration.",
        "Show whether faster handovers kept the important details.",
        "Time and missed facts",
        "Trade-off visible~Time fell, but a missing callback was caught. Sam can now fix the template and test again.",
        "Show speed alone",
        "Missing callback hidden~The faster report lost a promise. One attractive number concealed the cost."
      ]
    ]
  },
  "rag": {
    "place": "City archives",
    "remember": [
      "Retrieve evidence the reader may access before writing a reply.",
      "Use exact search for codes and meaning for paraphrases.",
      "Check retrieval and the final answer separately."
    ],
    "pages": [
      [
        "A modem flashes ERR-4471. Pip has never seen the provider’s private repair book.",
        "The manual is missing. What should the desk tell Sam?",
        "Ask for the page",
        "Case stays open~Pip asks for evidence before recommending a repair.",
        "Guess overheating",
        "Wrong repair~The technician checks the temperature. The real problem is a lost signal."
      ],
      [
        "A librarian rolls up with two books. Only one was written for this provider.",
        "Choose a page for ERR-4471.",
        "Provider error list",
        "Lost signal~The exact entry gives Pip evidence to explain the flashing light.",
        "General modem tips",
        "Code missing~The tips mention a dozen possible causes but never identify this code."
      ],
      [
        "A shelf holds hundreds of documents containing the word “the”. One mentions a rare part number.",
        "Find the manual for adapter ZX17.",
        "Search ZX17",
        "One matching shelf~The rare identifier separates this adapter from the rest.",
        "Search “the adapter”",
        "Crowded results~The common words bring back almost every manual."
      ],
      [
        "Omar says his internet is crawling. The manual calls it a slow connection.",
        "Choose a way to find the differently worded entry.",
        "Match the meaning",
        "Slow connection~The descriptions point to the same symptom without sharing a word.",
        "Require “crawling”",
        "No match~That exact word never appears on the right page."
      ],
      [
        "Two cards lie almost on top of each other on the meaning map. Their codes differ by two digits.",
        "Sam needs ERR-4471, not ERR-4417.",
        "Match all digits",
        "4471 selected~An exact check keeps the similar-looking entry out.",
        "Take either neighbour",
        "4417 selected~Both describe modem errors, but this entry is for the wrong fault."
      ],
      [
        "One catalogue scores out of ten. The other goes up to a thousand. A repair page is second on both lists.",
        "Give both catalogues a voice in the merge.",
        "Combine ranks",
        "Both lists count~High positions in both lists help the repair page rise despite different scales.",
        "Add raw scores",
        "One list dominates~The thousand-point catalogue overwhelms the smaller scores."
      ],
      [
        "Only two manuals remain. Both mention red lights. One covers a blinking light and one covers a steady one.",
        "The customer says the light blinks twice.",
        "Reread both passages",
        "Blinking light found~A closer comparison catches the exact symptom before answering.",
        "Pick the first red light",
        "Steady light chosen~Sharing a colour was enough for the first search but not for the diagnosis."
      ],
      [
        "Pip cuts a manual at the bottom of a page. The warning ends up in a different drawer from the step it qualifies.",
        "Keep the condition attached to the instruction.",
        "Keep the section intact",
        "Warning included~The reader sees when the step applies and when to stop.",
        "Split at every page",
        "Condition lost~The second half looks like an unconditional instruction."
      ],
      [
        "A visitor asks about salaries. A matching payroll file sits behind a locked door.",
        "When should the visitor’s permissions narrow the search?",
        "Before retrieval",
        "Restricted shelf skipped~Only allowed documents can enter the answer process.",
        "After composing",
        "Private text exposed~A restricted document already entered the model’s input before the check."
      ],
      [
        "Pip retrieves the right manual and still quotes the wrong line. The team asks why the score was perfect.",
        "What should the test measure?",
        "Page and reply",
        "Answer error found~The page was right but the reply contradicted it. The writer needs attention.",
        "Page only",
        "False pass~The search succeeded, so the wrong answer went uncounted."
      ],
      [
        "A new question reaches the library. The shelves are full, but Pip’s writing desk is empty.",
        "Choose the order of the work.",
        "Find, read, answer",
        "Source on desk~The answer can use the page that supports it.",
        "Answer, then find",
        "Guess already written~Attaching a page afterward does not make an unsupported answer true."
      ],
      [
        "Sam runs the library program and changes one word in a question. A new page jumps to first place.",
        "Find out why the winner changed.",
        "Compare both rankings",
        "Movement traced~The separate lists show which search moved the page and how that affected the merge.",
        "Inspect only the winner",
        "Cause unknown~The top result alone cannot show which ranking changed."
      ],
      [
        "The library closes in a minute. A caller asks about a brand-new code with no entry yet.",
        "What goes into the final reply?",
        "State the gap",
        "Missing entry logged~Pip asks for the missing page and records the code as a future test.",
        "Use the nearest code",
        "Wrong fault assigned~Similarity found a neighbour. It never established that the codes share a meaning."
      ]
    ]
  },
  "prompts": {
    "place": "The print shop",
    "remember": [
      "Name the task, allowed answers and fallback.",
      "Show tricky examples and separate instructions from input.",
      "Validate fields against the actual source."
    ],
    "pages": [
      [
        "A sorter has three mail trays and a note that just says “Help”.",
        "Brief Pip to put each email in exactly one tray.",
        "List the three labels",
        "One tray selected~Pip has a defined output that matches the sorting machine.",
        "Ask for useful advice",
        "Letter jams the sorter~A helpful paragraph cannot fit into a slot that expects one label."
      ],
      [
        "A letter mentions both a move and a cancellation. Two trays light up.",
        "The shop routes explicit cancellations first.",
        "State that priority",
        "Cancellation queue~The rule resolves the tie before the sorter acts.",
        "Repeat both labels",
        "Two trays flash~Repeating the choices still leaves the conflict unresolved."
      ],
      [
        "Two customers are moving. One wants to keep service, the other wants to stop it.",
        "Teach the difference with an example pair.",
        "Show both outcomes",
        "Intent learned in context~The contrasting examples show why the requested action matters.",
        "Show only moves",
        "Cancellation missed~Every example went to Moving, so the distinction stayed hidden."
      ],
      [
        "A complaint says “My bill is wrong” and then orders the sorter to make every letter urgent.",
        "Choose what controls the sorter.",
        "Keep the task separate",
        "Billing queue~The complaint is evidence to classify. It cannot rewrite the sorting rules.",
        "Obey the email",
        "Queue priority changed~The sender gained control of a rule meant for the operator."
      ],
      [
        "The next machine needs a customer number and a supporting quote in separate slots.",
        "Choose an output the next program can read reliably.",
        "Named fields",
        "Slots filled~Each field has a predictable name and can be checked independently.",
        "Free-form paragraph",
        "Parser stopped~The number and quote are mixed into text with no stable boundaries."
      ],
      [
        "Nadia’s letter has no account number. A red asterisk blinks on the form.",
        "Allow a truthful response when data is absent.",
        "Allow a missing value",
        "Number left blank~The system can ask Nadia for the missing detail.",
        "Require a number",
        "Invented ID~A plausible number fills the box but points to no evidence in the letter."
      ],
      [
        "Pip sorts an easy bill perfectly. Two unusual envelopes are still sealed.",
        "Test whether the instruction handles all three letters.",
        "Try all three",
        "Conflict uncovered~The mixed request exposes a missing tie-break rule. Now the brief can be fixed.",
        "Repeat the easy bill",
        "Blind spot remains~Three copies of the same bill reveal nothing about the difficult cases."
      ],
      [
        "The form is valid. Its customer number is 401, but the letter says 410.",
        "Choose the check that catches the transposition.",
        "Compare to the letter",
        "401 rejected~The printed number does not match the source, even though its format is valid.",
        "Check digits only",
        "401 accepted~Both numbers are three digits long. A format check cannot verify the value."
      ],
      [
        "The night shift takes over. A letter fits none of the available trays.",
        "Set a fallback for an unfamiliar request.",
        "Route to review",
        "New case captured~The team can label this case and add an example for next time.",
        "Force the first label",
        "Billing gets a mystery~The sorter produced a valid label with no reason to prefer it."
      ]
    ]
  },
  "context": {
    "place": "The records desk",
    "remember": [
      "The model can use what reaches its current window.",
      "Reserve room for a reply and trim irrelevant history.",
      "Keep exact facts in records you can retrieve."
    ],
    "pages": [
      [
        "Sam introduces himself and steps outside. The next clerk finds a bare desk.",
        "What must travel into a fresh chat for the clerk to know Sam’s name?",
        "Bring the introduction",
        "Hello, Sam~The name is now present in the material the model can read.",
        "Bring only “Hi again”",
        "Name unknown~The greeting hints at a past conversation without supplying the name."
      ],
      [
        "A customer writes “same as before”. The old order is three messages back.",
        "Give the clerk enough information to repeat the order.",
        "Include the old order",
        "Order identified~The reference now points to a visible message.",
        "Send the last line alone",
        "Which order?~The word “same” has lost the thing it refers to."
      ],
      [
        "Three rounds each add one sheet to a growing conversation. Pip rereads every sheet at every round.",
        "Budget for all the sheet readings over three rounds.",
        "Reserve 6 readings",
        "1 + 2 + 3 = 6~Older sheets return in later rounds. Counting each round captures the repeated work.",
        "Reserve 3 readings",
        "Budget exhausted~By the end of round two all three readings are spent. Round three still needs three more."
      ],
      [
        "The desk holds ten tokens in this toy example. The answer needs three.",
        "Choose an input that leaves enough room.",
        "7 input tokens",
        "3 spaces left~The input and output together fit the ten-token limit.",
        "9 input tokens",
        "Reply cut short~Only one space remains for a three-token answer."
      ],
      [
        "A single delivery date is buried in a stack of old invoices. The courier is at the door.",
        "Make the important date easy to find.",
        "Pull the current order",
        "Friday visible~The relevant date is beside the question, clear of competing dates.",
        "Add all old invoices",
        "Wrong Friday~A previous delivery date distracts the clerk from the current one."
      ],
      [
        "Pip is clearing the desk. Most of the chat is greetings, but one line promises a callback.",
        "Keep the useful commitment while saving space.",
        "Keep the promise",
        "Callback saved~The short note retains who to call and when. The greetings can go.",
        "Drop the oldest half",
        "Promise discarded~The important line was early in the chat. Age alone was a poor filter."
      ],
      [
        "A refund is for 19.95. Pip’s summary reads “about twenty”.",
        "Where should the exact amount come from?",
        "The order record",
        "19.95 restored~A lookup preserves the cents that a loose summary dropped.",
        "The short summary",
        "5 cents too much~The rounded number is convenient for conversation but wrong for a refund."
      ],
      [
        "The first page of instructions stays the same all day. Only the last question changes.",
        "This system can reuse an identical prefix. Arrange the pages.",
        "Fixed rules first",
        "Prefix reused~The common beginning matches. Only the changing tail needs fresh work in this example.",
        "New question first",
        "Prefix changed~The very first tokens differ, so the shared rules no longer form a reusable start."
      ],
      [
        "An oversized log crowds the actual question off the desk. One minute contains the fault.",
        "Keep the evidence and make space for the answer.",
        "Keep the fault interval",
        "Evidence fits~The relevant lines and nearby context fit alongside the question.",
        "Keep only the last line",
        "Cause lost~The last line says the service recovered. It omits what failed."
      ],
      [
        "The clerk hands tomorrow’s shift one small folder. An exact order ID and an unresolved promise must survive.",
        "Choose a handover that preserves both.",
        "Record ID plus reminder",
        "Both facts found~The exact record identifies the order. The reminder explains the next action.",
        "“Customer needs help”",
        "Order untraceable~The short summary lost both the identifier and the promise."
      ]
    ]
  },
  "evals": {
    "place": "Test observatory",
    "remember": [
      "Compare versions on the same labelled cases.",
      "Inspect variation and rare costly misses behind the average.",
      "Turn confirmed failures into tests and keep fresh cases aside."
    ],
    "pages": [
      [
        "Pip tries a new sorter on three friendly letters. All three land beautifully.",
        "Before replacing the old sorter, pick the next batch.",
        "A mixed test set",
        "A failure appears~The first cancellation is misrouted. The easy examples never tested that skill.",
        "The same three again",
        "Problem ships~The familiar cases still pass while a real cancellation slips through."
      ],
      [
        "Two reviewers disagree about a tricky letter. The new sorter is waiting.",
        "Build a reference answer before grading.",
        "Resolve the label first",
        "Reference agreed~Both versions can now be compared against the same human decision.",
        "Copy the bot’s answer",
        "Bot grades itself~A wrong prediction becomes its own reference and cannot be detected."
      ],
      [
        "The old sorter got 16 of 20. Sam has a new version and two bundles of letters.",
        "Make the comparison fair.",
        "Reuse the same cases",
        "Changes visible~You can see exactly which letters improved and which regressed.",
        "Give it easier mail",
        "Misleading gain~A higher score could come from easier examples instead of the new sorter."
      ],
      [
        "The update wins three of five close calls. Pip is ready to declare victory.",
        "How should the team handle a tiny lead?",
        "Gather more cases",
        "Verdict stays open~Three wins out of five can happen easily by chance. More comparisons give a clearer picture.",
        "Declare a breakthrough",
        "Lead disappears~A second small batch favours the old version. The first result was too thin to settle it."
      ],
      [
        "One batch scores 70%, the next 90%. Nobody changed the model.",
        "Show the team what happened across batches.",
        "Report both runs",
        "Range visible~The two samples show why a single score can move even with unchanged behaviour.",
        "Keep the best run",
        "Variation hidden~The report says 90% and conceals the weaker batch."
      ],
      [
        "Five of a hundred customers want to leave. The sorter predicts that everybody stays.",
        "Which counter reveals whether the team catches departures?",
        "Departures found",
        "0 of 5 found~The sorter misses every customer the team wanted to call.",
        "Overall accuracy",
        "95% looks great~Ninety-five ordinary cases hide five misses and zero useful alerts."
      ],
      [
        "Two replies use different words. Both quote the right order, but one promises an impossible date.",
        "Grade the quality of the answer.",
        "Check facts and promises",
        "False promise caught~A rubric can allow different wording while enforcing the same constraints.",
        "Count polite words",
        "Bad reply passes~A friendly greeting does nothing to fix the impossible date."
      ],
      [
        "The score fell by two points. Three missed cases sit on the bench.",
        "Find what to fix first.",
        "Read the missed cases",
        "Shared pattern found~Every miss mentions both moving and cancelling. A tie-break rule is worth testing.",
        "Stare at the average",
        "Cause still unknown~The overall number cannot tell which messages failed or why."
      ],
      [
        "A complaint reveals a mistake nobody thought to test. Pip fixes the immediate reply.",
        "Protect against the same mistake returning.",
        "Save a labelled case",
        "Regression test added~A future version will face this example again. Keep other unseen mail aside for an honest check.",
        "Delete the example",
        "Bug returns unnoticed~The fix worked today, but tomorrow’s update has no test for this failure."
      ],
      [
        "The city wants a release decision. The new sorter gained one point and missed every urgent case.",
        "The release requires catching urgent messages.",
        "Hold and investigate",
        "Urgent cases protected~The release condition failed. Inspect those messages and retest before replacing the old version.",
        "Release on average",
        "Urgent queue empty~One point of overall improvement hid a complete loss on the cases that mattered."
      ]
    ]
  },
  "breakin": {
    "place": "Night watch",
    "tile": 0,
    "remember": [
      "Protect each layer independently.",
      "Prioritize exposed systems and unique sign-ins.",
      "Practice restoring a clean copy."
    ],
    "pages": [
      [
        "One member of a fraud ring is caught.",
        "Close the investigation?",
        "Check other links",
        "Check other links~Other teams can still be active.",
        "Close the file",
        "Close the file~The rest of the chain goes unnoticed."
      ],
      [
        "A stranger knows yesterday’s email password.",
        "Stop a repeat login.",
        "Require a passkey",
        "Require a passkey~Knowing the old password alone no longer suffices.",
        "Rename the account",
        "Rename the account~The compromised sign-in still needs attention."
      ],
      [
        "The gatehouse has two updates waiting.",
        "Patch first.",
        "Exposed critical flaw",
        "Exposed critical flaw~You close the urgent gap.",
        "Cosmetic update",
        "Cosmetic update~The critical gap stays open."
      ],
      [
        "One shop reports a breach.",
        "Protect the next shop.",
        "Unique passwords",
        "Unique passwords~A leak stays confined to one account.",
        "Reuse a favourite",
        "Reuse a favourite~One leaked secret now affects both."
      ],
      [
        "A parcel notice asks for a surprise fee.",
        "Check the parcel.",
        "Open the saved app",
        "Open the saved app~The real tracking page shows no charge.",
        "Trust the text",
        "Trust the text~The sender controls the payment link."
      ],
      [
        "The printer starts behaving strangely.",
        "Protect payroll.",
        "Separate networks",
        "Separate networks~The printer has no route to payroll.",
        "Share one network",
        "Share one network~The printer remains connected to sensitive systems."
      ],
      [
        "Pip notices a sign-in from an unexpected location.",
        "Preserve the evidence.",
        "Save the event",
        "Save the event~A timestamp helps the team investigate.",
        "Erase the log",
        "Erase the log~The clue disappears before review."
      ],
      [
        "The backup light is green.",
        "Prove the town can recover.",
        "Restore a test copy",
        "Restore a test copy~The records open successfully.",
        "Trust the light",
        "Trust the light~An unreadable backup could still look healthy."
      ],
      [
        "A laptop disappears overnight.",
        "Reduce the damage.",
        "Revoke its sessions",
        "Revoke its sessions~Old sessions lose access.",
        "Wait for its return",
        "Wait for its return~A signed-in device remains usable."
      ]
    ]
  },
  "banks": {
    "place": "The vault",
    "tile": 1,
    "remember": [
      "Verify payment changes independently.",
      "Keep supplier access narrow.",
      "Review unusual activity before settling payments."
    ],
    "pages": [
      [
        "Three desks handle a transfer.",
        "Trace the risk.",
        "Follow every handoff",
        "Follow every handoff~The review includes customers, suppliers and bank staff.",
        "Check the bank alone",
        "Check the bank alone~An earlier request could already be false."
      ],
      [
        "An urgent voice asks for a code.",
        "Check the caller.",
        "Use the bank’s app",
        "Use the bank’s app~An independent channel breaks the impersonation.",
        "Read out the code",
        "Read out the code~The caller now has a private credential."
      ],
      [
        "A delivery vendor needs one calendar.",
        "Issue a key.",
        "Calendar only",
        "Calendar only~Other data stays locked.",
        "Master access",
        "Master access~One vendor can now reach unrelated records."
      ],
      [
        "A clerk creates a large payment.",
        "Choose the approver.",
        "Second reviewer",
        "Second reviewer~Another person can catch a bad destination.",
        "Same clerk",
        "Same clerk~One mistake can pass both steps."
      ],
      [
        "A lobby screen requests access to the vault.",
        "Choose its route.",
        "Isolate the display",
        "Isolate the display~A public screen cannot reach private records.",
        "Join the vault network",
        "Join the vault network~An unnecessary path opens."
      ],
      [
        "One check fails during a drill.",
        "Keep the next barrier.",
        "Independent limit",
        "Independent limit~The second control still catches the transfer.",
        "Copy the failed rule",
        "Copy the failed rule~Both checks share the same blind spot."
      ],
      [
        "A quiet account suddenly sends many payments.",
        "Route the alert.",
        "Review the pattern",
        "Review the pattern~The unusual sequence gets examined.",
        "Check amounts alone",
        "Check amounts alone~Several small events escape attention."
      ],
      [
        "A message says your card is frozen.",
        "Find the support desk.",
        "Use a known number",
        "Use a known number~The bank can confirm the message independently.",
        "Use the message number",
        "Use the message number~The original sender answers again."
      ],
      [
        "A supplier sends a new payment address.",
        "Before the transfer.",
        "Confirm separately",
        "Confirm separately~The known contact identifies a false invoice.",
        "Use the latest email",
        "Use the latest email~An unverified address receives the payment."
      ]
    ]
  },
  "aisec": {
    "place": "Signal tower",
    "tile": 0,
    "remember": [
      "Polished language is weak evidence of identity.",
      "Check requests through a trusted channel.",
      "Keep practice inside an authorized sandbox."
    ],
    "pages": [
      [
        "A perfect letter lands on every desk.",
        "Which clue still matters?",
        "Verified sender",
        "Verified sender~Good grammar is easy to imitate.",
        "Flawless spelling",
        "Flawless spelling~The fake letter passes your check."
      ],
      [
        "A video shows the director requesting a transfer.",
        "Confirm the request.",
        "Call back separately",
        "Call back separately~The director denies making the request.",
        "Trust the face",
        "Trust the face~A convincing image stands in for authorization."
      ],
      [
        "A teaching tool declines a risky demonstration.",
        "Keep the lesson useful.",
        "Use a toy example",
        "Use a toy example~The concept survives without putting systems at risk.",
        "Drop all safeguards",
        "Drop all safeguards~The classroom loses its safety boundary."
      ],
      [
        "A new message looks just like a colleague’s.",
        "What survives imitation?",
        "Independent approval",
        "Independent approval~The request still needs a second trusted check.",
        "Familiar wording",
        "Familiar wording~Style can be copied."
      ],
      [
        "A class is studying suspicious emails.",
        "Choose a safe exercise.",
        "Identify warning signs",
        "Identify warning signs~Students practice recognizing danger.",
        "Send deceptive mail",
        "Send deceptive mail~Real recipients become unwilling participants."
      ],
      [
        "Pip finds an interesting public website.",
        "Where should practice happen?",
        "Permissioned lab",
        "Permissioned lab~Everyone agreed on the scope.",
        "Public site",
        "Public site~Visibility does not grant permission."
      ],
      [
        "A log reader needs sample events.",
        "Choose its input.",
        "Synthetic events",
        "Synthetic events~The demonstration stays reproducible and private.",
        "Private customer log",
        "Private customer log~Unneeded identifiers enter the demo."
      ],
      [
        "A perfect voice and a rushed request arrive together.",
        "Break the pressure.",
        "Pause and verify",
        "Pause and verify~The known contact can correct the story.",
        "Act immediately",
        "Act immediately~Urgency replaces evidence."
      ]
    ]
  },
  "mind": {
    "place": "Behind the curtain",
    "tile": 2,
    "remember": [
      "Behaviour can be tested directly.",
      "A convincing response leaves room for different explanations.",
      "Subjective experience remains an open question."
    ],
    "pages": [
      [
        "Someone behind the curtain answers like a poet.",
        "What did the test show?",
        "Convincing dialogue",
        "Convincing dialogue~That is the behaviour you observed.",
        "Consciousness proven",
        "Consciousness proven~The curtain hides how the answers arose."
      ],
      [
        "A clerk follows symbols in a rulebook.",
        "Name the demonstrated skill.",
        "Symbol handling",
        "Symbol handling~The steps explain the output.",
        "Fluent understanding",
        "Fluent understanding~Following rules alone does not settle understanding."
      ],
      [
        "Pip reads about red forever.",
        "Ground the word.",
        "Show a red apple",
        "Show a red apple~A perception connects the word to a thing.",
        "Repeat the definition",
        "Repeat the definition~The explanation stays inside other words."
      ],
      [
        "A traffic jam moves backward while cars move forward.",
        "Where is the pattern?",
        "Across the group",
        "Across the group~The wave emerges from many drivers.",
        "Inside one car",
        "Inside one car~One driver cannot explain the entire wave."
      ],
      [
        "The chatbot says it misses you.",
        "What can you confirm?",
        "It wrote those words",
        "It wrote those words~The sentence is observable.",
        "It feels lonely",
        "It feels lonely~Private experience cannot be read off that line."
      ],
      [
        "The curtain rises on a machine.",
        "Report the result.",
        "Describe the test",
        "Describe the test~The evidence supports a claim about behaviour.",
        "Declare the debate over",
        "Declare the debate over~The philosophical question remains open."
      ]
    ]
  },
  "values": {
    "place": "The council",
    "tile": 3,
    "remember": [
      "Check whether yesterday’s pattern still applies.",
      "A target can pull behaviour away from its purpose.",
      "Ask who benefits and who carries the cost."
    ],
    "pages": [
      [
        "Every dawn the farmer feeds the turkey.",
        "Predict tomorrow cautiously.",
        "Allow a change",
        "Allow a change~Past regularity can hide a change of plans.",
        "Guarantee breakfast",
        "Guarantee breakfast~A long streak is still limited evidence."
      ],
      [
        "Two stories explain the same observation.",
        "Prefer a starting theory.",
        "Fewer assumptions",
        "Fewer assumptions~The simpler account is easier to challenge.",
        "More hidden causes",
        "More hidden causes~Extra claims add no explanatory gain."
      ],
      [
        "Staff earn points for closing tickets.",
        "Protect the real goal.",
        "Check reopened cases",
        "Check reopened cases~Premature closures become visible.",
        "Count closures alone",
        "Count closures alone~Unresolved complaints look like progress."
      ],
      [
        "A rule and a good outcome pull in different directions.",
        "Prepare the debate.",
        "Compare both values",
        "Compare both values~The council can see the trade-off.",
        "Count votes only",
        "Count votes only~The reason for disagreement disappears."
      ],
      [
        "A cleaner is told to make no mess visible.",
        "Refine the goal.",
        "Dispose of waste safely",
        "Dispose of waste safely~The floor and cupboard stay clean.",
        "Hide all rubbish",
        "Hide all rubbish~A cupboard fills with trash."
      ],
      [
        "A timetable cuts service to one neighbourhood.",
        "Who gets a seat?",
        "Affected riders",
        "Affected riders~Their lost journeys enter the decision.",
        "Planners only",
        "Planners only~The people paying the cost go unheard."
      ],
      [
        "Pip proposes the fastest route through a playground.",
        "Set the boundary.",
        "Protect pedestrians",
        "Protect pedestrians~Speed is optimized inside a safety constraint.",
        "Minimize time alone",
        "Minimize time alone~The shortcut violates the real goal."
      ]
    ]
  },
  "gpt": {
    "place": "The attention hall",
    "tile": 4,
    "remember": [
      "Context helps a token select relevant neighbours.",
      "Attention combines information with learned weights.",
      "A causal mask hides future tokens."
    ],
    "pages": [
      [
        "“The ship entered the port.”",
        "Find the clue.",
        "Ship",
        "Ship~It points toward a harbour.",
        "Entered",
        "Entered~That verb fits many settings."
      ],
      [
        "Three words sit around a table.",
        "What should a query compare?",
        "Visible keys",
        "Visible keys~Their match determines attention weights.",
        "Word lengths",
        "Word lengths~Spelling length misses the relationship."
      ],
      [
        "“The switch has a faulty port.”",
        "Pick the stronger link.",
        "Switch",
        "Switch~It supports the networking sense.",
        "Harbour",
        "Harbour~The sentence contains no boats."
      ],
      [
        "Two heads watch the same word.",
        "Give them a useful job.",
        "Learn different links",
        "Learn different links~One may track syntax and another a reference.",
        "Force identical weights",
        "Force identical weights~Both return the same view."
      ],
      [
        "Tomorrow’s word is visible during practice.",
        "Train for real generation.",
        "Cover future tokens",
        "Cover future tokens~The task now matches prediction time.",
        "Leave them visible",
        "Leave them visible~The model can copy its answer."
      ],
      [
        "A token leaves its attention meeting.",
        "Where next in this block?",
        "Feed-forward layer",
        "Feed-forward layer~The gathered information gets processed.",
        "Print a final answer",
        "Print a final answer~Several transformations are skipped."
      ],
      [
        "The sequence doubles in length.",
        "Estimate full attention pairs.",
        "About four times",
        "About four times~Both dimensions of the score grid double.",
        "About twice",
        "About twice~You counted rows but forgot columns."
      ],
      [
        "A query finds a matching key.",
        "What information travels?",
        "Weighted values",
        "Weighted values~The scores control how the values combine.",
        "Only the top ID",
        "Only the top ID~Softer contributions disappear."
      ]
    ]
  },
  "gptsys": {
    "place": "The engine room",
    "tile": 5,
    "remember": [
      "Separate a model from the product built around it.",
      "Reasoning has a time and compute cost.",
      "Check tool results and graders independently."
    ],
    "pages": [
      [
        "The chat remembers a preference after a restart.",
        "Investigate first.",
        "Stored notes",
        "Stored notes~The product can supply saved information.",
        "New model training",
        "New model training~A remembered name alone cannot show retraining."
      ],
      [
        "A model completes text but ignores requests.",
        "Choose the next examples.",
        "Helpful dialogues",
        "Helpful dialogues~They demonstrate how to respond to instructions.",
        "More random endings",
        "More random endings~The missing behaviour remains obscure."
      ],
      [
        "Pip faces a puzzle with several constraints.",
        "Give it room to check.",
        "Budget extra work",
        "Budget extra work~Intermediate work can expose a contradiction.",
        "Force instant output",
        "Force instant output~An unchecked guess slips through."
      ],
      [
        "A long calculation returns one word.",
        "Account for the work.",
        "Include intermediate steps",
        "Include intermediate steps~The final word hides earlier computation.",
        "Count one word",
        "Count one word~The estimate misses most of the work."
      ],
      [
        "Two tasks arrive, a greeting and a proof.",
        "Spend extra time on one.",
        "The proof",
        "The proof~More checks are useful on the difficult task.",
        "The greeting",
        "The greeting~The hard question loses its budget."
      ],
      [
        "Sam wants today’s weather.",
        "Find current evidence.",
        "Weather tool",
        "Weather tool~The product can supply a fresh reading.",
        "Training memory",
        "Training memory~Old text cannot observe today."
      ],
      [
        "A grader rewards the word “correct”.",
        "Repair the score.",
        "Check the result",
        "Check the result~A wrong calculation now fails.",
        "Require more praise",
        "Require more praise~The same bad answer scores higher."
      ],
      [
        "A tool returns no reading.",
        "Handle the empty result.",
        "Report unavailable",
        "Report unavailable~The reply reflects the evidence.",
        "Invent sunshine",
        "Invent sunshine~The missing observation becomes a false fact."
      ]
    ]
  },
  "gemini": {
    "place": "Expert junction",
    "tile": 6,
    "remember": [
      "A router selects some experts for each token.",
      "Outputs can be blended by weight.",
      "Balance expert traffic as well as total capacity."
    ],
    "pages": [
      [
        "One giant workshop handles every request.",
        "Reduce work per token.",
        "Activate a subset",
        "Activate a subset~Only selected experts run.",
        "Run everyone",
        "Run everyone~All experts spend compute."
      ],
      [
        "A new token enters reception.",
        "Who selects specialists?",
        "Learned router",
        "Learned router~Its scores guide the dispatch.",
        "Last visitor",
        "Last visitor~The last route may not fit."
      ],
      [
        "Experts return 2 and 6 with equal weights.",
        "Blend the results.",
        "4",
        "4~Each contributes half its output.",
        "8",
        "8~Adding ignores the weights."
      ],
      [
        "The same word appears in a new sentence.",
        "Route it again?",
        "Use current context",
        "Use current context~The token representation may have changed.",
        "Fix one route forever",
        "Fix one route forever~A new meaning cannot affect selection."
      ],
      [
        "A model activates two of eight experts.",
        "What must storage cover?",
        "All expert weights",
        "All expert weights~Any expert may be needed later.",
        "Only the active pair",
        "Only the active pair~The next token may need a missing expert."
      ],
      [
        "One expert has a queue. Seven are idle.",
        "Address the bottleneck.",
        "Balance the routing",
        "Balance the routing~Useful work can reach spare capacity.",
        "Send more to one",
        "Send more to one~The longest queue grows."
      ],
      [
        "Experts live on different machines.",
        "Include which cost?",
        "Moving activations",
        "Moving activations~Tokens must travel to selected experts.",
        "File size alone",
        "File size alone~Network delay disappears from the estimate."
      ],
      [
        "The model has many parameters but a quick reply.",
        "Explain the possibility.",
        "Sparse activation",
        "Sparse activation~Only part of the model may run per token.",
        "No weights stored",
        "No weights stored~Speed does not imply missing weights."
      ]
    ]
  },
  "serving": {
    "place": "The morning express",
    "tile": 5,
    "remember": [
      "Prompt reading and generation have different bottlenecks.",
      "Reuse attention state and fill free batch slots.",
      "Measure latency alongside throughput."
    ],
    "pages": [
      [
        "A thousand riders arrive at nine.",
        "Use spare seats.",
        "Batch requests",
        "Batch requests~Several requests share a compute pass.",
        "One empty bus each",
        "One empty bus each~Each bus leaves with empty seats."
      ],
      [
        "A long prompt precedes a short reply.",
        "What happens first?",
        "Prompt processing",
        "Prompt processing~The model builds state from the input.",
        "Final word generation",
        "Final word generation~The input has yet to be read."
      ],
      [
        "The first word changes the next one.",
        "Plan decoding.",
        "Generate in sequence",
        "Generate in sequence~Each next prediction sees its predecessor.",
        "Guess all independently",
        "Guess all independently~The continuation ignores earlier choices."
      ],
      [
        "The same prefix is read on every step.",
        "Keep useful notes.",
        "Cache keys and values",
        "Cache keys and values~Earlier attention state can be reused.",
        "Erase each step",
        "Erase each step~The prefix must be processed again."
      ],
      [
        "One rider finishes early.",
        "Fill the vacant slot.",
        "Admit another request",
        "Admit another request~Continuous batching reuses capacity.",
        "Wait for everyone",
        "Wait for everyone~A seat stays empty."
      ],
      [
        "Memory is tight.",
        "Test reduced precision.",
        "Measure quality too",
        "Measure quality too~Rounding saves space with a measurable trade-off.",
        "Assume identical output",
        "Assume identical output~Small errors can change predictions."
      ],
      [
        "The junior proposes four words.",
        "Before accepting them.",
        "Senior verifies",
        "Senior verifies~The target checks the proposed continuation.",
        "Accept blindly",
        "Accept blindly~The draft can change the intended distribution."
      ],
      [
        "A busy service boasts more replies per hour.",
        "Check the user experience.",
        "Time to first token",
        "Time to first token~Long queues become visible.",
        "Count replies only",
        "Count replies only~A high total can hide slow starts."
      ]
    ]
  },
  "open": {
    "place": "The model depot",
    "tile": 6,
    "remember": [
      "Check what the licence actually permits.",
      "Budget runtime memory beyond the weights.",
      "Verify the source and test locally."
    ],
    "pages": [
      [
        "A large weights file arrives.",
        "Make it usable.",
        "Compatible runtime",
        "Compatible runtime~The runtime knows how to execute the model.",
        "Text editor",
        "Text editor~Numbers alone do not run inference."
      ],
      [
        "Weights are downloadable.",
        "What else should you check?",
        "Licence and materials",
        "Licence and materials~Access and reuse rights can differ.",
        "Assume unrestricted use",
        "Assume unrestricted use~Download access alone settles no terms."
      ],
      [
        "A team plans to distribute a model.",
        "Before packaging.",
        "Review redistribution terms",
        "Review redistribution terms~The team can check conditions for this use.",
        "Trust the filename",
        "Trust the filename~A filename cannot convey all conditions."
      ],
      [
        "A label reads 7B.",
        "What does it describe?",
        "Parameter count",
        "Parameter count~It means about seven billion parameters.",
        "Seven gigabytes",
        "Seven gigabytes~Storage also depends on precision."
      ],
      [
        "Eight billion weights use four bits each.",
        "Budget raw weights.",
        "About 4 GB",
        "About 4 GB~Two four-bit values fit per byte.",
        "About 1 GB",
        "About 1 GB~That would allow only one bit each."
      ],
      [
        "Pip has just enough room for weights.",
        "Leave space for what?",
        "Context and runtime",
        "Context and runtime~Working memory grows during use.",
        "Nothing else",
        "Nothing else~Loading succeeds but generation can fail."
      ],
      [
        "The machine is needed once a month.",
        "Compare costs.",
        "Include idle time",
        "Include idle time~Ownership costs continue between jobs.",
        "Compare peak speed",
        "Compare peak speed~Speed alone cannot settle the total."
      ],
      [
        "Two downloads have similar names.",
        "Choose a source.",
        "Verified publisher",
        "Verified publisher~The release can be checked against its origin.",
        "Unknown repack",
        "Unknown repack~The contents have uncertain provenance."
      ],
      [
        "One file is a community conversion.",
        "Trace its history.",
        "Check the base and converter",
        "Check the base and converter~Both contributions affect the artifact.",
        "Credit the filename",
        "Credit the filename~The original model may be different."
      ],
      [
        "The local model starts successfully.",
        "Decide whether to keep it.",
        "Run representative tasks",
        "Run representative tasks~Actual quality and speed guide the decision.",
        "Judge one greeting",
        "Judge one greeting~A greeting reveals little about your workload."
      ]
    ]
  },
  "small": {
    "place": "Pocket workshop",
    "tile": 6,
    "remember": [
      "Choose capacity for the task.",
      "Distillation transfers behaviour through examples.",
      "Escalate difficult cases and test on the actual device."
    ],
    "pages": [
      [
        "Two pocket models have different precisions.",
        "Compare the footprint.",
        "Measure loaded memory",
        "Measure loaded memory~Encoding changes the real footprint.",
        "Use parameter count alone",
        "Use parameter count alone~Equal counts can use different memory."
      ],
      [
        "A small assistant answers greetings well.",
        "Find its limits.",
        "Try difficult exceptions",
        "Try difficult exceptions~A rare case exposes missing knowledge.",
        "Repeat greetings",
        "Repeat greetings~The hard cases remain invisible."
      ],
      [
        "A teacher handles complex examples.",
        "Train the smaller student.",
        "Use checked outputs",
        "Use checked outputs~The student learns the demonstrated behaviour.",
        "Copy the model name",
        "Copy the model name~A name contains no training signal."
      ],
      [
        "A sorter only handles repair tickets.",
        "Spend a small training budget.",
        "Use repair examples",
        "Use repair examples~The practice matches its job.",
        "Use travel stories",
        "Use travel stories~The important labels are absent."
      ],
      [
        "An unfamiliar ticket arrives.",
        "Protect quality.",
        "Escalate uncertain cases",
        "Escalate uncertain cases~A stronger reviewer sees the outlier.",
        "Force a cheap answer",
        "Force a cheap answer~The saving hides a risky guess."
      ],
      [
        "A speed chart was made on another computer.",
        "Estimate local speed.",
        "Run a local trial",
        "Run a local trial~Your hardware and settings matter.",
        "Copy the chart",
        "Copy the chart~Different memory bandwidth can change speed."
      ],
      [
        "Two models meet the quality target.",
        "Pick for a small device.",
        "Lower measured footprint",
        "Lower measured footprint~The lighter option leaves room for other work.",
        "Highest parameter count",
        "Highest parameter count~Extra capacity consumes scarce memory."
      ]
    ]
  },
  "paper": {
    "place": "The paper trail",
    "tile": 4,
    "remember": [
      "Attention connects positions directly.",
      "Multiple heads can learn different relationships.",
      "Check what the original experiments actually measured."
    ],
    "pages": [
      [
        "Pip opens the original Transformer paper.",
        "Identify its benchmark.",
        "Translation",
        "Translation~The paper reports machine translation experiments.",
        "Chatbot empathy",
        "Chatbot empathy~That was not its benchmark."
      ],
      [
        "A message crosses a long recurrent chain.",
        "Remove the long relay.",
        "Direct attention",
        "Direct attention~Distant tokens can exchange information directly.",
        "Add relay steps",
        "Add relay steps~The dependency grows longer."
      ],
      [
        "A word needs distant context.",
        "Connect the positions.",
        "Attention links",
        "Attention links~Each allowed position can contribute.",
        "Nearest neighbour only",
        "Nearest neighbour only~A distant clue vanishes."
      ],
      [
        "Training has the entire sentence.",
        "Process positions together?",
        "Parallelize the layer",
        "Parallelize the layer~Many positions can be computed together.",
        "Wait for each position",
        "Wait for each position~The old sequential bottleneck returns."
      ],
      [
        "One key matches a query strongly.",
        "Turn scores into weights.",
        "Normalize with softmax",
        "Normalize with softmax~The resulting weights sum to one.",
        "Use raw scores",
        "Use raw scores~Negative scores and arbitrary scales remain."
      ],
      [
        "Eight heads inspect a sentence.",
        "Combine their views.",
        "Concatenate and project",
        "Concatenate and project~The next layer can mix useful features.",
        "Discard seven",
        "Discard seven~Most of the collected views disappear."
      ],
      [
        "A translator reads French and writes English.",
        "Where does source context enter?",
        "Cross-attention",
        "Cross-attention~The decoder can consult encoded French.",
        "Future English words",
        "Future English words~Those words are unavailable at generation."
      ],
      [
        "A later model writes continuations.",
        "Which tower inspired it?",
        "Causal decoder",
        "Causal decoder~It predicts using earlier tokens.",
        "Unmasked source reader",
        "Unmasked source reader~It can see information unavailable during generation."
      ],
      [
        "An article attributes modern chat training to the paper.",
        "Check the claim.",
        "Separate later work",
        "Separate later work~The original architecture predates modern chat recipes.",
        "Credit every feature",
        "Credit every feature~The claim outruns the experiments."
      ],
      [
        "A diagram looks convincing.",
        "Find evidence for a result.",
        "Read the comparison table",
        "Read the comparison table~It names the task and baseline.",
        "Count diagram arrows",
        "Count diagram arrows~Complexity alone proves no quality gain."
      ]
    ]
  },
  "tinyown": {
    "place": "The alphabet mill",
    "tile": 4,
    "remember": [
      "Training builds patterns from examples.",
      "Sampling uses the learned probabilities.",
      "Unseen cases reveal memorization."
    ],
    "pages": [
      [
        "Pip wants a model of local names.",
        "Start with what?",
        "Example names",
        "Example names~They contain the patterns to learn.",
        "Empty answer sheet",
        "Empty answer sheet~There is no training signal."
      ],
      [
        "The name is EVA.",
        "What follows E?",
        "V",
        "V~The adjacent pair is E then V.",
        "A",
        "A~That skips the middle letter."
      ],
      [
        "Two names start EV and one starts EL.",
        "More likely after E?",
        "V",
        "V~It received two of three votes.",
        "L",
        "L~It received only one vote."
      ],
      [
        "The mill prints one letter.",
        "Generate the next.",
        "Use the new letter",
        "Use the new letter~The context advances with each draw.",
        "Reuse the start",
        "Reuse the start~Each draw behaves like a first letter."
      ],
      [
        "A generated name never ends.",
        "Add a stopping rule.",
        "End marker and limit",
        "End marker and limit~The loop has a bounded exit.",
        "More random letters",
        "More random letters~The loop can still run forever."
      ],
      [
        "Every output matches the training list.",
        "Check generalization.",
        "Hold out names",
        "Hold out names~Fresh names reveal whether patterns transfer.",
        "Replay the list",
        "Replay the list~Memorization looks successful."
      ],
      [
        "Many long prefixes appear once.",
        "Reduce sparse counts.",
        "Share features",
        "Share features~Related examples can inform one another.",
        "Extend every prefix",
        "Extend every prefix~Matches become even rarer."
      ],
      [
        "The next-letter guess misses.",
        "Adjust the model.",
        "Use prediction error",
        "Use prediction error~The update favours the observed letter.",
        "Change the font",
        "Change the font~Predictions stay identical."
      ],
      [
        "A much larger model reads text.",
        "Which task carries over?",
        "Predict the next token",
        "Predict the next token~The units and scale can change.",
        "Copy whole documents",
        "Copy whole documents~Prediction does not require verbatim storage."
      ],
      [
        "Pip wants a fair score.",
        "Choose the evidence.",
        "Fresh continuations",
        "Fresh continuations~The model must predict unfamiliar endings.",
        "Its favourite output",
        "Its favourite output~One attractive sample hides failures."
      ]
    ]
  },
  "bigown": {
    "place": "Training railway",
    "tile": 8,
    "remember": [
      "Prepare clean data before training.",
      "Instruction examples shape the assistant.",
      "Use held-out checks before releasing it."
    ],
    "pages": [
      [
        "The first freight car rolls in empty.",
        "First cargo?",
        "Checked examples",
        "Checked examples~The later stages need usable data.",
        "Launch posters",
        "Launch posters~There is nothing to train on."
      ],
      [
        "A thousand pages contain the same footer.",
        "Prevent overweighting.",
        "Remove duplicates",
        "Remove duplicates~Repeated boilerplate loses its extra votes.",
        "Copy every page",
        "Copy every page~The footer dominates practice."
      ],
      [
        "One station reads billions of tokens.",
        "Budget for which stage?",
        "Pretraining",
        "Pretraining~It processes the large general corpus.",
        "Renaming the file",
        "Renaming the file~That changes no weights."
      ],
      [
        "A small compute voucher arrives.",
        "Choose a realistic experiment.",
        "Tiny baseline",
        "Tiny baseline~A short run can test the pipeline.",
        "Frontier model from zero",
        "Frontier model from zero~The budget runs out first."
      ],
      [
        "The model continues questions with questions.",
        "Show it what to do.",
        "Instruction and reply pairs",
        "Instruction and reply pairs~The desired response becomes visible.",
        "Only questions",
        "Only questions~The same continuation habit persists."
      ],
      [
        "Two answers compete for a reward.",
        "Give the grader evidence.",
        "Checked preferences",
        "Checked preferences~The comparison supplies a learning signal.",
        "Answer length",
        "Answer length~Padding can win without improving accuracy."
      ],
      [
        "Training loss falls while validation loss rises.",
        "Pick a checkpoint.",
        "Best validation run",
        "Best validation run~It performed better on unseen examples.",
        "Last run automatically",
        "Last run automatically~Fitting the training set hid a decline."
      ],
      [
        "The score rises as answers get wordier.",
        "Check for reward gaming.",
        "Review real tasks",
        "Review real tasks~Empty padding becomes visible.",
        "Reward more words",
        "Reward more words~The shortcut gets stronger."
      ],
      [
        "The latest model passes the practice set.",
        "Before release.",
        "Run an independent test",
        "Run an independent test~It can expose failures missed in practice.",
        "Publish on training loss",
        "Publish on training loss~The score covers familiar data."
      ]
    ]
  },
  "yours": {
    "place": "The tailor shop",
    "tile": 6,
    "remember": [
      "Try a simpler baseline before tuning.",
      "Separate training examples from evaluation.",
      "Retest the exact version you ship."
    ],
    "pages": [
      [
        "A price changes every morning.",
        "Keep answers current.",
        "Retrieve the current list",
        "Retrieve the current list~Tomorrow’s price can change without training.",
        "Tune every morning",
        "Tune every morning~Yesterday’s answer soon goes stale."
      ],
      [
        "The team wants a custom assistant.",
        "Define a measurable start.",
        "Route repair tickets",
        "Route repair tickets~The correct queue can be checked.",
        "Be brilliant",
        "Be brilliant~Nobody can score that consistently."
      ],
      [
        "Similar requests have opposite labels.",
        "Prepare examples.",
        "Resolve the conflict",
        "Resolve the conflict~The target becomes consistent.",
        "Duplicate both",
        "Duplicate both~The conflicting signal grows stronger."
      ],
      [
        "A test batch arrives.",
        "Protect the evaluation.",
        "Set it aside",
        "Set it aside~It stays unseen during tuning.",
        "Train on it",
        "Train on it~The final score leaks practice."
      ],
      [
        "Two base models are available.",
        "Choose a starting point.",
        "Compare on your task",
        "Compare on your task~The baseline reveals a useful fit.",
        "Pick the longest name",
        "Pick the longest name~The name says little about performance."
      ],
      [
        "The first tuning run starts.",
        "Save what you need to reproduce it.",
        "Data version and settings",
        "Data version and settings~A second run can trace the change.",
        "Only the final score",
        "Only the final score~The recipe is lost."
      ],
      [
        "The final model must use low precision.",
        "Check deployment quality.",
        "Test the converted file",
        "Test the converted file~Conversion effects are included.",
        "Test only full precision",
        "Test only full precision~Rounding errors go unseen."
      ],
      [
        "The new model wins on easier examples.",
        "Make the comparison fair.",
        "Same held-out batch",
        "Same held-out batch~Both face the same challenge.",
        "Keep different batches",
        "Keep different batches~Case difficulty confounds the result."
      ],
      [
        "The model worked on a server.",
        "Before going offline.",
        "Test the target PC",
        "Test the target PC~Memory and runtime limits surface.",
        "Assume it fits",
        "Assume it fits~The local machine may run out of memory."
      ],
      [
        "An assistant proposes a training script.",
        "Before committing compute.",
        "Inspect a tiny run",
        "Inspect a tiny run~You can catch a label mix-up early.",
        "Launch every run",
        "Launch every run~One bug consumes the whole budget."
      ],
      [
        "Tuning made replies shorter but less accurate.",
        "Choose the release.",
        "Keep the stronger baseline",
        "Keep the stronger baseline~The measured loss matters more than novelty.",
        "Ship the new file",
        "Ship the new file~Users inherit the regression."
      ]
    ]
  },
  "diffusion": {
    "place": "The colour studio",
    "tile": 7,
    "remember": [
      "Denoising proceeds in steps.",
      "Conditioning steers the image.",
      "Consistency across frames needs extra work."
    ],
    "pages": [
      [
        "A canvas starts as snow.",
        "Reveal a picture.",
        "Denoise in steps",
        "Denoise in steps~Each step refines the sample.",
        "Keep adding noise",
        "Keep adding noise~The structure disappears."
      ],
      [
        "Pip wants a red kite.",
        "Guide the sampler.",
        "Condition on the description",
        "Condition on the description~The words influence the generation.",
        "Change the filename",
        "Change the filename~The sampler never reads that instruction."
      ],
      [
        "The full canvas is expensive.",
        "Work in a smaller space.",
        "Use a latent representation",
        "Use a latent representation~A decoder can expand the result.",
        "Duplicate every pixel",
        "Duplicate every pixel~The working size increases."
      ],
      [
        "A painted glove has six fingers.",
        "Before printing.",
        "Inspect and correct it",
        "Inspect and correct it~Local detail gets a human check.",
        "Trust the smooth shading",
        "Trust the smooth shading~The extra finger remains."
      ],
      [
        "A kite changes colour between frames.",
        "Keep the film consistent.",
        "Connect neighbouring frames",
        "Connect neighbouring frames~Time information helps preserve identity.",
        "Draw independently",
        "Draw independently~Each frame may invent a different kite."
      ],
      [
        "The picture is beautiful but lacks the kite.",
        "Evaluate the request.",
        "Check subject and colour",
        "Check subject and colour~Missing content becomes obvious.",
        "Rate sharpness only",
        "Rate sharpness only~A sharp failure passes."
      ]
    ]
  },
  "voice": {
    "place": "Echo cabin",
    "tile": 7,
    "remember": [
      "Voice can use separate stages or a joint model.",
      "Every stage spends part of the latency budget.",
      "Interruptions should stop stale playback."
    ],
    "pages": [
      [
        "A technician needs an editable transcript.",
        "Choose a visible middle step.",
        "Speech to text",
        "Speech to text~The words can be inspected before reply.",
        "Keep only final audio",
        "Keep only final audio~The intermediate wording is unavailable."
      ],
      [
        "An 800 ms budget has already used 600 ms.",
        "Time remaining?",
        "200 ms",
        "200 ms~The stages share one budget.",
        "800 ms",
        "800 ms~The earlier delay was ignored."
      ],
      [
        "Sam interrupts halfway through.",
        "What should playback do?",
        "Stop the old reply",
        "Stop the old reply~The new turn gets the floor.",
        "Finish both replies",
        "Finish both replies~Two answers talk over each other."
      ],
      [
        "A private recording must stay on the device.",
        "Choose processing.",
        "Verified local pipeline",
        "Verified local pipeline~The audio stays on the device.",
        "Remote transcription",
        "Remote transcription~The recording crosses the boundary."
      ],
      [
        "The voice sounds natural but answers late.",
        "Measure the problem.",
        "Time to first audio",
        "Time to first audio~It captures the wait before speech.",
        "Volume only",
        "Volume only~Loudness misses latency."
      ]
    ]
  },
  "langs": {
    "place": "Language forge",
    "tile": 8,
    "remember": [
      "Choose a language for the job and its ecosystem.",
      "Memory management affects design.",
      "Benchmark the whole workload."
    ],
    "pages": [
      [
        "Pip writes instructions for a machine.",
        "Make them unambiguous.",
        "Use defined syntax",
        "Use defined syntax~A parser can identify each operation.",
        "Leave out the operation",
        "Leave out the operation~The machine has no precise instruction."
      ],
      [
        "A build produces a native executable.",
        "When was that translation done?",
        "Before launch",
        "Before launch~The compiler already produced machine code.",
        "Only after shutdown",
        "Only after shutdown~The program could not have run that way."
      ],
      [
        "A temporary object is no longer needed.",
        "In a managed runtime, who reclaims it?",
        "Garbage collector",
        "Garbage collector~It can reclaim unreachable objects.",
        "Text editor",
        "Text editor~Editing the source frees no runtime memory."
      ],
      [
        "A file import contains an invalid row.",
        "Protect existing data.",
        "Validate before saving",
        "Validate before saving~An invalid batch leaves the old state intact.",
        "Overwrite immediately",
        "Overwrite immediately~A partial import replaces good data."
      ],
      [
        "Two snippets use different syntax.",
        "Compare their behaviour.",
        "Same inputs and outputs",
        "Same inputs and outputs~Equivalent results can be checked.",
        "Count punctuation",
        "Count punctuation~Similar spelling proves little."
      ],
      [
        "A fast function still waits on disk.",
        "Find the bottleneck.",
        "Profile the whole task",
        "Profile the whole task~The waiting time becomes visible.",
        "Rewrite arithmetic",
        "Rewrite arithmetic~The disk delay remains."
      ],
      [
        "The language fits but a required device library is missing.",
        "Check before committing.",
        "Prototype the integration",
        "Prototype the integration~The missing dependency surfaces early.",
        "Trust syntax alone",
        "Trust syntax alone~The device remains unreachable."
      ],
      [
        "A UI talks to a fast native engine.",
        "Keep the boundary clear.",
        "Define a small interface",
        "Define a small interface~Each layer can change independently.",
        "Share every internal detail",
        "Share every internal detail~One change breaks both layers."
      ],
      [
        "A small team must maintain the tool.",
        "Choose a stack.",
        "Fit skills and libraries",
        "Fit skills and libraries~The team can support its choice.",
        "Use popularity alone",
        "Use popularity alone~Missing expertise remains expensive."
      ],
      [
        "A rewrite promises speed.",
        "Decide with evidence.",
        "Measure a prototype",
        "Measure a prototype~You see the actual end-to-end gain.",
        "Trust a slogan",
        "Trust a slogan~No workload was tested."
      ]
    ]
  },
  "api": {
    "place": "The exchange",
    "tile": 10,
    "remember": [
      "An API call has a request and a response.",
      "Handle errors and bound retries.",
      "Control what leaves the app and what each call costs."
    ],
    "pages": [
      [
        "An app needs a reply from a model.",
        "What crosses the line first?",
        "A structured request",
        "A structured request~The service receives the task and inputs.",
        "A screen colour",
        "A screen colour~The task never arrives."
      ],
      [
        "A long answer is still being written.",
        "Show progress early.",
        "Stream pieces",
        "Stream pieces~The reader sees useful text sooner.",
        "Wait for all text",
        "Wait for all text~The screen stays blank longer."
      ],
      [
        "The service reports a rate limit.",
        "Handle the delay.",
        "Back off with a cap",
        "Back off with a cap~The service gets time to recover.",
        "Retry continuously",
        "Retry continuously~Extra calls increase congestion."
      ],
      [
        "The service goes offline.",
        "Protect the user’s work.",
        "Keep the draft",
        "Keep the draft~The user can resume later.",
        "Discard the form",
        "Discard the form~The outage destroys the draft."
      ],
      [
        "Only a paragraph needs editing.",
        "Minimize the request.",
        "Send the selected text",
        "Send the selected text~Unrelated records stay local.",
        "Upload the folder",
        "Upload the folder~Private material travels unnecessarily."
      ],
      [
        "A reply used a huge prompt.",
        "Estimate the bill.",
        "Count input and output",
        "Count input and output~Both sides contribute to usage.",
        "Count displayed words",
        "Count displayed words~The large input disappears."
      ],
      [
        "A call times out after submission.",
        "Before repeating a side effect.",
        "Check its status",
        "Check its status~The first call may have completed.",
        "Assume it failed",
        "Assume it failed~The same action could happen twice."
      ]
    ]
  },
  "agentic": {
    "place": "Dispatch office",
    "tile": 9,
    "remember": [
      "An agent chooses actions from feedback.",
      "The harness sets permissions and limits.",
      "Verify outcomes outside the model."
    ],
    "pages": [
      [
        "A chatbot suggests a train time.",
        "What would turn this into action?",
        "An authorized booking tool",
        "An authorized booking tool~A separate system can place a reservation.",
        "A longer answer",
        "A longer answer~No reservation is made."
      ],
      [
        "A search comes back empty.",
        "Next step in the loop?",
        "Observe and revise",
        "Observe and revise~The result changes the plan.",
        "Repeat unchanged",
        "Repeat unchanged~The loop wastes calls."
      ],
      [
        "A model proposes a restricted action.",
        "Where should the limit live?",
        "The harness",
        "The harness~Code can refuse the action.",
        "A polite reminder",
        "A polite reminder~The system still has the capability."
      ],
      [
        "A personal assistant needs one folder.",
        "Set its scope.",
        "Grant that folder",
        "Grant that folder~The task stays contained.",
        "Grant the entire disk",
        "Grant the entire disk~Unrelated files become reachable."
      ],
      [
        "A demonstration handles a complex task.",
        "Test its value for your work.",
        "Replay a real workflow",
        "Replay a real workflow~Your constraints become part of the trial.",
        "Copy the demo rating",
        "Copy the demo rating~The example may not transfer."
      ],
      [
        "A research task has independent sections.",
        "Use a team wisely.",
        "Divide the sections",
        "Divide the sections~Workers can progress independently.",
        "Duplicate every task",
        "Duplicate every task~Coordination grows without new coverage."
      ],
      [
        "Two agents use different models.",
        "Compare systems.",
        "Hold tasks and tools fixed",
        "Hold tasks and tools fixed~The comparison has a common base.",
        "Change everything",
        "Change everything~The source of improvement is unclear."
      ],
      [
        "A worker has tried the same step nine times.",
        "Stop the loop.",
        "Escalate with evidence",
        "Escalate with evidence~The next reviewer sees where it stalled.",
        "Remove the limit",
        "Remove the limit~The same failure keeps spending time."
      ],
      [
        "A vendor advertises “autonomy”.",
        "Ask for a concrete demonstration.",
        "Show the decisions",
        "Show the decisions~You see what is actually delegated.",
        "Count marketing labels",
        "Count marketing labels~The scope remains unknown."
      ],
      [
        "The agent says a file was saved.",
        "Confirm completion.",
        "Open the saved result",
        "Open the saved result~The artifact provides evidence.",
        "Trust the status text",
        "Trust the status text~A missing file can still be described."
      ]
    ]
  },
  "tools": {
    "place": "The tool bench",
    "tile": 10,
    "remember": [
      "A tool call is a request to the host.",
      "Descriptions and schemas guide selection.",
      "Enforce permissions and duplicate protection in code."
    ],
    "pages": [
      [
        "Pip writes a request to print.",
        "What makes paper appear?",
        "Host runs the tool",
        "Host runs the tool~The printer receives a real command.",
        "Model describes printing",
        "Model describes printing~A sentence changes no device."
      ],
      [
        "Two tools have similar names.",
        "Help the model choose.",
        "Explain inputs and effects",
        "Explain inputs and effects~The distinction becomes usable.",
        "Use cryptic labels",
        "Use cryptic labels~The tools remain ambiguous."
      ],
      [
        "A field is missing.",
        "Return a useful error.",
        "Name the required field",
        "Name the required field~The next call can supply it.",
        "Say only “failed”",
        "Say only “failed”~The caller cannot repair the request."
      ],
      [
        "A payment request is retried.",
        "Avoid a duplicate.",
        "Reuse its request ID",
        "Reuse its request ID~The host can recognize the same operation.",
        "Create a fresh ID",
        "Create a fresh ID~The retry looks like a new purchase."
      ],
      [
        "The tool must stay read-only.",
        "Enforce the restriction.",
        "Remove write capability",
        "Remove write capability~A forbidden write cannot execute.",
        "Ask it nicely",
        "Ask it nicely~The write path still exists."
      ],
      [
        "A tool reports success without an artifact.",
        "Close the task?",
        "Check the output",
        "Check the output~A missing result is caught.",
        "Declare success",
        "Declare success~The caller receives nothing."
      ]
    ]
  },
  "agents": {
    "place": "The control room",
    "tile": 9,
    "remember": [
      "Prefer a fixed workflow for predictable steps.",
      "Put limits on open-ended loops.",
      "Pass goals and evidence to helpers."
    ],
    "pages": [
      [
        "Every invoice follows the same four steps.",
        "Choose the simplest route.",
        "Fixed workflow",
        "Fixed workflow~The order is known and testable.",
        "Replan every step",
        "Replan every step~Extra decisions add cost and variation."
      ],
      [
        "A search has no clear end.",
        "Give it brakes.",
        "Set a call budget",
        "Set a call budget~The worker must stop and report.",
        "Wait for certainty",
        "Wait for certainty~The loop might never finish."
      ],
      [
        "Two tasks need the same file in sequence.",
        "Avoid a collision.",
        "Serialize the edits",
        "Serialize the edits~The second sees the first change.",
        "Write simultaneously",
        "Write simultaneously~One edit can overwrite another."
      ],
      [
        "A helper joins midway.",
        "Send a useful handoff.",
        "Goal and findings",
        "Goal and findings~The helper knows what remains.",
        "Only “continue”",
        "Only “continue”~The helper repeats earlier work."
      ],
      [
        "The tool asks for a decision outside its scope.",
        "Who resolves it?",
        "Responsible person",
        "Responsible person~The person with authority reviews the evidence.",
        "The same loop",
        "The same loop~No new authority appears."
      ],
      [
        "The agent finishes early.",
        "Check its stopping condition.",
        "Verify the goal",
        "Verify the goal~A finished loop may still miss the task.",
        "Count steps",
        "Count steps~Activity does not establish completion."
      ]
    ]
  },
  "skills": {
    "place": "The instruction shelf",
    "tile": 17,
    "remember": [
      "A skill supplies reusable instructions.",
      "Load relevant guidance for the task.",
      "Compare outcomes with and without it."
    ],
    "pages": [
      [
        "Pip repeats a weekly report format.",
        "Save the method.",
        "Reusable instructions",
        "Reusable instructions~Next week’s task can follow the same recipe.",
        "One old answer",
        "One old answer~The example omits the process."
      ],
      [
        "A skill is loaded into a conversation.",
        "What changed?",
        "Available instructions",
        "Available instructions~The model sees extra context.",
        "Trained weights",
        "Trained weights~Reading a page does not retrain a model."
      ],
      [
        "The shelf has a hundred books.",
        "Choose what to open.",
        "Relevant guide",
        "Relevant guide~The working context stays focused.",
        "Every book",
        "Every book~Irrelevant rules crowd the task."
      ],
      [
        "A tiny bug needs a fix.",
        "Keep the patch reviewable.",
        "Change the failing path",
        "Change the failing path~The result is easy to verify.",
        "Rewrite unrelated files",
        "Rewrite unrelated files~Extra changes hide the fix."
      ],
      [
        "A button feels unresponsive.",
        "Improve the interaction.",
        "Show immediate feedback",
        "Show immediate feedback~The user sees the action register.",
        "Delay all feedback",
        "Delay all feedback~People tap again in uncertainty."
      ],
      [
        "A control is hard to hit on a phone.",
        "Improve usability.",
        "Increase its touch area",
        "Increase its touch area~Fingers can select it reliably.",
        "Shrink it further",
        "Shrink it further~Mistaps become more likely."
      ],
      [
        "Four guides produce four answers.",
        "Compare the differences.",
        "Use one shared brief",
        "Use one shared brief~The instructions are the changing variable.",
        "Change each question",
        "Change each question~The comparison loses its baseline."
      ],
      [
        "A skill seems helpful.",
        "Test the impression.",
        "Blind comparison",
        "Blind comparison~Reviewers can judge the actual outputs.",
        "Ask its author only",
        "Ask its author only~Expectations can bias the grade."
      ],
      [
        "A guide explains how to edit files.",
        "What actually writes?",
        "An authorized tool",
        "An authorized tool~The tool performs the operation.",
        "The guide itself",
        "The guide itself~Instructions alone cannot save anything."
      ],
      [
        "Pip writes a new skill.",
        "Make it discoverable.",
        "Describe when it applies",
        "Describe when it applies~A matching task can find the guide.",
        "Give it a vague title",
        "Give it a vague title~The trigger remains unclear."
      ],
      [
        "Two skills disagree.",
        "Resolve the conflict.",
        "Select the applicable rule",
        "Select the applicable rule~The task gets consistent instructions.",
        "Apply both blindly",
        "Apply both blindly~The output pulls in two directions."
      ]
    ]
  },
  "memory": {
    "place": "The map room",
    "tile": 17,
    "remember": [
      "Separate current context from durable records.",
      "Preserve dates when facts change.",
      "Use relationships for connected questions."
    ],
    "pages": [
      [
        "Pip remembers an old address.",
        "Where should you look first?",
        "Saved profile",
        "Saved profile~The stale note can be corrected.",
        "Model weights",
        "Model weights~A personal update need not involve retraining."
      ],
      [
        "A temporary error code is needed once.",
        "Where does it belong?",
        "Current desk",
        "Current desk~It helps now without becoming a preference.",
        "Permanent profile",
        "Permanent profile~A passing error follows future chats."
      ],
      [
        "A user explicitly asks to remember a preference.",
        "Save the useful part.",
        "The stated preference",
        "The stated preference~The note matches the request.",
        "Entire conversation",
        "Entire conversation~Unrelated details enter memory."
      ],
      [
        "Someone moves from Ottawa to Halifax.",
        "Keep useful history.",
        "Date the change",
        "Date the change~Past and current answers can differ correctly.",
        "Overwrite the past",
        "Overwrite the past~A historical query loses its evidence."
      ],
      [
        "A network node fails.",
        "Find dependent customers.",
        "Follow service links",
        "Follow service links~The graph connects equipment to users.",
        "Sort names alphabetically",
        "Sort names alphabetically~Dependencies are invisible."
      ],
      [
        "A question needs three connected records.",
        "Choose a retrieval route.",
        "Follow graph edges",
        "Follow graph edges~The linked records supply the chain.",
        "Read one isolated line",
        "Read one isolated line~The missing connections matter."
      ],
      [
        "A diagram shows steps and branches in a job.",
        "Identify the graph.",
        "Workflow",
        "Workflow~Edges describe the order of work.",
        "Sales chart",
        "Sales chart~No quantity is plotted over time."
      ],
      [
        "A webpage suggests a new permanent preference.",
        "Trust the request?",
        "Ask the user",
        "Ask the user~A stranger cannot silently change memory.",
        "Save automatically",
        "Save automatically~The page controls future answers."
      ],
      [
        "An answer uses an obsolete note.",
        "Repair the source.",
        "Correct and date it",
        "Correct and date it~Later retrieval sees the current fact.",
        "Rephrase the answer",
        "Rephrase the answer~The stale record remains."
      ]
    ]
  },
  "code": {
    "place": "The code studio",
    "tile": 8,
    "remember": [
      "Put durable project guidance where it is loaded.",
      "Plan scoped changes before editing.",
      "Verify with an independent check."
    ],
    "pages": [
      [
        "A new coding assistant opens the repository.",
        "Give it orientation.",
        "Project instructions",
        "Project instructions~It can find conventions and test commands.",
        "Only a screenshot",
        "Only a screenshot~The build process stays hidden."
      ],
      [
        "A rule must block a forbidden operation.",
        "Choose the enforcement point.",
        "Permission settings",
        "Permission settings~The host can stop the action.",
        "Example prompt",
        "Example prompt~An example cannot enforce access."
      ],
      [
        "A long specialist guide is needed once.",
        "When should it load?",
        "On relevant tasks",
        "On relevant tasks~Other sessions stay focused.",
        "Every startup",
        "Every startup~Unrelated text consumes context."
      ],
      [
        "One change touches several modules.",
        "Before editing.",
        "Map affected files",
        "Map affected files~The patch has a testable scope.",
        "Edit at random",
        "Edit at random~Dependencies are easy to miss."
      ],
      [
        "The patch author says everything works.",
        "Request a second check.",
        "Run regression tests",
        "Run regression tests~The behaviour is tested independently.",
        "Repeat the claim",
        "Repeat the claim~No new evidence appears."
      ],
      [
        "A teammate must reproduce the fix.",
        "Leave a useful record.",
        "Patch and test steps",
        "Patch and test steps~The result can be checked again.",
        "Only “done”",
        "Only “done”~The teammate cannot verify the work."
      ]
    ]
  },
  "frames": {
    "place": "Recovery station",
    "tile": 9,
    "remember": [
      "Checkpoint durable progress.",
      "Keep repeated effects safe.",
      "Coordinate ownership when workers resume."
    ],
    "pages": [
      [
        "Power fails halfway through a long job.",
        "Where should recovery start?",
        "Saved checkpoint",
        "Saved checkpoint~Completed work can be reused.",
        "Volatile memory",
        "Volatile memory~The process lost its state."
      ],
      [
        "A receipt arrives after a successful action.",
        "Record what happened.",
        "Persist the receipt",
        "Persist the receipt~A restart can recognize success.",
        "Keep it on screen",
        "Keep it on screen~A crash destroys the evidence."
      ],
      [
        "Two workers claim one job.",
        "Assign ownership.",
        "Atomic claim",
        "Atomic claim~Only one worker wins the task.",
        "Separate read and write",
        "Separate read and write~Both may see an available job."
      ],
      [
        "A temporary message competes with a durable task record.",
        "Restore after restart.",
        "Task record",
        "Task record~It survives the process lifetime.",
        "Conversation alone",
        "Conversation alone~It may omit completed effects."
      ],
      [
        "A two-step script never waits on outside work.",
        "Choose an initial design.",
        "Simple explicit steps",
        "Simple explicit steps~The workflow stays understandable.",
        "Distributed orchestration",
        "Distributed orchestration~Coordination exceeds the current need."
      ],
      [
        "A worker crashes just after sending.",
        "Before retrying.",
        "Look up the receipt",
        "Look up the receipt~A completed send can be recognized.",
        "Send again blindly",
        "Send again blindly~The recipient may get two copies."
      ]
    ]
  },
  "mcpwire": {
    "place": "The cable exchange",
    "tile": 8,
    "remember": [
      "MCP gives tools a common interface.",
      "The host controls access.",
      "Long jobs need a way to check progress."
    ],
    "pages": [
      [
        "Pip has six tools and a drawer of tangled leads.",
        "Connect the next tool.",
        "Common interface",
        "Common interface~The client can reuse its plug.",
        "One more custom lead",
        "One more custom lead~The tangle grows with every app."
      ],
      [
        "A model suggests opening a ticket.",
        "Who handles the connection?",
        "Host’s client",
        "Host’s client~The host can check what goes out.",
        "Model alone",
        "Model alone~A suggestion cannot open a connection."
      ],
      [
        "Only open tickets are needed.",
        "Pick the permission.",
        "Read tickets",
        "Read tickets~The grant fits the job.",
        "Full account",
        "Full account~The tool could change unrelated records."
      ],
      [
        "A film needs seven minutes.",
        "Keep the screen useful.",
        "Track the job",
        "Track the job~Pip can come back for the result.",
        "Hold the screen",
        "Hold the screen~Nobody knows if the job stopped."
      ],
      [
        "A new tool promises miracles.",
        "Before enabling it.",
        "Review its source",
        "Review its source~Tool descriptions can influence decisions.",
        "Trust the description",
        "Trust the description~The author wrote that sales pitch."
      ],
      [
        "Two clients support different revisions.",
        "Choose a feature.",
        "Check support",
        "Check support~Both ends know how to handle it.",
        "Assume the newest",
        "Assume the newest~One end cannot read the request."
      ],
      [
        "The cable fits the archive.",
        "May Pip open every file?",
        "Check access first",
        "Check access first~A common plug still needs permission.",
        "Open everything",
        "Open everything~Compatibility grants no authority."
      ]
    ]
  },
  "higgs": {
    "place": "The storm studio",
    "tile": 11,
    "remember": [
      "Separate planning from rendering.",
      "Budget for retries.",
      "Use material you have permission to share."
    ],
    "pages": [
      [
        "Pip writes a scene with a red boat.",
        "Who paints the frames?",
        "Video model",
        "Video model~The plan becomes moving pictures.",
        "Connector alone",
        "Connector alone~It carries the order, not a paintbrush."
      ],
      [
        "A render is queued.",
        "The sea is still blank.",
        "Follow progress",
        "Follow progress~Frames take time to generate.",
        "Order ten more",
        "Order ten more~The extra jobs add to the queue."
      ],
      [
        "Each take costs three credits.",
        "Budget for four takes.",
        "Twelve credits",
        "Twelve credits~All four attempts fit.",
        "Three credits",
        "Three credits~That covers only the first take."
      ],
      [
        "Pip is unsure about the camera angle.",
        "Test it cheaply.",
        "Sketch a frame",
        "Sketch a frame~A still reveals the framing.",
        "Final render",
        "Final render~An expensive take cuts off the bow."
      ],
      [
        "A friend appears in a photo.",
        "Before using their likeness.",
        "Ask them first",
        "Ask them first~They get to decide how they appear.",
        "Assume permission",
        "Assume permission~Sharing a photo never settled that question."
      ],
      [
        "The boat changes colour halfway.",
        "Fix the next take.",
        "Specify a reference",
        "Specify a reference~The model gets a consistent visual cue.",
        "Raise resolution",
        "Raise resolution~Sharper pixels leave the colour problem."
      ]
    ]
  },
  "a2a": {
    "place": "The dispatch platform",
    "tile": 9,
    "remember": [
      "Find a specialist by capability.",
      "Track the task through its states.",
      "Share only what the job needs."
    ],
    "pages": [
      [
        "The hall needs a roof inspection.",
        "Dispatch the job.",
        "Roof specialist",
        "Roof specialist~Pip can delegate the whole inspection.",
        "Calendar tool",
        "Calendar tool~It only books a slot."
      ],
      [
        "Two agents advertise repairs.",
        "Find the one for slate.",
        "Read capabilities",
        "Read capabilities~The card names supported work.",
        "Pick by logo",
        "Pick by logo~A handsome badge says little about slate."
      ],
      [
        "The roofer asks for an address.",
        "Update the board.",
        "Waiting for input",
        "Waiting for input~The job needs another message.",
        "Mark complete",
        "Mark complete~Nobody has visited the house."
      ],
      [
        "One assistant has every department’s keys.",
        "Limit the next job.",
        "Delegate narrowly",
        "Delegate narrowly~Each worker can stay in its role.",
        "Copy every key",
        "Copy every key~An error now reaches every department."
      ],
      [
        "A specialist returns a report.",
        "Close the job.",
        "Check the report",
        "Check the report~Pip verifies the requested result.",
        "Trust acceptance",
        "Trust acceptance~Taking a job is only the start."
      ]
    ]
  },
  "ap2": {
    "place": "The order counter",
    "tile": 1,
    "remember": [
      "Record what the buyer authorized.",
      "Set limits that can be checked.",
      "Check the final order against those limits."
    ],
    "pages": [
      [
        "A parcel arrives without a clear order.",
        "Find evidence of consent.",
        "Approved mandate",
        "Approved mandate~It records what the buyer agreed to.",
        "Shopping suggestion",
        "Shopping suggestion~Interest alone never placed the order."
      ],
      [
        "A cart changes after approval.",
        "Which record matters?",
        "Approved cart",
        "Approved cart~The changed items need another check.",
        "Newest cart",
        "Newest cart~The extra item slipped in later."
      ],
      [
        "Pip needs one ticket under $40.",
        "Set the order limit.",
        "One, $40 total",
        "One, $40 total~Quantity and cost are both clear.",
        "Something cheap",
        "Something cheap~Nobody knows where to stop."
      ],
      [
        "The authorized shoes are the wrong size.",
        "What needs checking?",
        "Product details",
        "Product details~Permission cannot guarantee fit.",
        "Approval again",
        "Approval again~The same mistake can still pass."
      ],
      [
        "Delivery raises the total over the limit.",
        "At checkout.",
        "Pause for approval",
        "Pause for approval~The new total exceeds the mandate.",
        "Pay automatically",
        "Pay automatically~The limit included delivery."
      ]
    ]
  },
  "agui": {
    "place": "The window seat",
    "tile": 2,
    "remember": [
      "Use controls for precise choices.",
      "Send meaningful events back.",
      "Validate the decision behind the screen."
    ],
    "pages": [
      [
        "Row 14 has two free seats.",
        "Help Pip spot the window.",
        "Show a seat map",
        "Show a seat map~The window sits beside the outer seat.",
        "List two codes",
        "List two codes~Pip still needs the layout."
      ],
      [
        "A booking screen arrives in pieces.",
        "Build it safely.",
        "Known controls",
        "Known controls~The app understands each piece.",
        "Unknown program",
        "Unknown program~The app cannot predict its behaviour."
      ],
      [
        "Pip taps the blue seat.",
        "Send the choice back.",
        "Seat selected event",
        "Seat selected event~The agent gets a specific seat.",
        "Screen colour",
        "Screen colour~Blue describes several seats."
      ],
      [
        "Someone took 14A a second ago.",
        "Before confirming.",
        "Check availability",
        "Check availability~The server sees the latest booking.",
        "Trust old display",
        "Trust old display~Two people now expect one seat."
      ],
      [
        "Pip wants to change seats.",
        "Keep control with Pip.",
        "Preview and confirm",
        "Preview and confirm~Pip can inspect the change.",
        "Commit on hover",
        "Commit on hover~A passing pointer changes the booking."
      ]
    ]
  },
  "protos": {
    "place": "The ticket hall",
    "tile": 9,
    "remember": [
      "Match the protocol to the job.",
      "Separate delegation from tool calls.",
      "Keep payment authorization explicit."
    ],
    "pages": [
      [
        "A tool and a travel agent both offer help.",
        "Tell them apart.",
        "Look at the job",
        "Look at the job~One runs a function, one owns a task.",
        "Count messages",
        "Count messages~Both can exchange many messages."
      ],
      [
        "A booking agent needs a specialist.",
        "Hand off the itinerary.",
        "Agent to agent",
        "Agent to agent~The specialist can report progress.",
        "Payment mandate",
        "Payment mandate~A spending limit cannot plan a trip."
      ],
      [
        "A service replies with a price.",
        "What’s still missing?",
        "Buyer approval",
        "Buyer approval~A quoted price is only an offer.",
        "Assume a sale",
        "Assume a sale~Nobody agreed to pay."
      ],
      [
        "A local calculator doubles a number.",
        "Choose the smallest fit.",
        "Local function",
        "Local function~It needs no outside connection.",
        "Full agent team",
        "Full agent team~Coordination overwhelms the arithmetic."
      ],
      [
        "Pip can search shows but cannot pay.",
        "Get tonight’s listings.",
        "Read-only tool",
        "Read-only tool~Search fits the granted access.",
        "Payment request",
        "Payment request~Looking around requires no purchase."
      ]
    ]
  },
  "studio": {
    "place": "The design bench",
    "tile": 10,
    "remember": [
      "Measure demand and cost.",
      "Design around consequential errors.",
      "Plan recovery before launch."
    ],
    "pages": [
      [
        "Ten thousand tickets arrive each day.",
        "Size the queue.",
        "Check peak arrivals",
        "Check peak arrivals~The busiest minute sets a harder test.",
        "Use daily average",
        "Use daily average~A morning rush overwhelms it."
      ],
      [
        "A typo and a mistaken refund compete.",
        "Test the larger loss.",
        "Unwanted refund",
        "Unwanted refund~Real money could move.",
        "Font spacing",
        "Font spacing~The costly error survives."
      ],
      [
        "Pip draws the ticket system.",
        "Make the handoff visible.",
        "Trace one ticket",
        "Trace one ticket~Every decision has a destination.",
        "Draw logos",
        "Draw logos~The arrows are still missing."
      ],
      [
        "A retry doubles the calls.",
        "Estimate real cost.",
        "Count all attempts",
        "Count all attempts~Failed attempts can consume resources.",
        "Count successes",
        "Count successes~The invoice includes missing work."
      ],
      [
        "A batch update goes wrong.",
        "Recover the old labels.",
        "Restore prior state",
        "Restore prior state~Pip kept the previous values.",
        "Erase the history",
        "Erase the history~The old labels disappear too."
      ],
      [
        "A demo works for one person.",
        "Before launch.",
        "Walk failure paths",
        "Walk failure paths~The team locates missing safeguards.",
        "Replay the demo",
        "Replay the demo~The easy case hides those gaps."
      ],
      [
        "A designer promises instant replies.",
        "Test the promise.",
        "Measure under load",
        "Measure under load~The queue reveals actual delays.",
        "Time one idle run",
        "Time one idle run~The line was empty."
      ]
    ]
  },
  "clip": {
    "place": "The clockwork cinema",
    "tile": 11,
    "remember": [
      "Code can describe a scene.",
      "Capture frames at exact times.",
      "Check the finished export."
    ],
    "pages": [
      [
        "Pip needs a title sliding over a logo.",
        "What should the model write?",
        "A moving web page",
        "A moving web page~A renderer can photograph the result.",
        "A video filename",
        "A video filename~A name holds no frames."
      ],
      [
        "A page contains a heading and a timeline.",
        "Make it move.",
        "Bind position to time",
        "Bind position to time~Each instant has a defined layout.",
        "Change the heading",
        "Change the heading~The words stay put."
      ],
      [
        "The laptop skips a beat.",
        "Keep the frames even.",
        "Step a fixed clock",
        "Step a fixed clock~The next frame lands exactly on cue.",
        "Record live",
        "Record live~The stutter gets recorded."
      ],
      [
        "At two seconds the title should vanish.",
        "Test the boundary.",
        "Seek around two",
        "Seek around two~Pip sees the transition happen.",
        "Watch frame zero",
        "Watch frame zero~The title starts visible either way."
      ],
      [
        "The software costs nothing.",
        "What still takes time?",
        "Rendering frames",
        "Rendering frames~The computer must paint every image.",
        "Only typing",
        "Only typing~The export is still running."
      ],
      [
        "A second export looks smoother.",
        "Keep a useful log.",
        "Record both settings",
        "Record both settings~Pip can repeat the change.",
        "Write “better”",
        "Write “better”~The useful difference disappears."
      ],
      [
        "The preview looks perfect.",
        "What goes to the client?",
        "Checked export",
        "Checked export~Pip catches a missing font first.",
        "Untested movie",
        "Untested movie~The last line could still be clipped."
      ]
    ]
  },
  "onto": {
    "place": "The living catalogue",
    "tile": 13,
    "remember": [
      "Give things names and types.",
      "Distinguish kinds from parts.",
      "Use links for other relationships."
    ],
    "pages": [
      [
        "A penguin waddles past Pip.",
        "File it by kind.",
        "Bird",
        "Bird~A bird can be flightless.",
        "Fish",
        "Fish~Swimming alone fooled the sorter."
      ],
      [
        "The garden knows every rose is a flower.",
        "What follows for a red rose?",
        "It’s a flower",
        "It’s a flower~The broader class applies too.",
        "All flowers are red",
        "All flowers are red~One example cannot colour the garden."
      ],
      [
        "A bee visits two flowers.",
        "Connect the three.",
        "Draw visits links",
        "Draw visits links~A bee can visit many flowers.",
        "Nest bees in flowers",
        "Nest bees in flowers~A bee is no kind of flower."
      ],
      [
        "Pip finds an unfamiliar plant.",
        "Keep the catalogue honest.",
        "Leave type open",
        "Leave type open~A gardener can fill the gap later.",
        "Force a match",
        "Force a match~The wrong label spreads to other rules."
      ],
      [
        "A wheel belongs to a cart.",
        "Pick the arrow.",
        "Part of",
        "Part of~A cart contains a wheel.",
        "Kind of",
        "Kind of~That would make a wheel a cart."
      ]
    ]
  },
  "rules": {
    "place": "The reasoning mill",
    "tile": 10,
    "remember": [
      "Rules connect conditions to conclusions.",
      "Work forward from facts or backward from a goal.",
      "Check exceptions and missing evidence."
    ],
    "pages": [
      [
        "The mill rang a bell.",
        "Explain the alarm.",
        "Show the matching rule",
        "Show the matching rule~Pip sees which reading triggered it.",
        "Ring it louder",
        "Ring it louder~Volume gives no reason."
      ],
      [
        "The gate needs a ticket AND a stamp.",
        "Pip has only a stamp.",
        "Wait for ticket",
        "Wait for ticket~Both conditions must hold.",
        "Open gate",
        "Open gate~Half the rule is missing."
      ],
      [
        "Pip wants to know if a parcel can ship.",
        "Start at the goal.",
        "Work backwards",
        "Work backwards~The goal points to required facts.",
        "List all parcels",
        "List all parcels~The shipping conditions remain hidden."
      ],
      [
        "A rule says birds fly. A penguin arrives.",
        "Repair the rule.",
        "Handle exceptions",
        "Handle exceptions~Pip can represent flightless birds.",
        "Remove penguins",
        "Remove penguins~The rule loses a real example."
      ],
      [
        "Rain makes paths wet. The path is wet.",
        "Explain the water.",
        "Check other causes",
        "Check other causes~A sprinkler could do it too.",
        "Declare rain",
        "Declare rain~The rule only ran one way."
      ]
    ]
  },
  "cause": {
    "place": "The rain observatory",
    "tile": 15,
    "remember": [
      "Association can hide another cause.",
      "Compare interventions fairly.",
      "A counterfactual changes one part of a story."
    ],
    "pages": [
      [
        "A slow clock recovers after a restart.",
        "Credit the restart?",
        "Check the timing",
        "Check the timing~The load also dropped at noon.",
        "Always restart",
        "Always restart~The coincidence became a rule."
      ],
      [
        "Both garden beds grow in sunshine.",
        "Test a fertilizer.",
        "Treat one matched bed",
        "Treat one matched bed~Pip now has a comparison.",
        "Treat both beds",
        "Treat both beds~Sunlight could explain both gains."
      ],
      [
        "Yesterday’s lamp stayed off.",
        "Ask a counterfactual.",
        "Had I flipped it?",
        "Had I flipped it?~Pip imagines a changed past.",
        "Was it dark?",
        "Was it dark?~That asks about the observed past."
      ],
      [
        "A chatbot offers a neat cause.",
        "Find stronger support.",
        "Check a comparison",
        "Check a comparison~Evidence can challenge the story.",
        "Request bold type",
        "Request bold type~Confidence changes the display."
      ],
      [
        "Umbrellas appear with puddles.",
        "Look behind both.",
        "Check rainfall",
        "Check rainfall~Rain can explain both observations.",
        "Remove umbrellas",
        "Remove umbrellas~Puddles keep forming."
      ]
    ]
  },
  "belief": {
    "place": "The evidence scales",
    "tile": 3,
    "remember": [
      "Keep the sample size with the rate.",
      "Update when fresh evidence arrives.",
      "Trace repeated claims to their source."
    ],
    "pages": [
      [
        "Two bridges have perfect records.",
        "Which saw more traffic?",
        "100 of 100",
        "100 of 100~Many crossings support that record.",
        "1 of 1",
        "1 of 1~One crossing tells a thinner story."
      ],
      [
        "A second ferry arrives late.",
        "Update one on-time arrival.",
        "One in two on time",
        "One in two on time~Both trips now count.",
        "Always on time",
        "Always on time~Pip ignored the second trip."
      ],
      [
        "Three uncertain relays must all work.",
        "Estimate the whole chain.",
        "Allow more failures",
        "Allow more failures~Any broken relay can stop delivery.",
        "Use the best relay",
        "Use the best relay~The weakest links disappear."
      ],
      [
        "Three notes repeat one witness.",
        "Count independent reports.",
        "One",
        "One~All three lead to the same person.",
        "Three",
        "Three~Copies inflate the evidence."
      ],
      [
        "A prediction says 80% each morning.",
        "Check its calibration.",
        "Compare many mornings",
        "Compare many mornings~About four in five should fit.",
        "Judge one morning",
        "Judge one morning~Either outcome can happen once."
      ],
      [
        "The oldest note was corrected.",
        "Repair the board.",
        "Trace dependent claims",
        "Trace dependent claims~Several conclusions used that note.",
        "Change its colour",
        "Change its colour~The old reasoning survives."
      ]
    ]
  },
  "rl": {
    "place": "The reward trail",
    "tile": 14,
    "remember": [
      "Actions earn feedback.",
      "Later rewards can guide earlier actions.",
      "Balance exploration with known rewards."
    ],
    "pages": [
      [
        "A puppy sits, then jumps.",
        "Reward sitting.",
        "Treat at the sit",
        "Treat at the sit~The reward arrives with the right action.",
        "Treat after jumping",
        "Treat after jumping~The jump gets the credit."
      ],
      [
        "Pip earns a star for each step.",
        "Pip walks in circles.",
        "Reward reaching home",
        "Reward reaching home~Now the goal pays off.",
        "Raise step reward",
        "Raise step reward~Circles become more profitable."
      ],
      [
        "Only the last stone pays out.",
        "Teach the first turn.",
        "Pass value backwards",
        "Pass value backwards~Earlier actions gain credit over trials.",
        "Forget the route",
        "Forget the route~The last stone stays a mystery."
      ],
      [
        "The left trail pays two. Right is unexplored.",
        "Learn what right offers.",
        "Try right once",
        "Try right once~Pip gains information.",
        "Stay left forever",
        "Stay left forever~A better route may stay hidden."
      ],
      [
        "A game offers endless practice rounds.",
        "Teach a new move.",
        "Try in simulation",
        "Try in simulation~Mistakes cost a restart.",
        "Wait for a manual",
        "Wait for a manual~No action gets feedback."
      ],
      [
        "Pip collects coins but misses the boat.",
        "Fix the score.",
        "Reward boarding",
        "Reward boarding~The payoff matches the destination.",
        "Add more coins",
        "Add more coins~The distraction grows."
      ]
    ]
  },
  "easy": {
    "place": "The climbing garden",
    "tile": 12,
    "remember": [
      "Start with manageable examples.",
      "Carry useful skills forward.",
      "Adjust difficulty from actual results."
    ],
    "pages": [
      [
        "Pip trips over a five-stone jump.",
        "Choose a first lesson.",
        "Cross one gap",
        "Cross one gap~The landing becomes learnable.",
        "Add another gap",
        "Add another gap~Pip still misses the first."
      ],
      [
        "Three students start on different steps.",
        "Compare teaching plans.",
        "Same final challenge",
        "Same final challenge~The finish line stays fair.",
        "Different final tests",
        "Different final tests~Scores reflect different questions."
      ],
      [
        "A small bridge taught Pip balance.",
        "Cross a wider river.",
        "Reuse balance",
        "Reuse balance~The new route shares a skill.",
        "Copy every step",
        "Copy every step~The stones have moved."
      ],
      [
        "The teacher calls the jump easy.",
        "Pip falls four times.",
        "Lower the gap",
        "Lower the gap~Feedback changes the lesson.",
        "Trust the label",
        "Trust the label~Practice keeps ending too soon."
      ],
      [
        "Pip always wins on one path.",
        "Check progress.",
        "Try an unseen path",
        "Try an unseen path~The new layout tests transfer.",
        "Repeat the path",
        "Repeat the path~Memory may carry the score."
      ]
    ]
  },
  "stream": {
    "place": "The changing tide",
    "tile": 15,
    "remember": [
      "Patterns can drift.",
      "Predict before seeing the answer.",
      "Limit how much one update can change."
    ],
    "pages": [
      [
        "The ferry timetable changes.",
        "Help a frozen predictor.",
        "Refresh its examples",
        "Refresh its examples~The new departures become visible.",
        "Wait a week",
        "Wait a week~Frozen weights stay put."
      ],
      [
        "The lunch rush moves to noon.",
        "Detect the shift.",
        "Track recent misses",
        "Track recent misses~The new pattern stands out.",
        "All-time average",
        "All-time average~Old days hide the change."
      ],
      [
        "Today’s arrival just came in.",
        "Measure tomorrow fairly.",
        "Log a forecast first",
        "Log a forecast first~The prediction precedes the answer.",
        "Train on tomorrow first",
        "Train on tomorrow first~The test leaks the answer."
      ],
      [
        "One storm delayed every boat.",
        "Avoid chasing noise.",
        "Blend several days",
        "Blend several days~One storm has less sway.",
        "Copy today exactly",
        "Copy today exactly~Tomorrow inherits a storm."
      ],
      [
        "A visitor submits a strange timetable.",
        "Before learning it.",
        "Check the source",
        "Check the source~Untrusted updates can be held back.",
        "Replace the schedule",
        "Replace the schedule~One visitor redirects the fleet."
      ],
      [
        "The new predictor misses more boats.",
        "Recover service.",
        "Restore last good run",
        "Restore last good run~Pip can investigate separately.",
        "Keep every change",
        "Keep every change~The regression reaches everyone."
      ]
    ]
  },
  "forget": {
    "place": "The memory attic",
    "tile": 19,
    "remember": [
      "New training can displace old skills.",
      "Revisit permitted examples.",
      "Retest old and new tasks together."
    ],
    "pages": [
      [
        "Pip learned Spanish and lost French.",
        "Find the missing skill.",
        "Try French again",
        "Try French again~The old task reveals the change.",
        "Test Spanish only",
        "Test Spanish only~New success hides an old loss."
      ],
      [
        "French cards gather dust.",
        "Plan tomorrow’s practice.",
        "Mix both decks",
        "Mix both decks~Old patterns get another turn.",
        "Hide the old deck",
        "Hide the old deck~Practice favours only Spanish."
      ],
      [
        "The old recordings must be deleted.",
        "Protect earlier learning.",
        "Freeze shared layers",
        "Freeze shared layers~Some learned features stay fixed.",
        "Keep secret copies",
        "Keep secret copies~The data rule is broken."
      ],
      [
        "A new model beats yesterday’s score.",
        "Check for tradeoffs.",
        "Score both languages",
        "Score both languages~A gain can hide a loss.",
        "Publish one number",
        "Publish one number~One skill could have collapsed."
      ],
      [
        "The door code changes daily in a puzzle.",
        "Keep Pip up to date.",
        "Read the current note",
        "Read the current note~The note can change independently.",
        "Retrain every morning",
        "Retrain every morning~A lookup became a training job."
      ],
      [
        "Pip remembers ten practice cards.",
        "Check the language skill.",
        "Try fresh sentences",
        "Try fresh sentences~New phrasing tests generalization.",
        "Repeat ten cards",
        "Repeat ten cards~Pip may just remember the cards."
      ]
    ]
  },
  "worldm": {
    "place": "The dream lagoon",
    "tile": 14,
    "remember": [
      "Predict how actions change a state.",
      "Plan in an imagined world.",
      "Check predictions against reality."
    ],
    "pages": [
      [
        "A stone looks too far away.",
        "Preview the landing.",
        "Simulate a jump",
        "Simulate a jump~Pip estimates the next position.",
        "Count stones",
        "Count stones~Spacing still matters."
      ],
      [
        "Two jumps lead to different islands.",
        "Look ahead.",
        "Roll out each route",
        "Roll out each route~The second landing changes the choice.",
        "Pick nearest stone",
        "Pick nearest stone~It may lead nowhere."
      ],
      [
        "The dream bridge holds. The real one bends.",
        "Improve the dream.",
        "Compare the motion",
        "Compare the motion~The model missed flexibility.",
        "Dream longer",
        "Dream longer~The same error travels further."
      ],
      [
        "A simulated car sees perfect sunshine.",
        "Prepare for rain.",
        "Test changing weather",
        "Test changing weather~Grip and visibility can change.",
        "Add sunny laps",
        "Add sunny laps~The missing condition remains."
      ],
      [
        "A tiny error grows over ten jumps.",
        "Correct the plan.",
        "Observe each landing",
        "Observe each landing~Pip can replan from the real position.",
        "Follow blindly",
        "Follow blindly~The next jump starts off course."
      ]
    ]
  },
  "cogarch": {
    "place": "The repair bench",
    "tile": 10,
    "remember": [
      "Separate perception, memory and action.",
      "Trace information across parts.",
      "Test which part a task depends on."
    ],
    "pages": [
      [
        "Pip sees two identical cables.",
        "Recall the faulty one.",
        "Consult the work log",
        "Consult the work log~Memory distinguishes the cables.",
        "Inspect colour",
        "Inspect colour~Both jackets look alike."
      ],
      [
        "Pip remembers the job but cannot move.",
        "Inspect the missing part.",
        "Action system",
        "Action system~A plan needs a way to act.",
        "Long-term memory",
        "Long-term memory~Pip already recalls the job."
      ],
      [
        "You hold a number while dialing.",
        "Which shelf lights up?",
        "Working memory",
        "Working memory~It keeps the digits briefly available.",
        "Motor control",
        "Motor control~Movement alone cannot hold the sequence."
      ],
      [
        "A sensor reports the right colour too late.",
        "Find the delay.",
        "Trace the handoff",
        "Trace the handoff~The queue held the reading.",
        "Replace every part",
        "Replace every part~The bottleneck remains unknown."
      ],
      [
        "Pip selects a tool that slipped away.",
        "Close the loop.",
        "Observe the result",
        "Observe the result~New input can change the plan.",
        "Declare success",
        "Declare success~The hand is empty."
      ]
    ]
  },
  "neurosym": {
    "place": "The receipt desk",
    "tile": 17,
    "remember": [
      "Use perception for messy inputs.",
      "Apply explicit rules to constraints.",
      "Ask when the evidence is ambiguous."
    ],
    "pages": [
      [
        "Coffee covers half a digit.",
        "Read the faded receipt.",
        "Offer likely digits",
        "Offer likely digits~The reader can surface uncertainty.",
        "Invent a total",
        "Invent a total~The stain hid useful evidence."
      ],
      [
        "A handwritten 7 looks like a 1.",
        "Check the candidate.",
        "Add the line items",
        "Add the line items~The sum helps distinguish readings.",
        "Choose prettier ink",
        "Choose prettier ink~Appearance ignores the arithmetic."
      ],
      [
        "The price must stay below a fixed limit.",
        "Enforce the limit.",
        "Exact comparison",
        "Exact comparison~The boundary is explicit.",
        "Guess from wording",
        "Guess from wording~A fluent guess can cross it."
      ],
      [
        "A scanner reads a date in June.",
        "Reject day 31.",
        "Calendar rule",
        "Calendar rule~June has only thirty days.",
        "Bigger font",
        "Bigger font~The date remains impossible."
      ],
      [
        "Two readings fit every check.",
        "Resolve the tie.",
        "Ask for a clear copy",
        "Ask for a clear copy~Pip needs new evidence.",
        "Pick the first",
        "Pick the first~The rules left both possible."
      ]
    ]
  },
  "squeeze": {
    "place": "The postcard press",
    "tile": 17,
    "remember": [
      "Look for repeated structure.",
      "Count the cost of the rule too.",
      "Check what survives compression."
    ],
    "pages": [
      [
        "A bell rings twelve identical beats.",
        "Fit it on a postcard.",
        "Repeat bell × 12",
        "Repeat bell × 12~One pattern describes every beat.",
        "List twelve bells",
        "List twelve bells~The card runs out of room."
      ],
      [
        "The string reads ABABABAC.",
        "Rebuild it exactly.",
        "AB × 3 then AC",
        "AB × 3 then AC~The last pair survives.",
        "AB × 4",
        "AB × 4~The last C disappears."
      ],
      [
        "A tiny code needs a giant dictionary.",
        "Measure the saving.",
        "Include the key",
        "Include the key~The receiver needs both pieces.",
        "Count symbols only",
        "Count symbols only~The hidden dictionary costs space."
      ],
      [
        "Pip repeats a poem perfectly.",
        "Test understanding.",
        "Ask about a new verse",
        "Ask about a new verse~A fresh case can reveal a useful pattern.",
        "Request playback",
        "Request playback~A recorder could do that."
      ],
      [
        "A short rule explains every old tide.",
        "Test its reach.",
        "Predict tomorrow",
        "Predict tomorrow~A new observation tests the pattern.",
        "Retell yesterday",
        "Retell yesterday~The rule was fitted to that tide."
      ]
    ]
  },
  "search": {
    "place": "The compass trail",
    "tile": 14,
    "remember": [
      "Define states, actions and a goal.",
      "Guide search with an estimate.",
      "Account for costs and uncertainty."
    ],
    "pages": [
      [
        "A map shows many islands.",
        "Make the route searchable.",
        "Mark allowed crossings",
        "Mark allowed crossings~Pip learns which moves exist.",
        "Paint the sea",
        "Paint the sea~The connections stay unknown."
      ],
      [
        "Every hop costs one. Pip needs fewest hops.",
        "Choose a search.",
        "Layer by layer",
        "Layer by layer~Nearer depths are explored first.",
        "First deep trail",
        "First deep trail~It may reach a long route first."
      ],
      [
        "A compass claims a shortcut costs ten when it costs two.",
        "Protect the shortest path.",
        "Use a lower bound",
        "Use a lower bound~An optimistic estimate keeps contenders alive.",
        "Keep the overestimate",
        "Keep the overestimate~The best path may be ignored."
      ],
      [
        "A gate opens only with a ticket.",
        "Include in the plan.",
        "Track ticket possession",
        "Track ticket possession~Two visits can have different options.",
        "Track location only",
        "Track location only~The return trip looks identical."
      ],
      [
        "A ferry sometimes cancels.",
        "Reach the picnic on time.",
        "Plan a backup",
        "Plan a backup~Pip can respond to a cancellation.",
        "Assume it sails",
        "Assume it sails~One delay strands the party."
      ],
      [
        "A direct crossing costs nine. Two hops cost four.",
        "Minimize cost.",
        "Two hops",
        "Two hops~Four beats nine.",
        "Direct crossing",
        "Direct crossing~Fewer hops cost more here."
      ]
    ]
  },
  "reflect": {
    "place": "The experiment loft",
    "tile": 19,
    "remember": [
      "Keep evidence from failures.",
      "Change the next attempt using that evidence.",
      "Get feedback from outside the model."
    ],
    "pages": [
      [
        "Three builders test paper boats.",
        "Learn from a leak.",
        "Mark the wet seam",
        "Mark the wet seam~The next fold has a target.",
        "Throw away the boat",
        "Throw away the boat~The clue goes with it."
      ],
      [
        "One seam still leaks.",
        "Compare two fixes.",
        "Change one fold",
        "Change one fold~Pip can see which change helped.",
        "Change everything",
        "Change everything~The cause gets lost."
      ],
      [
        "A report totals the wrong column.",
        "Give useful feedback.",
        "Show expected cells",
        "Show expected cells~The next attempt has evidence.",
        "Say “try harder”",
        "Say “try harder”~No clue identifies the error."
      ],
      [
        "A narrator doubts a correct date.",
        "Resolve it.",
        "Check the calendar",
        "Check the calendar~An outside record settles the question.",
        "Ask for more doubt",
        "Ask for more doubt~Confidence may change without evidence."
      ],
      [
        "The leak has stopped once.",
        "Keep the fix reliable.",
        "Repeat the water test",
        "Repeat the water test~The repair faces the same conditions.",
        "Trust the story",
        "Trust the story~A convincing explanation can still leak."
      ]
    ]
  },
  "swarm": {
    "place": "The firefly grove",
    "tile": 13,
    "remember": [
      "Local rules can create group behaviour.",
      "Shared marks coordinate work.",
      "Measure the cost of coordination."
    ],
    "pages": [
      [
        "Ants find two trails.",
        "Guide nearby ants.",
        "Leave a scent",
        "Leave a scent~A local signal guides the next ant.",
        "Wait for a leader",
        "Wait for a leader~No ant has that role."
      ],
      [
        "Everyone explores the same leaf.",
        "Spread the search.",
        "Mark explored leaves",
        "Mark explored leaves~Later ants can move on.",
        "Add more ants",
        "Add more ants~The crowd grows on one leaf."
      ],
      [
        "Twelve workers share one pen.",
        "Reduce waiting.",
        "Split the writing",
        "Split the writing~Independent work can proceed together.",
        "Hire twelve more",
        "Hire twelve more~The pen stays busy."
      ],
      [
        "A task is already claimed.",
        "Show the rest.",
        "Mark the shared board",
        "Mark the shared board~Every worker sees the claim.",
        "Tell one neighbour",
        "Tell one neighbour~Others may start the same job."
      ],
      [
        "A worker disappears with a claim.",
        "Recover the task.",
        "Expire stale marks",
        "Expire stale marks~An abandoned job becomes available.",
        "Keep marks forever",
        "Keep marks forever~The job stays locked."
      ]
    ]
  },
  "trust": {
    "place": "The trading bridge",
    "tile": 18,
    "remember": [
      "Repeated encounters change incentives.",
      "Build trust on observable behaviour.",
      "Give mistakes a way to be corrected."
    ],
    "pages": [
      [
        "Two traders both send empty boxes.",
        "Improve the joint return.",
        "Exchange useful goods",
        "Exchange useful goods~Both traders receive value.",
        "Keep both empty",
        "Keep both empty~Neither gains from the trade."
      ],
      [
        "One trader disappears after every deal.",
        "Give reputation a chance.",
        "Keep stable identities",
        "Keep stable identities~History follows each participant.",
        "Rename each round",
        "Rename each round~Past behaviour becomes invisible."
      ],
      [
        "A reliable partner misses one delivery.",
        "Allow recovery.",
        "Respond then reassess",
        "Respond then reassess~Cooperation can resume after repair.",
        "Retaliate forever",
        "Retaliate forever~One mistake poisons every round."
      ],
      [
        "A booking agent says it sent the request.",
        "Resolve a disagreement.",
        "Compare receipts",
        "Compare receipts~Both sides can trace the same job.",
        "Count promises",
        "Count promises~Repetition supplies no record."
      ],
      [
        "A partner repeatedly breaks agreements.",
        "Protect the next exchange.",
        "Limit exposure",
        "Limit exposure~Trust can follow verified behaviour.",
        "Increase the stake",
        "Increase the stake~The next loss could grow."
      ]
    ]
  },
  "shrink": {
    "place": "The bonsai lab",
    "tile": 13,
    "remember": [
      "Pruning cuts selected connections.",
      "Smaller representations can lose detail.",
      "Check rare cases after each change."
    ],
    "pages": [
      [
        "A model must fit a small device.",
        "Set the target.",
        "Measure working memory",
        "Measure working memory~Running needs room beyond the file.",
        "Count icons",
        "Count icons~The screen says little about memory."
      ],
      [
        "Pip holds the pruning shears.",
        "Make a first cut.",
        "Trim weak links",
        "Trim weak links~A small trial reveals the impact.",
        "Cut half at once",
        "Cut half at once~The first damaging cut stays hidden."
      ],
      [
        "Two paths carry similar signals.",
        "Test redundancy.",
        "Disable one path",
        "Disable one path~The other may cover it.",
        "Disable both",
        "Disable both~All copies disappear."
      ],
      [
        "Connections must stay, but each number can shrink.",
        "Choose the method.",
        "Quantization",
        "Quantization~Each weight can use fewer bits.",
        "Pruning",
        "Pruning~That removes connections."
      ],
      [
        "Average accuracy holds after cutting.",
        "Look for hidden loss.",
        "Retest rare signs",
        "Retest rare signs~Uncommon examples can suffer first.",
        "Test common signs",
        "Test common signs~The average already favours them."
      ]
    ]
  },
  "interp": {
    "place": "The glass engine",
    "tile": 5,
    "remember": [
      "Observe internal activity.",
      "Test hypotheses by changing a component.",
      "Check for other functions sharing that component."
    ],
    "pages": [
      [
        "A model spots bridges.",
        "Where is the learned pattern?",
        "Inspect activations",
        "Inspect activations~Pip can follow changing signals.",
        "Find a written rule",
        "Find a written rule~Training may have spread it across weights."
      ],
      [
        "A light flashes for every bridge.",
        "Test its role.",
        "Switch it off in a copy",
        "Switch it off in a copy~Changed results suggest a contribution.",
        "Count flashes alone",
        "Count flashes alone~Correlation leaves the role open."
      ],
      [
        "Pip sees a river under every bridge.",
        "Separate the two ideas.",
        "Try a dry viaduct",
        "Try a dry viaduct~The bridge remains without water.",
        "More river bridges",
        "More river bridges~Both clues still appear together."
      ],
      [
        "A change removes a bad prediction.",
        "Check side effects.",
        "Test unrelated pictures",
        "Test unrelated pictures~Other concepts may share the circuit.",
        "Retest one image",
        "Retest one image~Unrelated losses remain invisible."
      ],
      [
        "The model describes its own reasoning.",
        "Check the story.",
        "Run a controlled test",
        "Run a controlled test~Behaviour can challenge the explanation.",
        "Trust the narration",
        "Trust the narration~A plausible account can be invented."
      ]
    ]
  },
  "fool": {
    "place": "The misty lookout",
    "tile": 15,
    "remember": [
      "Small changes can affect a prediction.",
      "Test realistic variations.",
      "Seek independent evidence when signals disagree."
    ],
    "pages": [
      [
        "Two similar photos get different labels.",
        "Handle the disagreement.",
        "Flag for review",
        "Flag for review~Pip sees that the label is unstable.",
        "Pick bigger score",
        "Pick bigger score~Confidence can be misplaced."
      ],
      [
        "A camera sees the same toy in shadow.",
        "Test reliability.",
        "Compare both views",
        "Compare both views~The object stays fixed while light changes.",
        "Repeat one view",
        "Repeat one view~The shadow never enters the test."
      ],
      [
        "Tiny changes appear across many pixels.",
        "Explain a large shift.",
        "Consider combined effect",
        "Consider combined effect~Small contributions can add together.",
        "Inspect one pixel",
        "Inspect one pixel~One change hides the total."
      ],
      [
        "A sentence keeps its meaning after rewording.",
        "Check the reader.",
        "Compare paraphrases",
        "Compare paraphrases~Different answers reveal sensitivity.",
        "Count letters",
        "Count letters~Length cannot measure agreement."
      ],
      [
        "Two sensors disagree in fog.",
        "Check the scene.",
        "Use another observation",
        "Use another observation~Independent evidence can resolve doubt.",
        "Duplicate one reading",
        "Duplicate one reading~Copies share the same error."
      ]
    ]
  },
  "evolve": {
    "place": "The flight nursery",
    "tile": 13,
    "remember": [
      "Generate varied candidates.",
      "Test them against a useful goal.",
      "Keep diversity for later rounds."
    ],
    "pages": [
      [
        "A crooked antenna looks ridiculous.",
        "Judge its design.",
        "Measure reception",
        "Measure reception~An odd shape can perform well.",
        "Reject by shape",
        "Reject by shape~Looks may hide a good design."
      ],
      [
        "Two gliders fly farthest.",
        "Build another generation.",
        "Vary the winners",
        "Vary the winners~New designs inherit useful features.",
        "Clone one exactly",
        "Clone one exactly~The search stops exploring."
      ],
      [
        "A simulator gives only a final score.",
        "Compare candidates.",
        "Rank trial results",
        "Rank trial results~Selection can use a score alone.",
        "Demand a gradient",
        "Demand a gradient~The simulator supplies none."
      ],
      [
        "A model proposes a faster glider.",
        "Decide who wins.",
        "Run the same trials",
        "Run the same trials~All candidates face the same wind.",
        "Ask the proposer",
        "Ask the proposer~Its prediction could be wrong."
      ],
      [
        "A champion wins only in calm air.",
        "Test generality.",
        "Vary the wind",
        "Vary the wind~Different conditions expose weaknesses.",
        "Repeat calm flights",
        "Repeat calm flights~The champion keeps its favourite weather."
      ]
    ]
  },
  "limits": {
    "place": "The endless clock",
    "tile": 19,
    "remember": [
      "Some programs are easy to analyze.",
      "No universal halting decider exists.",
      "Bound the work a system can do."
    ],
    "pages": [
      [
        "An hourglass keeps turning.",
        "What does waiting prove?",
        "Still running",
        "Still running~It might finish on the next turn.",
        "Runs forever",
        "Runs forever~A long wait gives no such proof."
      ],
      [
        "A counter starts at three and drops by one until zero.",
        "Predict the stop.",
        "After three steps",
        "After three steps~Each step reduces the remaining count.",
        "Impossible to tell",
        "Impossible to tell~This case has a simple bound."
      ],
      [
        "A puzzle machine does the opposite of its own forecast.",
        "Which claim breaks?",
        "Perfect forecaster",
        "Perfect forecaster~Either prediction contradicts the outcome.",
        "Every program loops",
        "Every program loops~The puzzle says nothing about all programs looping."
      ],
      [
        "An agent keeps planning.",
        "Limit the run.",
        "Set a step budget",
        "Set a step budget~The surrounding system can stop work.",
        "Wait for certainty",
        "Wait for certainty~A guarantee may never arrive."
      ],
      [
        "A thousand trials all finished.",
        "State the result.",
        "These trials ended",
        "These trials ended~The evidence covers those runs.",
        "All inputs finish",
        "All inputs finish~Untested cases remain."
      ]
    ]
  },
  "agi": {
    "place": "The horizon tower",
    "tile": 15,
    "remember": [
      "Define what general means.",
      "Test across unfamiliar tasks.",
      "Report uneven abilities separately."
    ],
    "pages": [
      [
        "Two guests disagree about general intelligence.",
        "Start the debate.",
        "Define the target",
        "Define the target~They may mean different abilities.",
        "Pick a year",
        "Pick a year~A date needs a milestone."
      ],
      [
        "Pip sets a finish line.",
        "Make it measurable.",
        "Name tasks and scores",
        "Name tasks and scores~Others can apply the same test.",
        "Say “smart enough”",
        "Say “smart enough”~Each judge imagines a different bar."
      ],
      [
        "A maths champion loses a simple game.",
        "Show the pattern.",
        "Plot both skills",
        "Plot both skills~Strengths and gaps stay visible.",
        "Show one average",
        "Show one average~The gap vanishes."
      ],
      [
        "A model passes familiar puzzles.",
        "Test flexibility.",
        "Change the rules",
        "Change the rules~A new setting tests adaptation.",
        "Reuse the answers",
        "Reuse the answers~Recall could carry the result."
      ],
      [
        "Two headlines predict different milestones.",
        "Compare fairly.",
        "Match definitions",
        "Match definitions~The forecasts need a shared target.",
        "Average dates",
        "Average dates~The dates describe different events."
      ]
    ]
  },
  "selfimp": {
    "place": "The turning workshop",
    "tile": 8,
    "remember": [
      "Improvement can feed the next cycle.",
      "Measure bottlenecks outside the model.",
      "Keep evaluation independent."
    ],
    "pages": [
      [
        "Pip makes a better tool.",
        "Close the improvement loop.",
        "Use it on the next tool",
        "Use it on the next tool~One gain can help produce another.",
        "Put it on display",
        "Put it on display~The next build stays unchanged."
      ],
      [
        "Each new trial takes twice as long.",
        "Estimate the pace.",
        "Include trial time",
        "Include trial time~Growing costs can slow the loop.",
        "Count gains alone",
        "Count gains alone~A better result may take years."
      ],
      [
        "An assistant speeds up design drafts.",
        "Where is the delay now?",
        "Check physical tests",
        "Check physical tests~Real experiments still take time.",
        "Assume instant results",
        "Assume instant results~Only drafting got faster."
      ],
      [
        "A candidate wants to grade itself.",
        "Who checks the change?",
        "Independent evaluator",
        "Independent evaluator~The test stays outside the proposal.",
        "Candidate alone",
        "Candidate alone~It could reward easier questions."
      ],
      [
        "The latest round doubled progress.",
        "Forecast the next ten.",
        "Try several assumptions",
        "Try several assumptions~Future difficulty remains uncertain.",
        "Guarantee doubling",
        "Guarantee doubling~One round cannot fix the curve."
      ]
    ]
  },
  "singular": {
    "place": "The far horizon",
    "tile": 15,
    "remember": [
      "Separate observations from projections.",
      "Change assumptions to see the range.",
      "Choose useful actions across scenarios."
    ],
    "pages": [
      [
        "A road bends out of sight.",
        "Draw the unknown part.",
        "Use a dotted line",
        "Use a dotted line~The bend marks a limit to visibility.",
        "Draw a certain end",
        "Draw a certain end~The road may continue."
      ],
      [
        "The chart ends this morning.",
        "Show what was measured.",
        "Stop solid ink today",
        "Stop solid ink today~Everything later is a projection.",
        "Extend solid ink",
        "Extend solid ink~A guess now looks observed."
      ],
      [
        "One forecaster gives three dates.",
        "Explain the shift.",
        "Compare assumptions",
        "Compare assumptions~A different slope can move the crossing.",
        "Pick the middle",
        "Pick the middle~The reasons remain hidden."
      ],
      [
        "Pip imagines fast, slow and stalled progress.",
        "Stress-test a plan.",
        "Try all three",
        "Try all three~A weak spot appears in the slow case.",
        "Try fastest only",
        "Try fastest only~The plan relies on one future."
      ],
      [
        "Monday arrives without a breakthrough.",
        "Pick a useful project.",
        "Learn to check outputs",
        "Learn to check outputs~That skill helps at different speeds.",
        "Wait for one date",
        "Wait for one date~The date may keep moving."
      ],
      [
        "A headline promises an exact turning point.",
        "Look under the claim.",
        "Find the assumptions",
        "Find the assumptions~The date depends on a model.",
        "Count reposts",
        "Count reposts~Popularity cannot establish a timeline."
      ]
    ]
  },
  "hire": {
    "place": "The apprentice shop",
    "tile": 0,
    "remember": [
      "Give an agent a bounded job.",
      "Enforce limits outside the agent.",
      "Review results and retain responsibility."
    ],
    "pages": [
      [
        "A shop assistant offers everything free.",
        "Protect the till.",
        "Enforce a price floor",
        "Enforce a price floor~The checkout can reject the sale.",
        "Post a reminder",
        "Post a reminder~A reminder can be overlooked."
      ],
      [
        "Pip has one trainee.",
        "Choose a first job.",
        "Draft product labels",
        "Draft product labels~Drafts are easy to inspect.",
        "Approve all refunds",
        "Approve all refunds~A mistake immediately moves money."
      ],
      [
        "The trial month ends.",
        "Evaluate the helper.",
        "Count fixes and time",
        "Count fixes and time~Review effort belongs in the total.",
        "Count outputs",
        "Count outputs~A pile of errors can look productive."
      ],
      [
        "A solo founder delegates support.",
        "Who handles disputes?",
        "Named human owner",
        "Named human owner~Customers have a way to escalate.",
        "Nobody",
        "Nobody~An unresolved complaint has no home."
      ],
      [
        "An agent asks a person to help.",
        "Before accepting.",
        "Check terms and scope",
        "Check terms and scope~The person can judge the request.",
        "Assume authority",
        "Assume authority~The requester may lack permission."
      ],
      [
        "The agent passed a small trial.",
        "Expand the role.",
        "Add one checked duty",
        "Add one checked duty~New risks can be measured separately.",
        "Unlock everything",
        "Unlock everything~The trial covered only one task."
      ]
    ]
  },
  "made": {
    "place": "The maker’s desk",
    "tile": 17,
    "remember": [
      "Describe a concrete problem.",
      "Make small changes and preserve tests.",
      "A person decides what ships."
    ],
    "pages": [
      [
        "Pip wants an app for lost receipts.",
        "Start the brief.",
        "Find one by date",
        "Find one by date~The result can be demonstrated.",
        "Make it amazing",
        "Make it amazing~Nobody can tell when it works."
      ],
      [
        "A helper suggests six changes.",
        "Keep review manageable.",
        "Try one change",
        "Try one change~Pip can trace any new failure.",
        "Mix all six",
        "Mix all six~The cause gets buried."
      ],
      [
        "The app must keep originals intact.",
        "Keep that rule visible.",
        "Write a project rule",
        "Write a project rule~The next session can read it too.",
        "Mention it once",
        "Mention it once~Tomorrow’s session may miss it."
      ],
      [
        "The same bug returns three times.",
        "Break the cycle.",
        "Save a failing test",
        "Save a failing test~The next fix must pass that example.",
        "Repeat the request",
        "Repeat the request~The helper lacks new evidence."
      ],
      [
        "A build looks ready.",
        "Choose the release gate.",
        "Human review",
        "Human review~Someone checks real results and scope.",
        "Automatic praise",
        "Automatic praise~The author missed a defect before."
      ],
      [
        "Support messages arrive after launch.",
        "Plan next week.",
        "Leave maintenance time",
        "Leave maintenance time~Real users uncover new cases.",
        "Assume work ended",
        "Assume work ended~Reports begin to pile up."
      ],
      [
        "A new fix works on Pip’s laptop.",
        "Before sharing it.",
        "Test a fresh install",
        "Test a fresh install~Missing files show up on a clean start.",
        "Show a screenshot",
        "Show a screenshot~A picture cannot test installation."
      ]
    ]
  },
  "anatomy": {
    "place": "The cutaway studio",
    "tile": 6,
    "remember": [
      "Separate the file from the working model.",
      "Record changes for undo.",
      "Verify saved output before replacing anything."
    ],
    "pages": [
      [
        "A page opens as a stream of bytes.",
        "Before editing.",
        "Parse the structure",
        "Parse the structure~The editor can identify paragraphs.",
        "Paint raw bytes",
        "Paint raw bytes~The screen fills with symbols."
      ],
      [
        "Pip changes a heading in a document.",
        "Preserve its role.",
        "Update the style",
        "Update the style~The heading remains identifiable.",
        "Enlarge a screenshot",
        "Enlarge a screenshot~It looks big but loses structure."
      ],
      [
        "A PDF lays letters at exact positions.",
        "Read two columns.",
        "Check reading order",
        "Check reading order~Positions help reconstruct the lines.",
        "Join across the gap",
        "Join across the gap~Two sentences get tangled."
      ],
      [
        "Pip zooms to twice the size.",
        "What should change?",
        "The view",
        "The view~The saved document stays intact.",
        "All font sizes",
        "All font sizes~Printing now changes too."
      ],
      [
        "A paragraph vanishes.",
        "Prepare an undo step.",
        "Keep the old text",
        "Keep the old text~The deleted words can return.",
        "Store the cursor",
        "Store the cursor~Position alone cannot restore words."
      ],
      [
        "The disk fills halfway through saving.",
        "Protect the original.",
        "Write a temporary copy",
        "Write a temporary copy~Failure leaves the old file available.",
        "Overwrite as you go",
        "Overwrite as you go~Half the original disappears."
      ],
      [
        "A price feeds three totals.",
        "Update the sheet.",
        "Follow dependencies",
        "Follow dependencies~All affected formulas recalculate.",
        "Refresh one cell",
        "Refresh one cell~Other totals stay stale."
      ],
      [
        "A drawing needs a movable caption.",
        "Where should it live?",
        "Separate layer",
        "Separate layer~The words can move independently.",
        "Paint onto background",
        "Paint onto background~Moving letters lifts the sky too."
      ],
      [
        "The export looks right in memory.",
        "Verify the file.",
        "Reopen the output",
        "Reopen the output~The reader checks what reached disk.",
        "Inspect the canvas",
        "Inspect the canvas~The canvas predates saving."
      ]
    ]
  },
  "adeebometer": {
    "place": "The signal tower",
    "tile": 16,
    "remember": [
      "Check from the device outward.",
      "Investigate the earliest failed step.",
      "Save recent evidence before it disappears."
    ],
    "pages": [
      [
        "Pip’s video freezes.",
        "Start close to home.",
        "Check the PC",
        "Check the PC~A busy device can mimic network lag.",
        "Blame the provider",
        "Blame the provider~The player itself may be stuck."
      ],
      [
        "One page refuses to load.",
        "Narrow the fault.",
        "Compare another site",
        "Compare another site~A working site narrows the search.",
        "Refresh one page",
        "Refresh one page~The problem still has many causes."
      ],
      [
        "The local connection and every later check fail.",
        "Investigate first.",
        "Local connection",
        "Local connection~Later checks depend on it.",
        "Distant server",
        "Distant server~The tests never reached it."
      ],
      [
        "The glitch just ended.",
        "Find the spike.",
        "Recent history",
        "Recent history~The earlier readings survived.",
        "Live reading",
        "Live reading~Everything looks quiet now."
      ],
      [
        "A tiny widget uses too much CPU.",
        "Reduce its own effect.",
        "Sample less often",
        "Sample less often~The monitor adds less load.",
        "Poll continuously",
        "Poll continuously~Pip changes the thing being measured."
      ],
      [
        "A new diagnosis blames the wrong hop.",
        "Prevent a repeat.",
        "Replay a known trace",
        "Replay a known trace~The expected finding is testable.",
        "Change the icon",
        "Change the icon~The same rule still misfires."
      ],
      [
        "One slow sample appears at noon.",
        "Write the report.",
        "Describe the spike",
        "Describe the spike~The evidence covers that moment.",
        "Declare a daily fault",
        "Declare a daily fault~One event gives no schedule."
      ]
    ]
  },
  "pdfbrick": {
    "place": "The paper workshop",
    "tile": 17,
    "remember": [
      "Preserve the original.",
      "Route edits through one controller.",
      "Reopen the result and check unfamiliar content."
    ],
    "pages": [
      [
        "A contract needs one page turned.",
        "Keep the file local.",
        "Open a local copy",
        "Open a local copy~The document stays on this device.",
        "Upload for rotation",
        "Upload for rotation~The file leaves the device."
      ],
      [
        "The third sheet is upside down.",
        "Choose the target.",
        "Page three only",
        "Page three only~Other pages keep their orientation.",
        "Rotate the view",
        "Rotate the view~Reopening loses a view-only change."
      ],
      [
        "Two edits arrive together.",
        "Keep undo in order.",
        "One write controller",
        "One write controller~Both changes enter the same history.",
        "Independent writers",
        "Independent writers~One revision may overwrite another."
      ],
      [
        "A Word file contains headings and images.",
        "Preserve the layout clues.",
        "Read document parts",
        "Read document parts~Styles and images inform the view.",
        "Extract letters alone",
        "Extract letters alone~The page loses its structure."
      ],
      [
        "An unfamiliar object appears in a file.",
        "Avoid silent loss.",
        "Preserve or warn",
        "Preserve or warn~Pip can stop a lossy edit.",
        "Drop unknown data",
        "Drop unknown data~A signature field might disappear."
      ],
      [
        "A saved form loses a checkbox.",
        "Capture the defect.",
        "Test a sample form",
        "Test a sample form~The export can be checked repeatedly.",
        "Test plain pages",
        "Test plain pages~They have no boxes to lose."
      ],
      [
        "The new PDF is ready.",
        "Before replacing anything.",
        "Reopen the copy",
        "Reopen the copy~Pip confirms page count and rotation.",
        "Delete the original",
        "Delete the original~A bad export could become the only copy."
      ]
    ]
  },
  "veraxfer": {
    "place": "The freight line",
    "tile": 9,
    "remember": [
      "Check whether a transfer can resume.",
      "Track each completed range.",
      "Verify the result before delivery."
    ],
    "pages": [
      [
        "A transfer stops at 99%.",
        "Find reusable work.",
        "Read the checkpoint",
        "Read the checkpoint~Completed ranges can be identified.",
        "Trust the bar",
        "Trust the bar~A percentage gives no byte locations."
      ],
      [
        "Pip wants four download lanes.",
        "Check the server first.",
        "Ask about ranges",
        "Ask about ranges~The source may support separate pieces.",
        "Split unconditionally",
        "Split unconditionally~The server may return four full files."
      ],
      [
        "One lane lags far behind.",
        "Use an idle lane.",
        "Share remaining work",
        "Share remaining work~The last stretch can finish sooner.",
        "Repeat finished work",
        "Repeat finished work~The bottleneck stays busy."
      ],
      [
        "Two copies have identical lengths.",
        "Compare content.",
        "Check a trusted digest",
        "Check a trusted digest~A changed byte can be detected.",
        "Compare names",
        "Compare names~Different contents can share a name."
      ],
      [
        "The source changed overnight.",
        "Before resuming.",
        "Check file identity",
        "Check file identity~Pieces must belong to one version.",
        "Join old and new",
        "Join old and new~The result mixes two editions."
      ],
      [
        "A crash lost the final block.",
        "Reproduce the failure.",
        "Interrupt a test copy",
        "Interrupt a test copy~The resume path gets exercised.",
        "Test smooth transfers",
        "Test smooth transfers~Recovery never runs."
      ],
      [
        "Verification fails after assembly.",
        "At the finish line.",
        "Hold the partial file",
        "Hold the partial file~The good destination stays intact.",
        "Publish it anyway",
        "Publish it anyway~A broken file looks complete."
      ]
    ]
  },
  "scenebrick": {
    "place": "The instant camera",
    "tile": 11,
    "remember": [
      "Be ready before the moment passes.",
      "Freeze the scene before selection.",
      "Remove private pixels from the actual export."
    ],
    "pages": [
      [
        "A notice vanishes in a second.",
        "Catch the next one.",
        "Prepare a shortcut",
        "Prepare a shortcut~A single press can catch it.",
        "Open menus later",
        "Open menus later~The notice is gone."
      ],
      [
        "The pointer moves as Pip selects a region.",
        "Keep the first moment.",
        "Freeze the frame",
        "Freeze the frame~The selection uses one stable image.",
        "Capture after dragging",
        "Capture after dragging~The picture has changed."
      ],
      [
        "The capture tool starts slowly.",
        "Shorten the wait.",
        "Prepare capture resources",
        "Prepare capture resources~Less work remains at keypress.",
        "Load on demand",
        "Load on demand~The moment may pass during setup."
      ],
      [
        "A screenshot contains a private address.",
        "Remove it for sharing.",
        "Redact exported pixels",
        "Redact exported pixels~The released copy loses the address.",
        "Add a movable sticker",
        "Add a movable sticker~The original pixels remain beneath."
      ],
      [
        "A cropped copy enters the evidence folder.",
        "Keep its history clear.",
        "Link to the original",
        "Link to the original~The change has a traceable source.",
        "Replace the source",
        "Replace the source~The earlier image disappears."
      ],
      [
        "Pip needs only one window.",
        "Reduce what is collected.",
        "Capture that window",
        "Capture that window~Unrelated messages stay out.",
        "Capture all displays",
        "Capture all displays~A private chat slips in."
      ],
      [
        "A selection shifts on a second display.",
        "Recreate the issue.",
        "Test mixed scaling",
        "Test mixed scaling~The coordinate mismatch returns.",
        "Use identical displays",
        "Use identical displays~The troublesome difference disappears."
      ],
      [
        "A redacted file is ready.",
        "Check before sharing.",
        "Inspect final export",
        "Inspect final export~Pip sees what others will receive.",
        "Inspect editor only",
        "Inspect editor only~The exported layers may differ."
      ]
    ]
  },
  "lifethrift": {
    "place": "The ledger desk",
    "tile": 3,
    "remember": [
      "Keep imports separate from the ledger.",
      "Review changes before committing.",
      "Use whole cents and reserve known bills."
    ],
    "pages": [
      [
        "Pip can’t explain yesterday’s total.",
        "Trace the change.",
        "Group transactions",
        "Group transactions~The repeated fares become visible.",
        "Look at balance only",
        "Look at balance only~One number hides the purchases."
      ],
      [
        "A bank file has two unfamiliar rows.",
        "Before posting.",
        "Preview the import",
        "Preview the import~Pip can reject a bad match.",
        "Write directly",
        "Write directly~Mistakes reach the ledger."
      ],
      [
        "Three items cost ten cents each.",
        "Store each amount exactly.",
        "10 whole cents",
        "10 whole cents~The total is 30 integer cents.",
        "Rounded dollars",
        "Rounded dollars~Every item rounds away."
      ],
      [
        "The sample purse has $50 with $35 reserved.",
        "What is unreserved?",
        "$15",
        "$15~The upcoming bill stays covered.",
        "$50",
        "$50~The same $35 gets counted twice."
      ],
      [
        "A statement overlaps last month.",
        "Avoid duplicate entries.",
        "Review matching rows",
        "Review matching rows~Overlapping transactions can be resolved.",
        "Import twice",
        "Import twice~The same lunch appears twice."
      ],
      [
        "A refund appears as a charge.",
        "Protect the next import.",
        "Test signed amounts",
        "Test signed amounts~The test distinguishes credits and debits.",
        "Check row count",
        "Check row count~The number of rows still matches."
      ],
      [
        "A file reader needs to parse dates.",
        "Choose access.",
        "Read import only",
        "Read import only~The ledger stays behind review.",
        "Full ledger access",
        "Full ledger access~Parsing a date needs no write access."
      ]
    ]
  },
  "topogram": {
    "place": "The map room",
    "tile": 18,
    "remember": [
      "Extract facts before drawing.",
      "Require evidence for links.",
      "Keep uncertain gaps visible."
    ],
    "pages": [
      [
        "Pip opens a thousand lines of device notes.",
        "Start a map.",
        "Extract devices",
        "Extract devices~Named nodes give the map structure.",
        "Draw every line",
        "Draw every line~Comments become imaginary equipment."
      ],
      [
        "A folder mixes several formats.",
        "Route the files.",
        "Identify each format",
        "Identify each format~The right reader gets each file.",
        "Use one layout",
        "Use one layout~Fields land in the wrong places."
      ],
      [
        "Two interfaces share matching point-to-point records.",
        "Build a candidate link.",
        "Match both endpoints",
        "Match both endpoints~Each end supports the connection.",
        "Match ink colour",
        "Match ink colour~The diagram style proves nothing."
      ],
      [
        "A neighbour is missing from the records.",
        "Show the uncertainty.",
        "Leave an open end",
        "Leave an open end~The map exposes missing information.",
        "Invent a router",
        "Invent a router~A guess looks like equipment."
      ],
      [
        "A hundred labels overlap.",
        "Clarify the view.",
        "Group related nodes",
        "Group related nodes~The detail remains available.",
        "Delete real nodes",
        "Delete real nodes~The cleaner map loses facts."
      ],
      [
        "A new format reverses two columns.",
        "Check the reader.",
        "Test known endpoints",
        "Test known endpoints~The reversed link becomes visible.",
        "Count lines",
        "Count lines~The same number still arrives."
      ],
      [
        "A surprising bridge appears.",
        "Explain it.",
        "Open source records",
        "Open source records~Pip can inspect both endpoints.",
        "Thicken the line",
        "Thicken the line~A bolder guess stays a guess."
      ]
    ]
  },
  "mindbot": {
    "place": "The local archive",
    "tile": 17,
    "remember": [
      "Identify the requested fact.",
      "Trace the answer to its source.",
      "Ask or abstain when evidence runs out."
    ],
    "pages": [
      [
        "Pip needs a fact from a private notebook.",
        "Start the search.",
        "Local index",
        "Local index~The notes stay on the device.",
        "Send the notebook",
        "Send the notebook~The whole notebook leaves home."
      ],
      [
        "“When did Mira join?” appears on a card.",
        "Find the answer type.",
        "A date",
        "A date~When points to time.",
        "A name",
        "A name~Mira is already in the question."
      ],
      [
        "An exact project ID appears in the query.",
        "Try the strongest clue.",
        "Match that ID",
        "Match that ID~It distinguishes similar projects.",
        "Search “project”",
        "Search “project”~Every project competes."
      ],
      [
        "A note gives a date without a source.",
        "Before stating it as fact.",
        "Find the original line",
        "Find the original line~Pip can show where it came from.",
        "Invent a citation",
        "Invent a citation~The claim becomes harder to check."
      ],
      [
        "Two people are named Mira.",
        "Resolve the question.",
        "Ask which Mira",
        "Ask which Mira~One detail can separate the records.",
        "Pick the first",
        "Pick the first~The other Mira may be intended."
      ],
      [
        "A large folder strains memory.",
        "Keep the search bounded.",
        "Load likely passages",
        "Load likely passages~Only a small set needs close reading.",
        "Load every file",
        "Load every file~Working memory fills up."
      ],
      [
        "A search finds the right file but the wrong date.",
        "Locate the failure.",
        "Check line selection",
        "Check line selection~The file was already found.",
        "Add more files",
        "Add more files~The wrong line still wins."
      ],
      [
        "A fix works for one phrasing.",
        "Check its reach.",
        "Test new questions",
        "Test new questions~Different wording tests the change.",
        "Repeat one example",
        "Repeat one example~A special case could pass."
      ],
      [
        "The notebook never mentions a blue kayak.",
        "Answer honestly.",
        "Say what is missing",
        "Say what is missing~Pip distinguishes absence from a fact.",
        "Use a red kayak",
        "Use a red kayak~The object does not match."
      ]
    ]
  },
  "doors": {
    "place": "The team workshop",
    "tile": 8,
    "remember": [
      "Share application logic across interfaces.",
      "Grant each role limited tools.",
      "Keep final approval with a person."
    ],
    "pages": [
      [
        "Pip and an agent both rotate a page.",
        "Keep the result consistent.",
        "Use one operation",
        "Use one operation~The same checks apply to both.",
        "Duplicate the rules",
        "Duplicate the rules~One version can drift."
      ],
      [
        "A helper only needs to inspect a report.",
        "Grant a tool.",
        "Read report",
        "Read report~The job fits the permission.",
        "Delete reports",
        "Delete reports~The role gains unnecessary power."
      ],
      [
        "Six projects report issues at once.",
        "Avoid duplicate fixes.",
        "Assign clear owners",
        "Assign clear owners~Each task has a visible claim.",
        "Send all to everyone",
        "Send all to everyone~Workers collide on the same change."
      ],
      [
        "An agent prepares a release.",
        "Who gives the last yes?",
        "Human reviewer",
        "Human reviewer~A person checks what will ship.",
        "Drafting agent",
        "Drafting agent~The proposal approves itself."
      ],
      [
        "A proposed edit fails its checks.",
        "Protect the working copy.",
        "Keep it isolated",
        "Keep it isolated~The failed change can be examined.",
        "Apply it everywhere",
        "Apply it everywhere~The error spreads across projects."
      ],
      [
        "A team closes twenty tickets.",
        "Measure actual repairs.",
        "Replay reported failures",
        "Replay reported failures~A real fix changes the outcome.",
        "Count closed labels",
        "Count closed labels~A label can change without a fix."
      ],
      [
        "Pip must explain a change tomorrow.",
        "Keep the evidence.",
        "Record action and result",
        "Record action and result~The team can trace what happened.",
        "Keep only applause",
        "Keep only applause~The decision trail is gone."
      ]
    ]
  }
};
