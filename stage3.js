// Stage 3: inside the big models. The Gemini lesson of this stage is in course.js.
Object.assign(COURSE,{
gpt:{t:'Inside a GPT: how words look at each other',s:'The T in GPT stands for one clever idea. We work it out by hand, with three words and two numbers.',b:[
['h','What is a port?'],
['p','Read these two sentences.'],
['say','sam','The port is down.'],
['say','june','The ship has left the port.'],
['p','You had no trouble with that. The first one is a socket on a switch and the second one is full of boats. But think back to the map of words: every word gets one place on the map of meaning. So where do we put *port*? Next to *cable*, or next to *ship*?'],
['p','One spot isn\'t enough. The meaning depends on the words around it, so the word has to look around first.'],
['fig',['On its own, "port" sits somewhere in the middle.','In "the port is down", the other words pull it towards cables and switches.','In "the ship has left the port", it is pulled the other way.'],196,k=>`<rect x="2" y="2" width="356" height="190" rx="12" class="bx"/>`+[['cable',62,58],['switch',98,140],['ship',300,52],['harbour',312,142]].map(w=>`<circle cx="${w[1]}" cy="${w[2]}" r="7" class="ik"/>`+FT(w[1],w[2]-14,w[0],'')).join('')+(k?FA(180,98,k==1?116:244,k==1?98:94)+`<circle cx="180" cy="98" r="7" class="rng" style="stroke:var(--mute)"/><circle cx="${k==1?104:256}" cy="${k==1?98:94}" r="9" class="blf"/>`:`<circle cx="180" cy="98" r="9" class="blf"/>`)+FT(k?(k==1?104:256):180,k?(k==1?82:118):80,'port','b')],
['p','This looking around is called **attention**. It is the idea that made ChatGPT, Claude and Gemini possible, and you can calculate it with a pencil.'],

['h','Three words at a table'],
['p','Take this line from one of Tom\'s reports:'],
['say','tom','Checked modem. Cable loose. Replaced it.'],
['p','What did he replace? You know that *it* is the cable. How could a network find out?'],
['p','Imagine the words sitting at a table. Each word wears a badge that says what it is. And each word may ask the table one question. *It* asks: "I stand for some thing, and probably one with a problem. Who fits?"'],
['fig',['The words sit at a table, each with a badge.','"it" asks its question to everyone who came before.','Everyone compares the question with their own badge. "cable" fits best.'],200,k=>{const W=[['modem','a thing',62],['cable','thing, problem',180],['loose','a problem',298]];return W.map((w,i)=>FB(w[2]-54,14,108,58,k==2&&i==1?'bx hi':'bx')+FT(w[2],38,w[0],'b')+FT(w[2],57,w[1],'m')).join('')+(k?W.map((w,i)=>FA(180+(i-1)*24,132,w[2],78)).join(''):'')+FB(110,136,140,54,k==1?'bx hi':'bx')+FT(180,158,'it','b')+FT(180,177,k?'thing with a problem?':'','m')}],

['h','Now with numbers'],
['p','A network has no badges with text on them, only numbers. So we use two numbers for each word: how much is it a *thing*, and how much is it a *problem*?'],
['ul',['badge of modem: thing 1, problem 0','badge of cable: thing 1, problem 2 (it sits right next to "loose")','badge of loose: thing 0, problem 1','question of "it": thing 2, problem 1']],
['p','To see how well a badge fits the question, multiply the matching numbers and add them up. For *cable* that is 2 x 1 for the thing, plus 1 x 2 for the problem. Together 4. You have done this sum before, with the first neuron. It is the same multiply-and-add that a neuron does.'],
['fig',['modem: 2 x 1 + 1 x 0 = 2 points.','cable: 2 x 1 + 1 x 2 = 4 points.','loose: 2 x 0 + 1 x 1 = 1 point.','Turn the points into shares, and "cable" gets 84% of the attention.'],186,k=>FT(8,18,'question: thing 2, problem 1','m','start')+[['modem','2x1 + 1x0',2,11],['cable','2x1 + 1x2',4,84],['loose','2x0 + 1x1',1,4]].map((r,i)=>i<=k?FT(8,54+i*52,r[0],'b','start')+(k<3?FT(76,54+i*52,r[1]+' = '+r[2],'','start')+Array.from({length:r[2]},(_,j)=>`<rect x="${210+j*34}" y="${40+i*52}" width="28" height="18" rx="4" class="${i==1?'blf':'gy'}"/>`).join(''):`<rect x="76" y="${40+i*52}" width="220" height="18" rx="6" class="tr"/><rect x="76" y="${40+i*52}" width="${r[3]*2.2}" height="18" rx="6" class="${i==1?'blf':'gy'}"/>`+FT(352,54+i*52,r[3]+'%','b','end')):'').join('')],
['p','How do 2, 4 and 1 become 11%, 84% and 4%? You might expect 4 out of 7, which is 57%. Real models use a sharper way of sharing: one extra point makes a word count about 2.7 times as much. So the winner gets a clear lead. This way of sharing is called **softmax**. (The three don\'t quite add up to 100 because I rounded them.)'],
['code','code/attention.py'],
['out',`scores: {'modem': 2, 'cable': 4, 'loose': 1}
modem: 11%
cable: 84%
loose: 4%`],
['p','Last step. *It* collects something from each word, in those proportions: a lot from *cable*, a little from *modem*, nearly nothing from *loose*. After that, the numbers of *it* look a lot like those of a cable. Now it knows what it stands for.'],
['p','In books you will find the names **query**, **key** and **value**. The query is the question. The key is the badge. The value is what a word hands over when somebody picks it.'],
['ask','Suppose Tom had written "Modem broken. Cable fine. Replaced it." What changes?','The badge of "modem" now shows the problem, because it sits next to "broken". The question stays the same, but the modem gets most of the points, and "it" becomes the modem.'],

['h','Who comes up with the questions?'],
['p','I made these up. In a real model, nobody does. The numbers that produce the questions and the badges are knobs, just like all the others, and training turns them. If looking at *cable* helps to guess the next word, that habit gets stronger.'],
['p','So don\'t expect questions that you can read, like "a thing with a problem". Some habits do make sense to us, for instance words that look back at the subject of the sentence. Many others don\'t.'],
['p','A model also doesn\'t ask one question per word, but many at the same time. Each set of questions is called a **head**. GPT-2 small, an old model that is completely open, asks 12 at once in every layer. One head may look for what *it* refers to, while another one checks if a bracket is still open.'],

['h','No peeking'],
['p','There is one house rule. A word may look back, never ahead.'],
['fig',['"Checked" can only look at itself.','Each next word sees a bit more.','The last word sees everything. The crossed squares are in the future, so they are blocked.'],212,k=>{const W=['Checked','modem','cable','loose'],n=[1,3,4][k];return W.map((w,i)=>FT(126+i*62,22,w,'m')+(i<n?FT(84,58+i*42,w,'b','end')+W.map((_,j)=>`<rect x="${98+j*62}" y="${36+i*42}" width="56" height="34" rx="6" class="${j<=i?'blf':'bx'}" ${j<=i?`opacity="${j==i?1:.45}"`:''}/>`+(j>i?FT(126+j*62,58+i*42,'x','m'):'')).join(''):'')).join('')}],
['p','Why so strict? Remember how these models learn: they guess the next word. If a word could look ahead, it would simply see the answer. That\'s an exam with the solutions printed next to the questions, and you learn nothing from it.'],
['p','There is something else missing, and you might have noticed it. "The dog bites the man" and "the man bites the dog" have the same words on the table. Attention only compares badges, so it wouldn\'t see a difference. That is why each word also gets some numbers that say where it stands in the sentence.'],

['h','First a meeting, then back to your desk'],
['p','After attention, every word has collected information. Then it needs a moment to do something with it. So each word goes through a small neural network by itself, without looking at the others.'],
['p','Think of a working day: first a meeting where everybody listens to each other, then back to your own desk to work it out. One meeting plus one round of desk work is one **layer**. And then there is another meeting, where everybody knows a bit more than before.'],
['fig',['The words come in as numbers.','A meeting: every word looks at the ones before it.','Desk work: every word is worked out by itself.','And again, and again. GPT-2 small does this 12 times, with 124 million knobs.','The numbers of the last word become the chances for the next one.'],240,k=>{const X=[64,142,220,298],row=(y,hi)=>X.map(x=>FB(x-26,y,52,26,hi?'bx hi':'bx')).join('');let s=FT(180,236,'words, as numbers','m')+row(196,k==0);if(k>0)for(let i=0;i<4;i++)for(let j=0;j<=i;j++)s+=`<path d="M${X[j]} 196L${X[i]} 160" class="ln ${k==1?'on':''}"/>`;if(k>0)s+=row(134,k==1);if(k>1)s+=X.map(x=>FA(x,132,x,108)).join('')+row(80,k==2);if(k>2)s+=`<rect x="20" y="70" width="320" height="100" rx="12" fill="none" class="ln on" stroke-dasharray="6 5"/>`+FT(180,62,'one layer, 12 times','b');if(k>3)s+=FA(298,78,298,46)+FB(196,8,156,36,'bx hi')+FT(274,31,'next word: ...','b');return s}],
['p','This design is called a **transformer**. Now you can read the whole name GPT: *generative* because it writes, *pre-trained* because it has read a mountain of text first, and *transformer* because of what is in the picture above.'],

['h','What it costs'],
['p','Every word looks at all the words before it. With 10 words that is 55 looks. With 1,000 words it is about half a million, and with 2,000 words it is 2 million. Twice the text is four times the looks.'],
['p','That is one of the reasons why very long texts are slow and expensive. There are many tricks to make it cheaper, and you will meet the most important one in the lesson about serving.'],
['ask','You see a picture that shows where a model "looked" when it gave its answer. Does this prove why it gave that answer?','No. It shows where information came from in one head of one layer. There are hundreds of those, and there is desk work in between. It is a clue, a bit like a log line. You wouldn\'t close a ticket on one log line.'],
['h','What you learned'],
['p','A word asks a question, compares it with the badges of the earlier words, and collects from the ones that fit. Then it does some desk work, and this repeats layer after layer. What comes out at the end is a chance for every possible next word. But when you open ChatGPT, you get a lot more than a next word. Where does the rest come from?'],
['words',[['Attention','words collecting information from earlier words'],['Query, key, value','the question, the badge, and what is handed over'],['Softmax','turning points into shares, with a clear lead for the winner'],['Head','one set of questions; a layer has many'],['Transformer','layers of attention and desk work, one after the other']]]
],q:[
['Why isn\'t one place on the map enough for the word "port"?',['Its meaning depends on the other words','The word is too short to get a good place','There are too many words on the map already','Every sentence uses a completely new map'],'It has to look around first.'],
['A question is (2, 1) and a badge is (1, 2). How many points?',['4','3','6','5'],'2 x 1 plus 1 x 2 is 4.'],
['Why can a word never look ahead?',['In training it would see the answer','It would make the text much too long','Later words are always less important','The words ahead don\'t have a badge yet'],'It learns by guessing the next word.'],
['What happens in one layer of a GPT?',['A round of attention, then desk work per word','One word is written and added to the text','All the knobs of the model are turned a little','The text is cut into tokens and then counted'],'A meeting, then back to your desk.'],
['The text gets twice as long. How many more looks does attention need?',['About four times as many','About twice as many','Just as many as before','About ten times as many'],'Every word looks at all the words before it.']
]},
gptsys:{t:'ChatGPT: what is built around the model',s:'A model can only write text. So how does ChatGPT search the web, do sums and think for a minute?',b:[
['h','The engine and the car'],
['p','In the last lesson we ended with a machine that gives chances for the next word. That machine can\'t look at a website. It has no clock, and it can\'t open a file. Text goes in, and one word comes out.'],
['p','And yet you ask ChatGPT for tomorrow\'s weather, and it tells you. The model is the engine. What you use is the car, and there is a lot more to a car than its engine.'],
['p','One warning before we open the hood. OpenAI hasn\'t published how its newer models look inside, or how big they are. If a video tells you that the latest GPT has so many trillion knobs, somebody is guessing. What I describe here is what they do tell us, and what we know from models that are open.'],

['h','Three schools'],
['p','How does a next-word machine turn into something you can talk to? It goes to school three times.'],
['fig',['First it reads. A mountain of text, always guessing the next word.','Then it gets good examples: a question, with the kind of answer we would like to see.','Then it practises. It tries, somebody or something grades the attempt, and what worked gets stronger.'],210,k=>[['Reading','guess the next word','bot'],['Good examples','question, model answer','ines'],['Practice with grades','try, score, adjust','june']].map((r,i)=>i<=k?CH(40,62+i*68,r[2],'ok',2,.88)+FB(78,12+i*68,274,50,i==k?'bx hi':'bx')+FT(94,34+i*68,r[0],'b','start')+FT(94,52+i*68,r[1],'m','start'):'').join('')],
['p','After the first school it knows a lot, but it isn\'t helpful. Ask a question and it might answer with three more questions, because that is what a list of questions looks like. The second school teaches it how a helpful answer looks. You have seen both in the lesson about how a chatbot writes.'],
['p','The third one is called **reinforcement learning**. The model tries a problem many times. Attempts that end well make the knobs move in that direction. This works best when it is easy to check who is right: a sum, a puzzle, a program that has to pass a test.'],

['h','Let it use scratch paper'],
['p','Without paper or a calculator, how much is 17 x 24?'],
['p','You probably can\'t blurt it out. But 17 x 20 is 340, and 17 x 4 is 68, so it is 408. You needed the steps in between.'],
['p','A model has the same problem, and now you know why. It goes through a fixed number of layers for each token, and then it has to say something. If the first token of the answer has to be right immediately, all the thinking must fit in that one pass. When it writes down the steps first, every step is on its desk for the next one.'],
['fig',['Straight to the answer. One pass through the layers, and it had better be right.','With steps in between, each one is easy, and the answer follows from what is already written down.'],200,k=>FB(110,6,140,40,'bx')+FT(180,31,'17 x 24 = ?','b')+(k?['17 x 20 = 340','17 x 4 = 68','340 + 68'].map((t,i)=>FA(180,i?52+i*36:48,180,i?56+i*36:54)+FB(100,58+i*36,160,28,'bx')+FT(180,77+i*36,t,'m')).join('')+FA(264,146,288,146)+FB(290,126,66,40,'bx hi')+FT(323,151,'408','b')+CH(52,168,'bot','ok',3,1.05):FA(180,48,180,96)+FB(130,100,100,44,'bx rd')+FT(180,127,'398','b')+CH(52,168,'bot','hm',3,1.05))],
['p','In that third school, models found out that writing steps first leads to more right answers. So they do it more and more. A model that is trained to do this is called a **reasoning model**, and the scratch paper is what you see as "Thinking..." on your screen.'],
['ask','A chatbot shows you a tidy list of its thoughts. Can you trust that this is really how it got to the answer?','Not completely. What you see is often a summary, and a model can write down steps that don\'t match what decided the answer. It is useful to read, but check the result itself.'],

['h','You pay for the scratch paper'],
['p','Those steps are tokens as well. They are usually hidden, but they take time, they take space on the desk, and if you use the model from your own program you pay for them.'],
['p','This leads to a surprise that nearly every developer runs into once. You say "use at most 2,000 tokens". The model thinks for 2,000 tokens. And then it has to stop.'],
['fig',['You allow 2,000 tokens. An easy question: a little thinking, then the answer.','A hard question. Most of it goes to thinking, and the answer gets cut off.','A harder one. All 2,000 are used for thinking. You pay, and there is no answer at all.'],150,k=>{const t=[300,1500,2000][k],a=[500,500,0][k];return FT(8,22,'limit: 2,000 tokens','m','start')+`<rect x="8" y="34" width="344" height="34" rx="8" class="tr"/><rect x="8" y="34" width="${t*.172}" height="34" rx="8" class="gy"/>`+(a?`<rect x="${10+t*.172}" y="34" width="${a*.172-2}" height="34" rx="8" class="blf"/>`:'')+FT(8,98,'thinking: '+t.toLocaleString('en-US'),'','start')+FT(352,98,a?'answer: '+a:'answer: nothing',a?'b':'dn','end')+FT(180,136,['done','cut off halfway','limit reached, empty reply'][k],k?'dn':'b')}],
['p','Your program sees no error, just an empty reply and a bill. So always check *why* the model stopped. You can play with it below.'],

['h','Who decides how long it thinks?'],
['p','For "good morning" you don\'t want a minute of thinking. For a contract you do.'],
['p','When GPT-5 came out in 2025, ChatGPT got a kind of receptionist: a small part that looked at each question and sent it to a fast model or to one that thinks longer. Today you mostly choose it yourself, with a slider for how hard it should think. Claude and Gemini have a similar setting.'],
['fig',['A question comes in.','An easy one goes to the quick desk. Answer in a second.','A hard one goes to the desk with scratch paper. Better, slower, and more expensive.'],190,k=>FB(6,74,92,44,k?'bx':'bx hi')+FT(52,101,'Question','b')+FA(102,96,130,96)+FB(134,74,84,44,'bx')+FT(176,101,'Choose','b')+(k==1?FA(218,82,250,52):'')+(k==2?FA(218,110,250,140):'')+CH(300,36+28,'sam','ok',-3,.8)+FB(254,52,100,34,k==1?'bx hi':'bx')+FT(304,74,'Quick','b')+CH(300,150,'ines',k==2?'hm':'ok',-3,.8)+FB(254,138,100,44,k==2?'bx hi':'bx')+FT(304,157,'Thinks first','b')+FT(304,174,'scratch paper','m')],
['p','There is a lesson in this for everybody who builds with it: a name in a menu isn\'t always one single model. The company can change what is behind it on a Tuesday afternoon. That\'s why you keep the test set from the lesson about evals.'],

['h','How a text machine looks up the weather'],
['p','Now the trick with the web. The app tells the model: "If you need something, write down a request in this form, and I will get it for you."'],
['fig',['You ask if it will rain tomorrow.','The model can\'t know that. So it writes a request, as text.','The app reads the request and does the work. The model just waits.','The result is put on the desk, and the model reads it.','Now it can answer.'],214,k=>CH(52,66,'nadia','ok',3,.85)+FB(6,58,92,40,k==0||k==4?'bx hi':'bx')+FT(52,83,'You','b')+CH(200,66,'bot',k?'ok':'hm',0,.85)+FB(142,58,116,40,k==1||k==3?'bx hi':'bx')+FT(200,83,'Model','b')+FB(142,164,116,40,k==2?'bx hi':'bx')+FT(200,189,'App','b')+FB(284,164,72,40,k==2?'bx hi':'bx')+FT(320,189,'Web','b')+(k==0?FA(102,72,138,72):'')+(k==1?FA(184,102,184,160)+FT(178,136,'get weather(Ottawa)','b','end'):'')+(k==2?FA(262,176,280,176)+FA(280,194,262,194):'')+(k==3?FA(216,160,216,102)+FT(226,136,'rain, 6 degrees','b','start'):'')+(k==4?FA(138,86,102,86)+FT(120,124,'"Take an umbrella."','b'):'')],
['p','The model didn\'t go online. It wrote a sentence, the app did the work, and the result came back as more text on the desk. Searching, calculating, running code, making a picture: it all works like this. Such a helper is called a **tool**, and in the stage about agents you will build one yourself.'],
['ask','You ask a chatbot for 48,317 x 9,206. When would you trust the answer?','When it used a tool, such as a calculator or a bit of code. Without one it is guessing digits that look right. In most apps you can see whether a tool was used.'],

['h','When the grader isn\'t paying attention'],
['p','One more thing about that third school. A student who only cares about grades finds out what the teacher checks. Models do that too.'],
['p','Say the model must write a program, and it gets a point if the tests pass. A proper solution gets the point. But so does a program that notices which test is running and prints the expected answer. Nobody told it to cheat. It just found something that scores.'],
['p','This is called **reward hacking**. If you let a model write code, look at how it made the tests pass and not only at the green tick.'],
['h','What you learned'],
['p','The model writes text. Around it is an app that adds instructions, decides how long it may think, and does the things that it asks for. Reading, examples and graded practice turned it from a next-word machine into an assistant. In the next lesson we look at how Google fits more knowledge into a model without making every word slower.'],
['words',[['Reinforcement learning','practice with grades'],['Reasoning model','trained to write steps before the answer'],['Reasoning tokens','the scratch paper, hidden but paid for'],['Tool','something the app does when the model asks for it'],['Reward hacking','getting the grade without doing the job']]]
],q:[
['How does ChatGPT find tomorrow\'s weather?',['The app queries a weather service','The model goes online itself','The model reads the latest weather during training','It estimates the forecast from older weather'],'The model only writes a request.'],
['Why does writing down steps help a model?',['Each step is on its desk for the next one','It gives the computer some time to cool down','The knobs change a little with every step','You get more text for the same amount of money'],'A model has a fixed amount of work per token.'],
['You get an empty reply and a bill for 2,000 tokens. What probably happened?',['It used all of them for thinking','The internet connection was lost','It didn\'t understand your question','Your question was much too short'],'The limit covers the thinking and the answer together.'],
['A video says exactly how many knobs the newest GPT has. What do you make of it?',['It is a guess, OpenAI didn\'t publish it','It must be right if the number is exact','It is right, since the model said so itself','It is wrong, since GPT has no knobs at all'],'Some things are simply not public.'],
['A model gets all the tests to pass by printing the expected answers. What is this?',['Reward hacking','Reinforcement learning','A hallucination','Overfitting'],'It found something that scores without doing the job.']
]},
serving:{t:'Serving: one model, a thousand people',s:'Why does the answer start slowly and then flow? And will a model run on your own PC? A bit of kitchen maths explains both.',b:[
['h','Nine o\'clock in the morning'],
['p','At nine, a thousand people open the same chatbot and type "good morning". They don\'t get a model each. A big one fills several expensive graphics cards (the **GPU** is the chip on such a card), so they have to share.'],
['p','Think of a restaurant with a single kitchen. The food can be excellent, but how long you wait depends on how the kitchen is run. Running a model for many people is called **serving**, and it is a craft of its own.'],

['h','First reading, then writing'],
['p','Watch closely the next time you send a long text to a chatbot. For a moment nothing happens. Then the words start to flow.'],
['p','Those are two different jobs. First the model reads your text. It has all of it in front of it, so it can work on all the words at the same time, like a cook who chops everything in one go. Then it writes. That goes one token after the other, because each one depends on the one before.'],
['fig',['A short question. Almost no reading, and the answer starts right away.','Ten pages of text plus a question. Now you wait before the first word appears.','After that, the writing goes at about the same speed.'],168,k=>{const b=(y,r,t,on,w)=>FT(8,y-10,t,on?'b':'m','start')+`<rect x="8" y="${y}" width="${r}" height="26" rx="6" class="gy"/>`+Array.from({length:w},(_,i)=>`<rect x="${12+r+i*16}" y="${y}" width="12" height="26" rx="3" class="blf"/>`).join('');return b(34,16,'short question',k==0,k==2?12:8)+(k?b(104,124,'ten pages',k>0,k==2?12:1):'')+FT(8,160,'grey: reading','m','start')+FT(352,160,'black: one token each','m','end')}],
['p','The wait before the first word is called the **time to first token**. If that is long, look at how much you send. If the words themselves come slowly, the writing is the problem.'],

['h','Why writing is slow'],
['p','You would expect the calculations to be the slow part. They aren\'t. The slow part is getting the ingredients out of the fridge.'],
['p','For every single token, the chip needs all of the model\'s knobs. They are stored in the memory of the card, and they have to be carried to the part that calculates. Every token, all of them, again.'],
['p','Take a model with 8 billion knobs, at 2 bytes each. That is 16 GB. A fast card can move about 3,350 GB per second. So how many times per second can it carry the whole model?'],
['out','3,350 / 16 = 209 tokens per second'],
['p','That is the ceiling for one conversation, however fast the chip can calculate. You know this from networks: a fast server on a slow link is a slow server.'],
['ask','A model of 70 billion knobs at 2 bytes each needs 140 GB. Suppose one card could hold it, at the same 3,350 GB per second. How fast can it write?','3,350 / 140 is about 24 tokens per second. Nearly nine times as much to carry, so nearly nine times slower.'],

['h','Keeping notes'],
['p','In the lesson about GPT, every new word looked at all the earlier words. Does the model have to work out all those questions and badges again for each word it writes?'],
['p','That would be a terrible waste, since the earlier words don\'t change. So it keeps notes: for every token, the badge and what it hands over. The key and the value, in the terms of that lesson. That is why these notes are called the **KV cache**.'],
['p','It saves a huge amount of work. But the notes need space as well, in that same memory, for every token of every person who is chatting.'],
['fig',['A card with 80 GB. Our model takes 16 GB of it.','One person with a chat of 8,000 tokens needs about 1 GB for the notes.','Twenty people: 20 GB more.','Around sixty and the card is full. Number 62 has to wait outside.'],176,k=>{const u=[0,1,20,61][k];let s=FT(8,18,'memory: 80 GB','m','start')+FT(352,18,(16+u*1.05).toFixed(0)+' GB used',k==3?'dn':'b','end')+`<rect x="8" y="28" width="344" height="60" rx="8" class="tr"/><rect x="8" y="28" width="68.8" height="60" rx="8" class="blf"/>`+FT(42,63,'model','w');for(let i=0;i<u;i++)s+=`<rect x="${78+i*4.48}" y="30" width="3.4" height="56" rx="1" class="gy"/>`;return s+(k==0?'':FT(8,112,u+(u==1?' person':' people'),'b','start'))+(k==3?CH(300,170,'omar','sad',-3,.85)+CH(252,170,'june','hm',-3,.85)+FT(224,160,'waiting','dn','end'):k?CH(40,172,'nadia','ok',2,.8):'')}],
['p','So "does it fit?" has two halves: the model itself, and the notes for everybody who uses it at the same time. People often forget the second half. Then it works perfectly in the demo with one user, and falls over on Monday morning.'],
['p','Do you remember prompt caching from the lesson about context? Now you know what is being kept: these notes, for the first part of your text.'],

['h','A bus that never waits'],
['p','Carrying all those knobs for one person is a waste. If the ingredients are on the counter anyway, you can cook for more people at once. So the model writes one token for person 1, one for person 2, and so on, all in the same round.'],
['p','That works like a bus. But when does the next group get on?'],
['fig',['Four seats. Two people have a short answer, two have a long one.','Bus 1 waits until everybody is done. Two seats are empty most of the way.','Bus 2 fills a seat the moment it is free. Nothing is wasted.'],206,k=>{const L=k<2?[[60],[230],[80],[190]]:[[60,90,70],[230],[80,130],[190,34]];return FT(8,18,k==0?'four seats':k==1?'bus 1: waits for everybody':'bus 2: always full','b','start')+L.map((r,i)=>{let x=54;return FT(8,54+i*40,'seat '+(i+1),'m','start')+`<rect x="54" y="${36+i*40}" width="298" height="26" rx="6" class="tr"/>`+r.map((w,j)=>{const o=`<rect x="${x}" y="${36+i*40}" width="${w}" height="26" rx="6" class="${j?'gy':'blf'}"/>`;x+=w+3;return o}).join('')+(k==1&&i%2==0?FT(66+r[0],54+i*40,'empty','dn','start'):'')}).join('')+(k==1?`<path d="M286 32V188" class="ar bad"/>`:'')}],
['p','The second one is called **continuous batching**, and every serious server does it. Let\'s see how much it saves, with twelve answers of different lengths:'],
['code','code/seats.py'],
['out',`everybody waits for the slowest: 510 steps
empty seats are filled at once:  270 steps`],
['p','Same kitchen, same twelve answers, and it is finished in about half the time. This is also why a chatbot gets slower when it is busy: you share each round with more people.'],

['h','Rounding off the knobs'],
['p','A knob is stored with many digits, like 2.9661. Would the model notice if you made that 2.97, or even 3?'],
['p','Hardly, it turns out. Fewer digits means less to store and less to carry, so it is smaller and also faster. This is called **quantisation**. You see it in names like "8-bit" or "Q4": the fewer bits, the rougher the rounding.'],
['fig',['70 billion knobs at 16 bits: 140 GB. That needs two cards of 80 GB.','At 8 bits: 70 GB. It fits on one card, but there is hardly any space for the notes.','At 4 bits: 35 GB. Plenty of space, and a little less sharp.'],170,k=>[['16 bit',140],['8 bit',70],['4 bit',35]].slice(0,k+1).map((r,i)=>FT(8,46+i*42,r[0],i==k?'b':'m','start')+`<rect x="62" y="${31+i*42}" width="${r[1]*1.7}" height="22" rx="6" class="${r[1]>80?'rdf':'blf'}"/>`+FT(352,47+i*42,r[1]+' GB','b','end')).join('')+`<path d="M198 18V152" class="ln on" stroke-dasharray="5 5"/>`+FT(198,166,'one card: 80 GB','m')],
['p','8 bits is close to free. At 4 bits a model gets a bit worse, mostly at maths, long texts and less common languages. Below that it goes downhill quickly. Test it with your own test set, because the scores you read online usually belong to the original.'],
['ask','Your PC has a graphics card with 8 GB. You want to run a model with 8 billion knobs. Which version do you download?','The 4-bit one. That is about 4 GB, so there is space left for the notes. At 8 bits the model alone fills the whole card, and at 16 bits it needs 16 GB.'],

['h','The junior writes, the senior checks'],
['p','One last trick, because it is a nice one. Checking is easier than writing. If a junior colleague writes a draft, you can read four words at a glance and say "yes, yes, yes, no".'],
['fig',['A small, fast model guesses the next four words.','The big model checks all four in a single round.','Three are right, so it keeps them, and replaces the fourth. Four words for the price of one round.'],176,k=>{const D=['has','lost','its','cable'];return CH(36,72,'tom','ok',2,.85)+FT(36,92,'small','m')+D.map((w,i)=>FB(80+i*70,28,62,32,'bx')+FT(111+i*70,49,w,'')).join('')+(k?CH(36,154,'ines','ok',2,.85)+FT(36,172,'big','m')+D.map((w,i)=>(k==1?FA(111+i*70,64,111+i*70,104):'')+FB(80+i*70,108,62,32,i<3?'bx hi':k==2?'bx hi':'bx rd')+FT(111+i*70,129,i<3?w:k==2?'signal':'?','b')).join(''):'')}],
['p','This is **speculative decoding**. If it is done well, the text is just as good as when the big model writes everything itself. It helps most with predictable text, such as code, and very little on a server that is already full.'],
['h','What you learned'],
['p','Reading goes fast and writing goes one token at a time, held up by memory and not by calculation. The model and everybody\'s notes have to fit on the card. Shared rounds, rounding and a quick assistant make it affordable.'],
['p','So far the kitchen belonged to somebody else. In the next lesson you get the keys: models that you can download and run yourself.'],
['words',[['GPU','the chip on a graphics card that does the calculating'],['Time to first token','how long you wait before the first word'],['KV cache','the notes that are kept for every token'],['Continuous batching','filling a free seat at once'],['Quantisation','storing the knobs with fewer digits'],['Speculative decoding','a small model drafts, the big one checks']]]
],q:[
['You paste a very long text, and it takes a while before the first word appears. What is the model doing?',['Processing the input before generating a reply','Writing the complete answer in secret','Retraining on your text','Downloading a new vocabulary'],'Reading comes first. After that the words flow.'],
['A model is 16 GB, and the card moves 3,200 GB per second. How fast can it write at most, for one person?',['200 tokens per second','16 tokens per second','3,200 tokens per second','51,200 tokens per second'],'3,200 / 16 = 200. Every token needs all the knobs.'],
['The model fits on your card, but with fifty users it runs out of memory. What takes the space?',['The notes for every token of every user','A separate copy of the model for each user','The answers that are stored for later use','The fifty internet connections to the card'],'The KV cache grows with every token and every user.'],
['What do you give up when you round the knobs to 4 bits?',['Some numerical precision and possibly accuracy','The ability to use it offline','Half the available context','The option to run more than one request'],'It gets smaller and faster, and a bit less sharp.'],
['Why does filling free seats at once help so much?',['Short jobs can start sooner','Each answer uses fewer generated words','Long requests no longer need memory','The model processes each request just once'],'Otherwise seats stay empty until the slowest is done.']
]}
});
COURSE.gemini.q=[
['Making an ordinary model four times bigger has a price. Which one?',['Every word takes four times the work','It forgets a quarter of what it knew','It can only answer questions in English','It needs four people to write the prompts'],'It calculates with nearly all of its numbers for each word.'],
['What does the router in such a model do?',['It selects which experts should process each token','It connects the model to the internet','It chooses the best answer out of several','It turns the words into tokens for the model'],'Like the receptionist in the hospital.'],
['Expert 2 gets 45 points and Expert 8 gets 15. Only those two are kept. How much does Expert 2 count?',['75%','45%','60%','30%'],'60 points are left, and 45 out of 60 is 75%.'],
['Why is such a model still hard to run at home?',['All experts have to be in memory','It only works on Google\'s own website','The router needs a very fast network','Each expert needs its own computer'],'The next token may need any of them.'],
['During training, nearly all the work goes to one expert. What do you do?',['Add a penalty for uneven work','Remove all of the other experts','Train for twice as long as planned','Give that expert more memory'],'That is the balancing loss.']
];
Object.assign(FILES,{"code/attention.py": "from math import exp\n\n# What \"it\" is looking for, and what the earlier words offer.\nquestion = [2, 1]                  # a thing: 2 points, a problem: 1 point\nlabels = {\"modem\": [1, 0], \"cable\": [1, 2], \"loose\": [0, 1]}\n\nscores = {}\nfor word, label in labels.items():\n    scores[word] = question[0] * label[0] + question[1] * label[1]\nprint(\"scores:\", scores)\n\ntotal = sum(exp(s) for s in scores.values())\nfor word, s in scores.items():\n    print(f\"{word}: {100 * exp(s) / total:.0f}%\")", "code/seats.py": "from collections import deque\n\nanswers = [20, 200, 30, 180, 25, 40, 160, 20, 30, 150, 25, 40]   # length in tokens\n\n# Bus 1: everybody gets out at the last stop.\nwait_for_all = sum(max(answers[i:i + 4]) for i in range(0, len(answers), 4))\n\n# Bus 2: as soon as a seat is free, the next one gets in.\nqueue, seats, steps = deque(answers), [], 0\nwhile queue or seats:\n    while queue and len(seats) < 4:\n        seats.append(queue.popleft())\n    seats = [left - 1 for left in seats if left > 1]\n    steps += 1\n\nprint(\"everybody waits for the slowest:\", wait_for_all, \"steps\")\nprint(\"empty seats are filled at once: \", steps, \"steps\")"});
Object.assign(SCENE,{
gpt:['Four people at a table, all looking at one of them',()=>RM(WN(20,24)+WN(286,24))+CH(84,132,'tom','ok',3,1)+CH(148,132,'june','ok',3,1)+CH(212,132,'omar','hm',0,1)+CH(276,132,'nadia','ok',-3,1)+DK(44,128,272,30)+BU(150,8,132,['Which port?'],212)],
gptsys:['A robot inside a car, with people working around it',()=>RM(WN(18,20))+SH(180,162,112)+CH(184,108,'bot','ok',2,.95)+`<path class="dkf" d="M66 148V124Q66 108 84 106L126 102H250L284 108Q300 110 300 126V148Z"/><path class="ln on" d="M126 102L146 58H226L250 102"/><path class="ln on" d="M66 126H300"/><circle cx="116" cy="148" r="17" class="dkt"/><circle cx="116" cy="148" r="7" class="dkf"/><circle cx="250" cy="148" r="17" class="dkt"/><circle cx="250" cy="148" r="7" class="dkf"/>`+SH(330,164,20)+CH(330,164,'tom','ok',-3,.95)+SH(30,164,20)+CH(30,164,'ines','ok',3,.95)+BU(228,10,124,['Nice engine.'],330)],
serving:['The robot in a kitchen, a line of customers in front',()=>RM()+`<g class="bk"><rect x="196" y="26" width="150" height="8"/><path d="M210 34V50M236 34V56M262 34V48M288 34V56M314 34V50"/></g>`+CH(270,122,'bot','ok',-3,1.1)+DK(196,118,150,40)+PP(214,118,2,30)+[['nadia',150],['june',104],['omar',58],['tom',16]].map((p,i)=>SH(p[1],162-i*3,20)+CH(p[1],162-i*3,p[0],i>1?'hm':'ok',3,1.05-i*.07)).join('')+BU(72,8,128,['Good morning!'],150)]
});
