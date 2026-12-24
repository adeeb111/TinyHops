// What every piece of code in the course is, what it does, and what else it could have been written in.
// EXPL: [language, what it is, [[from line, to line, plain words], ...], could it have been another language?]
const EXPL={
'code/sort_mail.py':['Python','A tiny program that learns from six sorted emails and then sorts new ones.',[
[1,9,'The training data. Six emails, each with the pile it belongs to. This is the only knowledge the program gets.'],
[10,13,'The learning. It cuts every email into words and counts how often each word appears in each pile. When this is done, those counts are the model.'],
[15,20,'The using. For a new email it looks up each word and adds up the points for both piles. It learns nothing here.'],
[22,25,'It prints two of the counts and tries two new emails, so you can see that it works.']],
'Yes, any language can count words. In C# or Rust it would be longer and run faster, but with six emails you would never notice. Python was chosen because you can almost read it aloud.'],
'code/one_knob.py':['Python','A model with a single knob that learns how many hours a job takes.',[
[1,3,'The starting point: one job from the past, a first guess for the knob, and how big each correction may be.'],
[5,9,'The training, eight times in a row: guess, see how far off it was, turn the knob a little, and print what happened.']],
'Yes. Real training is also started from Python, but the heavy sums run in C++ on the graphics card. Python only gives the orders.'],
'code/check_answer.py':['Python','A guard that checks what a model wrote before your program believes it.',[
[1,4,'It fetches the tool for reading JSON, and sets out the email and the allowed piles.'],
[6,12,'Four example answers, typed in by hand. The first is good, and the other three each have a mistake in them.'],
[14,23,'The check. Is the pile on the list? Is the quote really in the email? Is the customer number in the email? It stops at the first problem and says what it is.'],
[25,26,'It runs the check on all four and prints the result.']],
'Yes, and it should be written in whatever your app is written in. A check like this belongs right next to the code that uses the answer. In a web app that would be TypeScript, in a Windows app C#.'],
'code/desk.py':['Python','A calculator for the cost of a long chat, with and without a cache.',[
[1,2,'One question with its answer is 500 tokens. Both bills start at zero.'],
[4,7,'Forty turns. Each time it adds what you pay without a cache (everything again) and with a cache (the old part nearly free).'],
[8,10,'It prints only four of the forty turns, so the table stays short.']],
'Yes, or no language at all: this could be a spreadsheet. Use code when you want to repeat it often or build on it.'],
'code/luck.py':['Python','A simulation that shows how much luck there is in a test score.',[
[1,2,'It gets a random number generator and gives it a fixed start, so that you and I see the same numbers.'],
[4,6,'One test: ask a bot that is truly right 80% of the time to do some emails, and count how many went well.'],
[8,9,'It repeats that test eight times with 20 emails, and eight times with 500.']],
'Yes. For millions of repeats a faster language would help. Here it is done before you blink.'],
'code/tiny_rag.py':['Python','A complete little search engine: four pages, two ways to search, and a merge.',[
[1,10,'The library. Four help pages, and the spot of each page on our map of meaning.'],
[12,20,'Search by words. A page gets points for every word it shares with the question, and more points if the word is rare.'],
[22,24,'Search by meaning. It sorts the pages by how close they are on the map.'],
[26,28,'The merge (RRF). It turns the position on each list into points and adds them up.'],
[30,37,'Here it all comes together: ask a question, run both searches, and print the lists and the final score.']],
'Yes. Real search engines are often written in Java, C++ or Rust, because they go through millions of pages and people are waiting. Python is fine for trying out an idea.'],
'code/attention.py':['Python','The attention sum from this lesson, done by a computer.',[
[1,5,'The question that "it" asks, and the badges of the three words, as numbers.'],
[7,10,'For each word: multiply the matching numbers and add them up. That gives the points.'],
[12,14,'Softmax: it turns the points into percentages, with a clear lead for the winner.']],
'Yes. In a real model this happens billions of times per answer, so it runs in special code on a graphics card. The sum stays the same.'],
'code/seats.py':['Python','A race between two buses, to see which one brings twelve people home first.',[
[1,3,'Twelve answers, with their length. Some are short and some are long.'],
[5,6,'Bus 1: take four at a time, and wait for the longest one of each group.'],
[8,14,'Bus 2: whenever a seat is free, put the next one in it. Every round, everybody writes one token.'],
[16,17,'It prints how long each bus took.']],
'Yes. The real thing, inside a model server, is written in Python with C++ underneath, or fully in C++ or Rust.'],
'code/small_first.py':['Python','A simulation of the small model that asks the big one for help.',[
[1,7,'It makes up 100 emails. For each one it notes how sure the small model is, and which of the two models gets it right.'],
[9,9,'The prices: the big model costs twenty times as much.'],
[11,21,'The rule. The small model always tries. If it isn\'t sure enough, the big one does it too, and you pay for both.'],
[23,29,'The knob you can turn, and the result: how many were right, and what it cost.']],
'Yes. Put this rule in the language of your own app. It is ten lines anywhere.']};
// SNIP: [language, what it is and what it does] for the snippets in the technical notes.
const SNIP={
agents:{0:['JSON','The messages between the model and your program. In the first, the model asks for two tools. In the second, your program sends both results back. One worked, and the other says it failed and may be tried again.'],1:['Python','The loop that keeps an agent going. Ask the model, look at why it stopped, run the tools it asked for, and ask again. The last line is the emergency brake: too much money or too many rounds, and it goes to a person.']},
tools:{0:['JSON','The description of one tool, as the model gets to see it: its name, when to use it, and what must be filled in. The odd text after "pattern" only means: 4 to 8 digits.'],2:['JSON','An error message meant for a model. It says what kind of error it was, if trying again makes sense, and what to do instead.'],3:['Pseudocode and SQL','How to avoid paying a refund twice. It makes a fingerprint of the refund and stores it. If the same fingerprint comes in again, nothing is paid and you get the first result back. SQL is the language of databases.']},
code:{1:['JSON','What goes in and out of a hook. Claude Code says "I want to run this command", and your hook answers "no, and here is why".'],3:['Shell command','One command that starts Claude Code without a person, for example on a build server. The words with -- in front are settings: which tools, how many rounds, and what form the answer has.']},
prompts:{0:['Python','A request to Claude with a form attached. The last line checks why the model stopped before it uses the answer.'],2:['JSON','An answer in the form of an invoice. The order is on purpose: first the items and a quote, then the total, and only then the verdict.']},
context:{0:['JSON','Part of a request that says "keep this for next time" in two places: after the fixed rules, and after the newest question.'],1:['JSON','A rule for cleaning the desk: above 100,000 tokens, throw away old tool results, but keep the last three and never the policy.'],2:['Plain text','No code, but a card with facts that your program puts on the desk with every question.']},
models:{0:['Formula','How points become percentages, and what the temperature T does to them. With a low T the winner takes nearly everything.']},
rag:{0:['Formula','The RRF sum for three documents. B wins because it is high on both lists.']},
evals:{0:['Formula','A check whether 19 against 6 can be luck. Above 2 means: probably not.']},
neural:{0:['Formula','One round of learning by hand: guess, measure the mistake, work out which way to turn w, and turn it.'],2:['Pseudocode','A smarter way to turn the knobs, used in nearly all training. It remembers the recent directions and takes smaller steps where things are shaky.']},
gpt:{0:['Python, with PyTorch','Attention as it is really written. The five lines are: make questions, badges and contents, calculate the points, block the future, collect, and put the heads back together.']},
stream:{0:['Python, with River','Learning one event at a time. It first predicts, then checks, then learns. If the mistakes suddenly change, it swaps in a fresh model.'],1:['Formula','How big a change must be before the alarm goes off. With more data it notices smaller changes.']},
forget:{1:['Formula','Learn something new, but pay a penalty for turning knobs that mattered for the old work.'],2:['Python','Keeps a fair sample of everything seen so far, with a fixed amount of space. Every item has the same chance to be in it.']},
belief:{0:['Formula','How two pieces of evidence are combined into one belief, with a worked example under it.']},
search:{0:['Formula','Why searching from both ends is so much cheaper: 13,122 places to look at instead of 43 million.'],1:['PDDL, a planning language','Describes one action for a planner: what must be true before you may move a card, and what is true afterwards. The computer finds the order of the steps by itself.']},
frames:{0:['Pseudocode','A diary for a long job. Every finished step is written down, so after a crash it continues and doesn\'t start over.']},
verify:{0:['Formula','What a detector\'s alarm is worth: of all the texts it flags, only 67% were really made by AI.']},
gptsys:{2:['Python and JSON','A request with a limit of 2,000 tokens, and the reply. The reply says it all: 2,000 used, 2,000 of them for thinking, nothing left for the answer.']},
gemini:{0:['Pseudocode','The hospital in four lines: score the experts, keep the best two, let them work, and mix the results.'],2:['Arithmetic','How many tokens an hour of sound and an hour of video take.']},
serving:{1:['Arithmetic','How much memory the notes take per token, for a big model and for a small one.']},
mcpwire:{0:['HTTP with JSON','One complete request to an MCP server. On top are the address, the key and the version, and below is what it should do: make a video.'],2:['HTTP','The server says no, twice. The first time: "I don\'t know who you are, go and sign in there." The second time: "I know you, but you may not write."'],3:['JSON','A conversation about a job that takes long. "Working on it", "is it ready?", "I need something from you", "here you go", "done".']},
higgs:{1:['Shell command','One command that connects Claude Code to Higgsfield. It only stores the address. You sign in afterwards.']},
diffusion:{0:['Pseudocode','The top part trains: add noise to a picture and learn to say what the noise was. The bottom part makes a picture: start with only noise, and take a bit away each time.'],2:['Formula','How strongly the picture is pushed towards your text. Too little and it ignores you, too much and the colours go crazy.']},
voice:{2:['Python','What happens when you interrupt a talking bot: stop the sound, stop the model, and write down how much you have heard.']}};
const codeBox=f=>{const X=EXPL[f],L=FILES[f].split('\n');if(!X)return `<pre>${VE(FILES[f])}</pre>`;return `<div class="cb"><p class="cl"><b>${X[0]}</b>${X[1]}</p>${X[2].map(p=>`<div class="cx"><pre>${VE(L.slice(p[0]-1,p[1]).join('\n'))}</pre><p>${VE(p[2])}</p></div>`).join('')}<details class="mr"><summary>Could it have been another language?</summary><p>${VE(X[3])}</p></details></div>`};

