// Part 1: the basics. Same helpdesk in every lesson. Block types are explained in course.js.
Object.assign(COURSE,{
whatai:{nolab:1,t:'What AI actually is',s:'We sort the mail of a small helpdesk, first with rules and then with examples. The difference between those two is what this whole field is about.',b:[
['h','200 emails a day'],
['p','You work at the helpdesk of a small internet provider. Every morning there are 200 new emails, and somebody has to put each one in the right pile: faults go to the technicians, billing questions go to finance.'],
['p','It is boring work, so you decide to write a program for it. How would you start?'],
['h','First try: write the rules yourself'],
['p','Most of us would begin like this. If the email contains the word *bill*, it goes to Billing. If it contains *down*, it goes to Faults. Two rules, done before coffee.'],
['p','Then this email comes in:'],
['fig',['A customer writes one sentence.','Your first rule sees "bill" and wants to send it to Billing.','Your second rule sees "down" and wants to send it to Faults. Now what?'],176,k=>FB(20,8,320,46,'bx hi')+FT(180,28,'"The bill came, but my internet','')+FT(180,45,'has been down for a week."','')+(k>0?FA(130,58,90,112)+FB(20,116,140,46,k==1?'bx hi':'bx')+FT(90,136,'Billing','b')+FT(90,153,'saw "bill"','m'):'')+(k>1?FA(230,58,270,112)+FB(200,116,140,46,'bx rd')+FT(270,136,'Faults','b')+FT(270,153,'saw "down"','m'):'')],
['p','So you add a third rule: if both words are there, Faults wins. The next day somebody writes "please bring my bill down", and that goes to the technicians. You add a fourth rule. By Friday you have forty of them, and nobody dares to touch the file anymore.'],
['p','If you have ever inherited an access list with 600 lines, you know the feeling.'],
['p','The rules aren\'t stupid. The trouble is that people have endless ways to say the same thing, and you would have to think of all of them in advance.'],
['h','Second try: show it examples'],
['p','Think about how a new colleague learns this job. You don\'t give her forty rules. You sit next to her, go through some old emails and say "this one is a fault, this one is billing, this one is a fault". After a while she gets it.'],
['p','Let\'s do that with the program. We have old emails that people already sorted. We let the program go through them and count: how often did each word show up in the Faults pile, and how often in the Billing pile?'],
['fig',['The word "down" was in 45 fault emails and only 5 billing emails.','The word "bill" is the opposite: 4 fault emails and 60 billing emails.','A new email arrives with "down" in it. The counts say it is probably a fault, and we never wrote a rule for that.'],150,k=>[['down',45,5],['bill',4,60]].slice(0,k?2:1).map((r,i)=>FT(8,30+i*66,r[0],'b','start')+FT(70,20+i*66,'Faults','m','start')+`<rect x="126" y="${9+i*66}" width="${r[1]*3}" height="14" rx="7" class="blf"/>`+FT(134+r[1]*3,21+i*66,r[1],'b','start')+FT(70,44+i*66,'Billing','m','start')+`<rect x="126" y="${33+i*66}" width="${r[2]*3}" height="14" rx="7" class="ik" opacity=".5"/>`+FT(134+r[2]*3,45+i*66,r[2],'b','start')).join('')+(k==2?FT(180,144,'"down again" = Faults, 45 against 5','b'):'')],
['p','To sort a new email, the program adds up the counts of its words for each pile. The pile with the most points wins.'],
['p','Take a moment to see what happened here. You wrote a program that counts and adds. You did *not* write anywhere that "down" means a fault. It got that from the examples. Give it other examples, and the very same program sorts recipes or football news.'],
['p','That is **machine learning**: the program gets its behaviour from examples and not from rules that you typed in.'],
['h','Three words you will hear all the time'],
['p','The old emails we learned from are the **training data**. Going through them and counting is called **training**. What we have left at the end, in our case a list of words with numbers behind them, is the **model**.'],
['p','That last word sounds grand, but it really is that ordinary. A model is a pile of numbers that came out of training. Ours has a few dozen. The one behind ChatGPT has a great many more. Neither of them has a rule inside that a person wrote.'],
['h','Try it'],
['p','This is the whole thing in Python. It learns from six emails and then sorts two it has never seen.'],
['code','code/sort_mail.py'],
['out',`down: 2 0
bill: 0 3
{'Fault': 10, 'Billing': 3}
{'Fault': 1, 'Billing': 5}`],
['p','The first line says that *down* was seen twice in the fault emails and never in the billing ones. The third line is the new email "the modem is down". It gets 10 points for Fault and 3 for Billing, so it is a fault. The 3 comes from *the* and *is*. Small words like that are in every kind of email, so they add some noise.'],
['h','So where does AI fit in?'],
['p','People use these terms as if they mean the same thing. They don\'t. Each one is a part of the one before it, like boxes inside boxes.'],
['fig',['Artificial intelligence is the big box: any program that does something we would call smart. A chess program full of hand-written rules counts too.','Machine learning is the part that learns from examples. Our mail sorter lives here.','Deep learning is machine learning with neural networks. You will build a tiny one soon.','Language models, such as Claude, ChatGPT and Gemini, are deep learning trained on text.'],206,k=>[['Artificial intelligence',4,4,352,198],['Machine learning',30,38,300,156],['Deep learning',58,74,244,112],['Language models',88,112,184,64]].slice(0,k+1).map((r,i)=>FB(r[1],r[2],r[3],r[4],i==k?'bx hi':'bx')+FT(180,r[2]+(i==3?38:23),r[0],i==k?'b':'m')).join('')],
['h','It copies your examples, mistakes included'],
['p','Suppose all the emails about moving house in your training data came from Montreal, and all of them were in French. What does the program learn? That French words mean "moving house". The next customer who reports a broken modem in French gets a moving form.'],
['p','The program did nothing wrong. It found a pattern that really was in the examples. This is the most important thing to remember from this lesson: a model is only as good as what you showed it.'],
['ask','Last year your team put every angry email in the Faults pile, whatever it was about. You train on that mail. What will happen to an angry email about a bill?','It goes to Faults. The model learned that angry words belong there, because that is what your team taught it.'],
['h','What you learned'],
['p','You can tell a computer what to do with rules, or you can show it examples and let it work out the numbers. The second way is machine learning, and everything else in this course is built on it. Our sorter learns by counting. That is fine for sorting mail, but it can\'t learn from its own mistakes. In the next lesson we fix that.'],
['words',[['Machine learning','getting behaviour from examples, not typed rules'],['Training data','the examples'],['Training','going through the examples to get the numbers'],['Model','the numbers you have at the end']]]
],q:[
['Which of these is machine learning?',['A filter that worked out from old mail which words mean spam','A filter with 600 rules that an expert wrote over ten years','A filter that sends all of the mail to a person to check it','A filter that blocks a fixed list of senders that you typed'],'It got its behaviour from examples.'],
['After training our mail sorter, what is "the model"?',['The words with their counts','The six example emails','The Python file with the code','The person who sorted the mail'],'The numbers that came out of training are the model.'],
['Your sorter does badly on French emails. What do you check first?',['Whether the examples had enough French ones','Whether the computer has a French keyboard','Whether the program has too few typed rules','Whether customers can write in English now'],'A model only knows what it was shown.'],
['Is every AI program machine learning?',['No, a chess program with typed rules is AI too','Yes, the two terms mean exactly the same thing','Yes, because rules were never used in any AI','No, machine learning is not a part of AI'],'Machine learning is one box inside the bigger one.']
]},
learns:{nolab:1,t:'How a machine learns from its mistakes',s:'One knob, one guess and one correction. If you follow this lesson, you know how every large AI model was trained.',b:[
['h','How long will the job take?'],
['p','The helpdesk sends technicians to customers to put a network socket in each room. People always ask how long it will take, so we want a program that predicts it.'],
['p','We keep it as simple as possible. The prediction is the number of rooms times some number of hours per room:'],
['out','hours = rooms x knob'],
['p','I call that number the knob, because it is the only thing we can turn. We don\'t know yet where it should be. That is what the program has to find out.'],
['p','From our records we have one finished job: 2 rooms took 6 hours. You can see right away that the knob should be 3. The program can\'t. Let\'s watch it get there.'],
['h','Guess, compare, turn the knob'],
['p','You already know how to do this. You step into a shower in a hotel. The water is too cold, so you turn the tap. Still a bit cold, so you turn a bit more. You never calculate the right position. You feel how wrong it is and correct it.'],
['p','Our program does the same. It starts with the knob at 1, which is just a wild guess.'],
['fig',['The knob is at 1. For 2 rooms it predicts 2 hours. It really took 6, so we are 4 hours short.','We turn the knob up to 1.8. Now it predicts 3.6 hours. Still 2.4 short, but better.','Turn it up again, to 2.28. It predicts 4.56. We are 1.44 short.','After eight rounds the knob is at 2.97, and the prediction is almost right.'],150,k=>{const v=[1,1.8,2.28,2.966][k],g=v*2;return FT(8,22,'really took','m','start')+FT(352,22,'6 hours','b','end')+`<rect x="8" y="30" width="344" height="16" rx="8" class="ik" opacity=".45"/>`+FT(8,76,'our guess','m','start')+FT(352,76,g.toFixed(2)+' hours','b','end')+`<rect x="8" y="84" width="344" height="16" rx="8" class="tr"/><rect x="8" y="84" width="${344*g/6}" height="16" rx="8" class="blf"/>`+FT(180,134,'knob = '+v.toFixed(2),'b')}],
['h','How far do we turn it?'],
['p','Let\'s look at the first step closely, because there is a small sum behind it. We were 4 hours short, for a job with 2 rooms. We turn the knob by:'],
['out',`0.1 x 4 x 2 = 0.8
      |   |
      |   the rooms
      how far off we were

new knob = 1 + 0.8 = 1.8`],
['p','It makes sense if you say it out loud. The further off we are, the more we turn. That is the 4. And in a job with many rooms, the knob had a bigger part in the mistake, so it takes more of the blame. That is the 2.'],
['p','The 0.1 is there to keep us calm. We only correct a small part each time. It is called the **learning rate**, and you choose it yourself.'],
['p','Why not simply correct everything at once? Go back to the hotel shower. The water is cold, you turn the tap all the way, and you burn yourself. You turn it all the way back, and you freeze. Try it here. Set the rate to 0.5 and watch what happens. Then try 0.6.'],
['try','knob'],
['p','At 0.5 it jumps between 1 and 5 forever and never gets there. Above that, each correction is worse than the mistake it was meant to fix.'],
['h','The same thing in Python'],
['code','code/one_knob.py'],
['out',`step 1: guessed 2.00 hours, off by 4.00, knob is now 1.80
step 2: guessed 3.60 hours, off by 2.40, knob is now 2.28
step 3: guessed 4.56 hours, off by 1.44, knob is now 2.57
step 4: guessed 5.14 hours, off by 0.86, knob is now 2.74
step 5: guessed 5.48 hours, off by 0.52, knob is now 2.84
step 6: guessed 5.69 hours, off by 0.31, knob is now 2.91
step 7: guessed 5.81 hours, off by 0.19, knob is now 2.94
step 8: guessed 5.89 hours, off by 0.11, knob is now 2.97`],
['p','Look at the "off by" column. It gets smaller every time, and the steps get smaller too, because we are nearly there. When somebody says that a model is training, this is what the screen looks like: a number that shows how wrong it is, going down.'],
['p','That number is called the **loss**. The knobs are called **parameters**, and you will also hear **weights**. When you read that a model has 70 billion parameters, it has 70 billion knobs. Training turns every one of them a tiny bit, over and over again.'],
['p','With that many knobs, you need to know for each one which way to turn it and how strongly. That piece of information is called the **gradient**. In our example it was the "4 x 2" part.'],
['h','The student who learned the answers by heart'],
['p','One warning. Imagine a student who gets last year\'s exam to practise with. He memorises that the answers are B, A, D, C. He scores 100% on the practice exam and fails the real one, because he never understood the subject.'],
['p','A model with many knobs and few examples does the same. It can remember every job in our records and still be useless for the next customer. This is called **overfitting**.'],
['p','The way to catch it is simple. You keep some examples apart and never train on them. At the end you test the model on those. If it does well in training and badly here, it learned the answers by heart.'],
['ask','Your model is off by 0.1 hours on the jobs it trained on, and by 5 hours on new jobs. Should you train it longer?','No. It has already memorised the training jobs, and more of the same makes it worse. It needs more and different examples, or fewer knobs.'],
['h','What you learned'],
['p','The program guesses, we measure how wrong it is, and we turn the knob a little in the right direction. Then we do it again. A model like Claude or Gemini is trained with this same loop, with billions of knobs and a mountain of text. But one knob can only draw a straight line: more rooms, more hours. Real problems aren\'t that simple, and that is what the next lesson is about.'],
['words',[['Parameter, weight','a knob that training can turn'],['Loss','the number that says how wrong the model is'],['Gradient','which way to turn each knob, and how strongly'],['Learning rate','how much you correct each time'],['Overfitting','learning the examples by heart']]]
],q:[
['The knob is at 2 and the job has 3 rooms that took 9 hours. How far off is the guess?',['3 hours short','6 hours short','1 hour short','9 hours short'],'2 x 3 = 6, and it took 9.'],
['The loss jumps up and down and never settles. What do you try first?',['A lower learning rate','A higher learning rate','More knobs in the model','Fewer examples to learn'],'The corrections are too big, like turning the tap all the way.'],
['A model has 7 billion parameters. What does that mean?',['Training could turn 7 billion numbers','It has read 7 billion different books','It can answer 7 billion questions','It follows 7 billion rules people wrote'],'Parameters are the knobs.'],
['How do you find out if a model learned by heart?',['Test it on examples it has never seen','Test it on its training examples again','Ask the model if it understood them all','Look whether the loss went to zero yet'],'Memorising only helps on things it has already seen.']
]},
neural:{nolab:1,t:'Neural networks: many knobs working together',s:'We build a network of three tiny parts, by hand, and find out why "deep" learning needs more than one layer.',b:[
['h','Somebody says it is down'],
['p','Our helpdesk has two sources of information. The monitoring system can say that a line is down, and the customer can say that it is down. We write a 1 for "says it is down" and a 0 for "says it is fine".'],
['p','First question: is it *only* the customer who says it is down? Then it is probably something in the house, and we help over the phone.'],
['h','One neuron'],
['p','Here is a small machine that can answer that. It takes both numbers, multiplies each one by a knob, and adds them up. The customer gets a knob of +1 and the monitoring gets a knob of -1. If the result is above zero, the answer is yes.'],
['fig',['The customer says down (1), monitoring says fine (0). 1 x 1 plus 0 x -1 makes 1. Above zero, so yes: only the customer.','Now both say down. 1 x 1 plus 1 x -1 makes 0. Not above zero, so no.','Only monitoring says down. 0 plus -1 makes -1. Also no.'],170,k=>{const [c,m]=[[1,0],[1,1],[0,1]][k],s=c-m,on=s>0;return FB(6,14,112,44,c?'bx hi dn':'bx')+FT(62,34,'Customer','b')+FT(62,51,c?'1, down':'0, fine',c?'dn':'m')+FB(6,112,112,44,m?'bx hi dn':'bx')+FT(62,132,'Monitoring','b')+FT(62,149,m?'1, down':'0, fine',m?'dn':'m')+FA(122,36,186,72)+FA(122,134,186,98)+FT(162,44,'x 1','b')+FT(164,134,'x -1','b')+`<circle cx="218" cy="85" r="32" class="bx ${on?'hi':''}"/>`+FT(218,90,s,'b')+FA(252,85,276,85)+FB(280,62,74,46,on?'bx hi':'bx')+FT(317,90,on?'yes':'no','b')}],
['p','This little machine is called a **neuron**. The name comes from the brain, and that is about as far as the similarity goes. It multiplies, it adds, and it checks whether the result is above zero. That last check has a name too: the **activation**. If the result isn\'t above zero, the neuron stays quiet and passes on a 0.'],
['h','A question it can\'t answer'],
['p','Now the boss asks for something else. She wants a warning whenever the two *disagree*, whichever way round. If monitoring says down and the customer is happily watching a film, something is wrong with the monitoring, and we want to know.'],
['ul',['Customer 0, monitoring 0: they agree, no warning','Customer 1, monitoring 0: warning','Customer 0, monitoring 1: warning','Customer 1, monitoring 1: they agree, no warning']],
['p','Try to find two knobs that do this. If you turn both up, the second and third line work, but the last line gives an even higher number, while it should be zero. Turn one of them down to fix that, and you lose one of the warnings. You can try all afternoon. It can\'t be done with one neuron.'],
['h','So we use three'],
['p','But we can cut the question into two smaller ones. Is it only the customer? And is it only the monitoring? A neuron can answer each of those, you have just seen the first one. Then a third neuron looks at the two answers and says yes if either of them did.'],
['p','Switch the two inputs on and off and follow the numbers.'],
['try','xor'],
['p','That is a **neural network**. The two neurons in the middle form a **layer**. Because you don\'t see them from the outside, they are called a **hidden layer**. A network with many layers is called deep, and that is where the word **deep learning** comes from.'],
['p','Here is why layers matter so much. The first layer answers simple questions about the input. The next layer answers questions about *those answers*. In a network that looks at photos, the first layers tend to find edges, later ones find shapes, and still later ones find faces. Nobody asked for edges. They turned out to be useful.'],
['h','Who sets the knobs?'],
['p','We set them by hand here, and that worked because we had six of them. For anything real, you use the loop from the last lesson: guess, compare, turn.'],
['p','There is one difficulty. If the answer at the end is wrong, which of the knobs was to blame? Think of a parcel that arrives broken. The driver says it was already broken when he got it, so you go back to the warehouse, and from there to the packer. You start at the end and work your way back, and at each stop you work out how much of the damage happened there.'],
['fig',['The network guesses. Numbers flow from left to right.','The guess was wrong. We start at the end: how much did the last neuron contribute?','Then we go one layer back and divide the blame there. Now every knob knows how to turn.'],150,k=>{const N=[[40,40],[40,110],[180,40],[180,110],[320,75]],E=[[0,2],[0,3],[1,2],[1,3],[2,4],[3,4]];return E.map(([a,b],i)=>{const s=N[a],e=N[b],on=k==0||(k==1&&i>3)||(k==2&&i<4),d=k==0;const x1=s[0]+26,x2=e[0]-26;return `<g opacity="${on?1:.25}">${d?FA(x1,s[1],x2,e[1]):FA(x2,e[1],x1,s[1],'bad')}</g>`}).join('')+N.map((n,i)=>`<circle cx="${n[0]}" cy="${n[1]}" r="22" class="bx ${k==0?'hi':(k==1&&i==4)||(k==2&&(i==2||i==3))?'rd':''}"/>`).join('')+FT(40,146,'input','m')+FT(320,122,'answer','m')}],
['p','This is called **backpropagation**: sending the blame backwards. It gives every knob its own gradient, and you know from the last lesson what to do with that.'],
['ask','A network with one hidden layer solved our problem. Why do big models have dozens of layers?','Each layer can only ask fairly simple questions about what it gets from the layer before. To get from raw text to "this customer is being sarcastic", you need many small steps on top of each other.'],
['h','What you learned'],
['p','A neuron multiplies, adds and checks. One of them can\'t do much. Put them in layers and they can answer questions about each other\'s answers, and that is enough for surprisingly hard problems. The knobs are found with the same loop as before, by passing the blame back. So far we gave the network zeros and ones. Next we want to give it an email, and an email is made of words. That\'s a problem.'],
['words',[['Neuron','multiplies its inputs by knobs, adds, checks the result'],['Activation','the check at the end, here "is it above zero?"'],['Layer','a row of neurons working side by side'],['Hidden layer','a layer between the input and the answer'],['Deep learning','machine learning with many layers'],['Backpropagation','passing the blame back so every knob knows how to turn']]]
],q:[
['A neuron has inputs 1 and 1 with knobs 2 and -3. What does it pass on?',['0, because -1 is not above zero','-1, because it always passes on the sum','5, because the knobs are added together','1, because both of the inputs are 1'],'2 - 3 = -1, and it stays quiet at or below zero.'],
['Why did we need a middle layer for the "disagree" question?',['One neuron can\'t give a yes for both cases and a no for the rest','One neuron is too slow to look at two inputs at the same time','One neuron can only work with numbers that are larger than one','One neuron has no knobs, so there would be nothing to train'],'We had to split the question in two.'],
['What does backpropagation do?',['Works out how much each knob was to blame','Sends the input through the network twice','Removes the neurons that gave a wrong answer','Puts the training examples in reverse order'],'It starts at the end and divides the blame, layer by layer.'],
['What makes a network "deep"?',['It has many layers','It has read a lot of text','It gives long answers','It uses large numbers'],'Deep refers to the number of layers.']
]},
words:{nolab:1,t:'Turning words into numbers',s:'A network can only multiply and add. So how do you feed it an email?',b:[
['h','You can\'t multiply a modem'],
['p','In the last lesson a neuron multiplied a 1 by a knob. Fine. But our helpdesk gets emails, and you can\'t multiply the word *modem* by 0.7. We need to turn words into numbers first, and it matters a lot how we do it.'],
['h','First idea: number the dictionary'],
['p','The obvious way is to give every word a number. Banana is 1, modem is 2, router is 3, and so on.'],
['p','Do you see the problem? A network calculates with these numbers. To the network, 2 is close to 3 and also close to 1. So a modem is just as similar to a banana as it is to a router. And a router would be three bananas.'],
['fig',['Every word gets a number.','For the network, modem sits exactly between banana and router. That is nonsense, and it will calculate with that nonsense.'],110,k=>`<path d="M30 50H330" class="ln"/>`+[['banana',70],['modem',180],['router',290]].map((w,i)=>`<circle cx="${w[1]}" cy="50" r="9" class="${k&&i<2?'rdf':'blf'}"/>`+FT(w[1],30,w[0],'b')+FT(w[1],80,i+1,'m')).join('')+(k?FT(125,104,'equally close','bad b')+FT(235,104,'equally close','b'):'')],
['h','Better: describe the word'],
['p','What if we don\'t use one number, but a few that say something about the word? Let\'s take two questions. How much is it a device, from 0 to 10? And how much is it food?'],
['ul',['modem: device 9, food 0','router: device 8, food 1','banana: device 0, food 9','coffee machine: device 7, food 6']],
['p','I made up these scores, and you may pick slightly different ones. Now put them on a map: device goes from left to right, food goes from bottom to top.'],
['fig',['Modem and router land next to each other, far from banana.','The coffee machine sits in between. That is exactly where you would expect it.'],200,k=>`<path d="M40 8V168H350" class="ln"/>`+FT(346,190,'device','m','end')+FT(36,18,'food','m','end')+[['modem',9,0,0,-14],['router',8,1,0,-14],['banana',0,9,34,5],['coffee machine',7,6,0,-14]].slice(0,k?4:3).map((w,i)=>{const x=56+w[1]*28,y=156-w[2]*15;return `<circle cx="${x}" cy="${y}" r="8" class="${i==2?'ik':'blf'}"/>`+(i==0?FT(x-14,y+5,w[0],'b','end'):FT(x+w[3],y+w[4],w[0],'b',i==2?'start':'middle'))}).join('')],
['p','Words with a similar meaning are now close together, and "close" is something a network can calculate with. Such a list of numbers for a word is called an **embedding**.'],
['h','Nobody fills in the scores'],
['p','Those two questions and the scores were made up by hand. For a real model that would be hopeless, there are far too many words. So once again we let training do it. The numbers in an embedding are knobs like any other. They start out random and get turned.'],
['p','How can that ever produce something sensible? Look at this sentence:'],
['out','The ______ has lost its signal.'],
['p','*Modem* fits. *Router* fits. *Banana* doesn\'t. If a model has to guess missing words all day, it does better when modem and router have similar numbers, because then whatever it learns about one helps with the other. So training slowly pushes them together. You learn a lot about a word from the company it keeps.'],
['p','A real embedding has hundreds or thousands of numbers. We usually can\'t say what each one stands for. There is no neat "device" column. But the map works.'],
['h','Words are too long, letters are too short'],
['p','One problem is left. How many words are there? Think of *connect*, *connected*, *reconnecting*, all the names, all the typos, and ERR-4471. You can\'t give every one of them its own spot.'],
['p','You could go the other way and use letters. Then you only need a few dozen, but a letter means nothing by itself, and every email becomes very long.'],
['p','The solution is in between: pieces that are used often. A common word stays whole, and a rare one is built from parts.'],
['fig',['A common word is one piece.','A longer word is cut into parts that also appear in other words.','An error code falls apart into small bits. The model has never seen it as a whole.'],80,k=>{const r=[['modem'],['re','connect','ing'],['ERR','-','44','71']][k],w=r.map(t=>Math.max(40,t.length*9+22)),s=w.reduce((a,b)=>a+b)+8*(r.length-1);let x=180-s/2;return r.map((t,i)=>{const o=FB(x,20,w[i],42,'bx hi')+FT(x+w[i]/2,46,t,'b');x+=w[i]+8;return o}).join('')}],
['p','These pieces are called **tokens**. The exact cuts differ from model to model, so take mine as an illustration. As a rough guide for English, a token is a bit shorter than a word.'],
['p','You will meet tokens everywhere from now on. Models read tokens, they write tokens, and companies charge you per token.'],
['ask','People like to laugh at chatbots that miscount the letters in a word. Why would that be hard for them?','The model never sees the letters. It sees a few pieces, each turned into a list of numbers. It is like asking you how many pen strokes there were in a word that somebody read to you over the phone.'],
['h','What you learned'],
['p','Text is cut into tokens, and each token becomes a list of numbers that places it on a map of meaning. After that, a network can work with it. Now we have everything we need for the question most people start with: how does a chatbot write an answer?'],
['words',[['Embedding','a list of numbers that places a word on a map of meaning'],['Token','a common word or a piece of a rarer one']]]
],q:[
['Why is numbering the dictionary (banana 1, modem 2, router 3) a bad idea?',['It suggests similarities that don\'t exist','The numbers become too large to be stored','A network can\'t work with whole numbers','Two different words could get one number'],'A network calculates with the numbers, so 2 looks close to both 1 and 3.'],
['Two words have nearly the same embedding. What does that tell you?',['They are used in similar ways','They have the same number of letters','They are next to each other in a dictionary','They were learned on the same day'],'Training pushes words from similar sentences together.'],
['Why do models use word pieces and not whole words?',['So rare words and codes can be built from known parts','So that each piece can be given one meaning by a person','So the text becomes shorter than it was in whole words','So the model can hide the original text from the user'],'There are endless words, but far fewer useful pieces.'],
['Who decides the numbers in an embedding?',['Training does, starting from random numbers','A team of people who score each of the words','The alphabet, by the position of each letter','The user, when a conversation is started'],'They are knobs like all the others.']
]},
models:{t:'How a chatbot writes its answer',s:'It guesses the next word. That is really it. In this lesson you see how something so simple can hold a conversation, and why it sometimes talks nonsense.',b:[
['h','A game you play every day'],
['p','Finish this sentence:'],
['out','The modem has lost its ______'],
['p','You probably thought of *signal*, or maybe *connection*. Not *banana*. The keyboard on your phone does the same when it suggests three words above the keys.'],
['p','A **language model** plays this game and nothing else. You give it some text, and it gives every token it knows a chance of being the next one.'],
['fig',['The model reads the text and gives every possible next token a chance.','One is picked, usually a likely one. Here it is "signal".','The new word is added to the text, and the whole game starts again for the next one.'],196,k=>FB(4,4,352,38,'bx hi')+FT(180,28,k<2?'The modem has lost its ...':'The modem has lost its signal ...','b')+(k<2?[['signal',70],['connection',20],['power',9],['banana',.1]]:[['.',55],['and',18],['because',12],['banana',.1]]).map((w,i)=>FT(8,72+i*34,w[0],k==1&&i==0?'b':'','start')+`<rect x="100" y="${60+i*34}" width="200" height="14" rx="7" class="tr"/><rect x="100" y="${60+i*34}" width="${Math.max(3,w[1]*2)}" height="14" rx="7" class="${k==1&&i>0?'ik':'blf'}" opacity="${k==1&&i>0?.35:1}"/>`+FT(352,72+i*34,w[1]<1?'almost 0':w[1]+'%','m','end')).join('')],
['p','That is why you see the answer appear bit by bit on your screen. It isn\'t a visual effect. The rest of the sentence doesn\'t exist yet.'],
['p','The percentages in the picture are mine, to show the idea.'],
['h','Where do the chances come from?'],
['p','From everything you learned in the last four lessons. The text is cut into tokens, each token becomes a list of numbers, those go through a deep network, and out come the chances.'],
['p','And the training? You take a sentence that somebody once wrote, hide the next word, and let the model guess. Then you show it the real word, measure how wrong it was, and turn the knobs a little. You don\'t need people to label anything, because the answer is already there in the text. So you can do this with a huge part of everything that was ever written down.'],
['h','How can guessing words look like knowing things?'],
['p','Try to guess the next word here: "The capital of Canada is". You can only do that if you know it. And here: "She put the ice cream in the sun, and an hour later it had". For that one you need to know what the sun does to ice cream.'],
['p','To get good at guessing, a model has to pick up facts, grammar and a fair bit of how the world works. Nobody put those in. They help to guess better, so training kept them.'],
['h','Always the most likely word?'],
['p','If the model always takes the most likely token, the text gets dull and starts to repeat itself. So usually there is a bit of chance involved, as if it throws a dice where the likely words have more sides. How much chance you allow is a setting called **temperature**. Low means safe and predictable. High means more surprising, and at some point plain silly.'],
['p','A second setting is called **top-p**. It cuts off the tail: with 0.9, only the likeliest words that together make up 90% may take part, and "banana" never gets a chance. Many models let you set both. The newest Claude models no longer do, and choose for themselves.'],
['p','This is also why you can ask the same question twice and get two different answers. You can play with it in the box below this lesson.'],
['h','From guessing machine to assistant'],
['p','A model that has only done this training isn\'t a chatbot yet. Ask it "How do I restart my modem?" and it might continue with "How do I change my password? How do I contact support?", because it has seen many lists of questions.'],
['p','So there is a second round. People write good example conversations, and the model trains on those. Then it writes several answers, the better ones are rewarded, and its knobs are turned that way. After that it behaves like an assistant. It is still guessing the next word, but now it guesses what a helpful assistant would say next.'],
['h','Why it makes things up'],
['p','Now you can explain something that puzzles many people. Ask the model what ERR-4471 means, a code that only our small provider uses. It has never seen it. But "ERR-4471 means that" can be continued in many ways that *sound* right, and sounding right is what it was trained for. So you get a confident sentence about an overheated modem.'],
['p','This is called a **hallucination**. The model isn\'t lying, because for that you have to know the truth. It has no separate place where it checks whether something is true.'],
['p','Newer models are trained to say more often that they are not sure, and that helps. It doesn\'t make the problem go away.'],
['h','What it can see'],
['p','A model has no memory of you. Every time it writes a token, it gets the whole conversation again, from the top, and reads that. The most text it can take in at once is called the **context window**. If something isn\'t in there, and it wasn\'t learned in training, the model doesn\'t have it.'],
['p','When an app does seem to remember you, it keeps notes somewhere and puts them in front of the conversation for you.'],
['ask','You ask a chatbot about a product your company launched yesterday. It gives a nice answer. How much is it worth?','Nothing, unless you gave it the text or it could look it up. The launch was after its training, so it can only continue your sentence with something that sounds like a product description.'],
['h','What happens when you type "good morning"?'],
['p','You now know all the parts, so let\'s put them in one picture. Pick a message, press Send, and follow it from your phone to the model and back. The cuts, the numbers and the percentages are examples I made up, but the steps are the real ones.'],
['try','type'],
['p','Look at "thanks" as well. You type a single word at the end of a long chat, and the model reads the whole chat again to answer it.'],
['ask','So is it wasteful to say thanks to a chatbot?','A little. It reads everything again for a polite sentence back. Most apps make the repeated part cheap, so don\'t worry about it too much. In the lesson about context you will see how that works, and why very long chats do get expensive.'],
['h','What you learned'],
['p','A chatbot guesses one token at a time. It learned to guess from a mountain of text, and it learned to be helpful in a second round. It doesn\'t check facts by itself, and it only sees what is in front of it. That tells you what we need to do next if we want answers about our own help pages: put the right page in front of it. That is the lesson about RAG.'],
['words',[['Language model','a network that gives every token a chance of being next'],['Temperature','how much chance is allowed when picking'],['Top-p','a limit that keeps only the likeliest words in the draw'],['Hallucination','an answer that sounds right and isn\'t'],['Context window','the most text a model can take in at once']]]
],q:[
['Why does a chatbot\'s answer appear bit by bit?',['It works out each token after the one before','It hides the answer to make it more exciting','It waits for a person to approve every word','It translates the answer from another language'],'The rest of the answer doesn\'t exist yet.'],
['Why does training on plain text need no people to label it?',['The next word is already there in the text','The model is told all the facts beforehand','The labels are guessed by a second model','The text is only used to check spelling'],'Hide the next word, guess, compare.'],
['A model explains an error code that it has never seen. What happened?',['It wrote what sounds likely','It looked the code up online','It read your private files','It decided to tell you a lie'],'It was trained to sound right, and nothing checks the facts.'],
['You close the chat and start a new one. What does the model itself remember?',['Nothing, unless an app adds notes','Everything, since it learns from you','Only the questions, not the answers','Only the last page of the old chat'],'Its knobs don\'t change while you chat.']
]}
});
Object.assign(FILES,{"code/sort_mail.py": "# Learn to sort helpdesk mail from examples. No libraries needed.\nexamples = [\n    (\"Fault\",   \"my internet is down again\"),\n    (\"Fault\",   \"modem light is red and wifi is down\"),\n    (\"Fault\",   \"internet is slow and the modem is hot\"),\n    (\"Billing\", \"my bill is too high this month\"),\n    (\"Billing\", \"please send the bill for march again\"),\n    (\"Billing\", \"i paid the bill twice\"),\n]\ncount = {\"Fault\": {}, \"Billing\": {}}\nfor label, text in examples:\n    for word in text.split():\n        count[label][word] = count[label].get(word, 0) + 1\n\ndef sort_mail(text):\n    points = {label: 0 for label in count}\n    for word in text.split():\n        for label in count:\n            points[label] += count[label].get(word, 0)\n    return points\n\nprint(\"down:\", count[\"Fault\"].get(\"down\", 0), count[\"Billing\"].get(\"down\", 0))\nprint(\"bill:\", count[\"Fault\"].get(\"bill\", 0), count[\"Billing\"].get(\"bill\", 0))\nprint(sort_mail(\"the modem is down\"))\nprint(sort_mail(\"question about the bill\"))", "code/one_knob.py": "rooms, real_hours = 2, 6      # one job from the past\nknob = 1.0                    # our first guess: 1 hour per room\nrate = 0.1                    # how boldly we turn the knob\n\nfor step in range(1, 9):\n    guess = knob * rooms\n    error = real_hours - guess\n    knob = knob + rate * error * rooms\n    print(f\"step {step}: guessed {guess:.2f} hours, off by {error:.2f}, knob is now {knob:.2f}\")"});
LAB2.knob=(b,{$})=>{let k,n,g=[];b.innerHTML=`<label for="kr" style="margin-top:0">Learning rate: <span id="krv"></span></label><input type="range" id="kr" min="1" max="7" value="1"><svg id="ks" class="vz" viewBox="0 0 360 150" role="img" aria-label="Position of the knob after each step"></svg><p class="out" id="ko" aria-live="polite" style="min-height:3em"></p><div class="row act"><button class="btn" id="kn">Turn once</button><button class="btn alt" id="k0">Start again</button></div>`;
 const r=()=>+$('#kr').value/10,d=()=>{$('#krv').textContent=r().toFixed(1);const Y=v=>Math.max(8,Math.min(142,120-v*18)),X=i=>20+i*(320/Math.max(8,g.length-1));$('#ks').innerHTML=`<path d="M10 ${Y(3)}H350" class="ln on" stroke-dasharray="6 5"/>`+FT(348,Y(3)-6,'should be 3','m','end')+`<polyline points="${g.map((v,i)=>X(i)+','+Y(v)).join(' ')}" class="cv"/>`+g.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="5" class="pt"/>`).join('');$('#ko').textContent=`After ${n} turn${n==1?'':'s'} the knob is at ${Math.abs(k)>999?'a silly number':k.toFixed(2)}. It guesses ${Math.abs(k)>999?'nonsense':(k*2).toFixed(2)+' hours'}, and it should be 6.`},z=()=>{k=1;n=0;g=[1];d()};$('#kn').onclick=()=>{if(n>30||Math.abs(k)>1e4)return;k+=r()*(6-k*2)*2;n++;g.push(k);d()};$('#k0').onclick=z;$('#kr').oninput=z;z()};
LAB2.xor=(b)=>{let c=1,m=0;const d=()=>{const A=Math.max(0,c-m),B=Math.max(0,m-c),o=A+B>0;const N=(x,y,t,v,on,dn)=>FB(x,y,104,46,on?'bx hi'+(dn?' dn':''):'bx')+FT(x+52,y+20,t,'b')+FT(x+52,y+37,v,'m');b.innerHTML=`<div class="opts" style="margin-top:0"><button class="chip dn" data-c aria-pressed="${!!c}">Customer: ${c?'down':'fine'}</button><button class="chip dn" data-m aria-pressed="${!!m}">Monitoring: ${m?'down':'fine'}</button></div><svg class="vz" viewBox="0 0 360 190" role="img" aria-label="Three neurons">${FA(110,33,124,33)+FA(110,131,124,131)+FA(100,52,146,106)+FA(100,112,146,58)+FA(236,33,250,70)+FA(236,131,250,96)}${N(4,10,'Customer',c?'1, down':'0, fine',c,1)+N(4,108,'Monitoring',m?'1, down':'0, fine',m,1)+N(130,10,'Only cust.?',`${c} - ${m} = ${c-m} => ${A}`,A)+N(130,108,'Only monit.?',`${m} - ${c} = ${m-c} => ${B}`,B)+N(252,60,o?'Warning':'All fine',`${A} + ${B} = ${A+B}`,o)}${FT(182,180,'middle layer','m')}</svg><p class="out" aria-live="polite">${o?'They disagree, so there is a warning.':'They agree, so no warning.'}</p>`;b.querySelector('[data-c]').onclick=()=>{c=1-c;d();b.querySelector('[data-c]').focus()};b.querySelector('[data-m]').onclick=()=>{m=1-m;d();b.querySelector('[data-m]').focus()}};d()};
// The path. Every lesson uses only what came before it.
MODS.push({id:'whatai',g:'new',ic:'find',t:'What AI actually is',s:''},{id:'learns',g:'new',ic:'loop',t:'How a machine learns from its mistakes',s:''},{id:'words',g:'new',ic:'brace',t:'Turning words into numbers',s:''});
const PATH=[
['The basics','No background needed. Start here even if you have used AI for years.',['whatai','learns','neural','words','models']],
['Make it useful','Give a model the right information and instructions, and check its work.',['rag','prompts','context','evals']],
['Inside the big models','What happens between your question and the answer.',['gpt','gptsys','gemini','serving']],
['Models that do things','Tools, agents and the protocol that connects them.',['tools','agents','mcpwire','code','frames']],
['Pictures, video and voice','The same ideas, but not with text.',['diffusion','higgs','voice']],
['Other ways to learn and reason','AI without a giant language model.',['search','stream','forget','belief']],
['Living and working with AI','Safety, checking facts and your job.',['delegate','verify','safety','career']],
['Think like an architect','Everything together in real designs.',['studio']]];
const ORDER=PATH.flatMap(p=>p[2]);MODS.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
MODS.forEach(m=>{const c=COURSE[m.id];if(c)m.t=c.t});
const OWNQ={};for(const id in COURSE)if(COURSE[id].q){OWNQ[id]=COURSE[id].q.map(q=>{QS.push([id,q[0],q[1],q[2]]);return QS.length-1})}

const HERO={n:{m:[56,42,'Old emails','book'],t:[180,42,'Training','loop'],o:[304,42,'Model','chip'],n:[56,150,'New email','exam'],p:[304,150,'Faults pile','tool']},r:{
'Learn':[['m>t:"wifi is down"','Someone already put this email in the Faults pile.','pile=Faults'],['m>t:"bill too high"','And this one in the Billing pile.','pile=Billing'],['t>o:what it learned','After enough examples, the program knows which words go with which pile.','"down"=Faults|"bill"=Billing']],
'Use':[['n>o:"down again"','A new email arrives. Nobody wrote a rule for it.','text=internet down again'],['o>p:Faults','The model sorts it, based on the examples it saw.','answer=Faults']]}};
