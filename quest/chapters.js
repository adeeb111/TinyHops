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
  }
};