Object.assign(EXPL,{'code/spray.py':['Python','A small guard that finds password spraying in a login log.',[
[1,15,'The log. Each line says when, from which address, with which name, and if it worked. The addresses are ones reserved for examples.'],
[17,22,'For each address it keeps a list of the different names that failed. The same name twice counts once.'],
[24,24,'The limit: from how many different names on do we call it suspicious?'],
[26,30,'It prints every address that reaches the limit.']],
'Yes. In a company you would do this in the log system itself, with a question to the database. The idea stays the same: count different names per address.']});
Object.assign(EXPL,{'code/name_maker.py':['Python','A complete language model. It reads forty names and writes new ones.',[
[1,6,'The training data. That is everything it will ever know.'],
[9,18,'Training. It moves along each name and writes down which letter came after what it saw. The result, model, is the table.'],
[21,33,'Writing. It looks up what may follow, rolls the dice, adds the letter, and does it again until the dot comes.'],
[35,35,'How many letters it may see. This is the one number that you change.'],
[37,45,'It trains, writes eight names, and marks the ones that were already in the list.']],
'Yes. Python is what nearly everybody uses for models, because all the tools are made for it. The heavy calculating underneath is done in C++ on the graphics card.'],
'code/learn_letters.py':['Python','The same job, but learned by turning 100 knobs.',[
[1,10,'Twelve names, cut into pairs: this letter, and the one that follows.'],
[12,14,'The knobs. Ten letters times ten letters, all at zero.'],
[16,16,'The learning rate: how far the knobs are turned in each round.'],
[18,27,'Guess and compare. For every pair it calculates how likely it found the right letter, adds up the mistake, and notes which way each knob should go.'],
[28,30,'Turn all knobs a little.'],
[31,32,'Every five rounds it prints the mistake.']],
'For real models you wouldn\'t write this by hand. A library called PyTorch works out by itself which way each knob should go. It does the same thing.']});
