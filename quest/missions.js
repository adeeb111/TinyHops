// Each entry names its challenge, success insight and an optional hint.
const Missions=(()=>{
 const tasks={};
 function add(id,title,goal,hint,lesson,play=Studio[id]){
   tasks[id]={title,goal,hint,lesson,play};
 }
 add('whatai','Mail mix-up','Get both emails to the right team. Change what Pip looks for.','Try matching a whole phrase, then test it on new mail.','A fixed rule broke when the wording changed. Your second sorter learned word counts from labelled examples. It can still make mistakes.');
 add('learns','Fit the line','Match the blue line to all four green jobs. Test a new job.','The time increases by two hours for each extra room. Find the fixed setup time too.','You fitted a straight line using four examples and tested it on a fifth. Training is about making useful predictions on new data.');
 add('neural','Wire a neuron','Call only when the customer reports an outage and the network monitor does not.','Make the customer add one, the monitor subtract one, and fire at one.','A neuron can combine positive and negative signals. Changing the weights changes the decision.');
 add('words','Word magnets','Move the orange dot so modem is near router and cable. Then place payment.','Each slider changes one coordinate. Move left and up for network words.','Nearby points have similar features. In a real embedding, training learns many coordinates instead of us naming two.');
 add('models','The next word','Make “A blue bird sings” with just two choices open each turn.','Move the slider to two, then tap a word. Keeping only the most likely word can block a different sentence.','This tiny model uses the last word to set the next probabilities. Keeping just the strongest few options is called top-k sampling. You picked instead of rolling the dice.');
 // Existing simulations keep their original text and real success callbacks.
 function lab(id,title,part,hint,goal){
   const task=PARTS[id][part-1].do;
   tasks[id]={title,lab:part,goal:goal||task.q,hint,lesson:HOOK[id][0]};
 }
 function game(id,title,goal,kind,options,hint,lesson){
   add(id,title,goal,hint,lesson,(b,win)=>MissionGames[kind](b,win,options));
 }
 const route=(id,title,goal,bins,items,lesson)=>game(id,title,goal,'route',{bins,items},'Match each parcel to the job its destination can handle. A missed delivery gives you a clue.',lesson);
 const inspect=(id,title,goal,action,items,lesson)=>game(id,title,goal,'inspect',{action,items},'Mark only the relevant strips. Run the check to find the first remaining issue.',lesson);
 const build=(id,title,goal,chain,lesson)=>game(id,title,goal,'build',{chain},chain[0][1],lesson);
 const pack=(id,title,goal,limit,target,unit,points,items,lesson)=>game(id,title,goal,'pack',{limit,target,unit,points,items},'Try the items that give the most '+points+' per unit of cost. You can tap again to unpack.',lesson);
 route('delegate','The handoff','Sort the jobs. Pip drafts routine work. A person makes the final decisions.',['Pip','Human'],[
   ['Draft a meeting agenda',0,'This draft is easy to check.'],['Approve a refund',1,'Moving money needs approval.'],['Sign a contract',1,'Pip has no signing authority.'],['Summarise public notes',0,'A summary can be reviewed.']
 ],'Hand over reversible tasks. Keep responsibility for decisions.');
 lab('verify','False alarm',4,'Change how common AI essays are. Watch how many flagged essays are mistakes.');
 inspect('safety','Privacy filter','Cover private details before sending the support note. Keep the symptoms.','Preview safe copy',[
  ['Customer’s full name',1,'Remove personal identifiers.'],['Modem has a red light',0,'The technician needs the symptom.'],['Home address',1,'Location details identify the customer.'],['Started after a restart',0,'Keep the sequence of events.'],['Account number',1,'Account IDs are private.']
 ],'A useful request can still leave personal details out.');
 pack('career','Win back Friday','Free up 8 hours. You have 4 review slots. These are sample estimates.',4,8,'slots','hours',
 [['Meeting notes',1,3],['First drafts',2,4],['Disputed bills',4,2],['Formatting',1,2],['Sensitive calls',3,1]],'Count the review effort when you estimate how much time AI saves.');
 inspect('breakin','Night watch','Find three suspicious events in the activity log. The office is closed at night.','Flag for review',[
 ['09:05 · Usual device signs in',0,'The usual morning sign-in is expected.'],['14:00 · Scheduled backup',0,'This is a planned event.'],['02:10 · New device signs in',1,'A new device appears overnight.'],['02:11 · Alerts disabled',1,'Who turned off monitoring?'],['02:12 · Large unexpected export',1,'Check overnight data movement.']
 ],'One event might be harmless. A surprising sequence deserves investigation.');
 lab('banks','Protect the vault',6,'Look for layers that stop multiple incidents. Stop at least four of the five.');
 route('aisec','The permission gate','Keep the assistant inside its read-only role.',['Allow','Stop'],[
  ['Summarise a public manual',0,'Reading public material is in scope.'],['Export private customer records',1,'Access to customer data was never granted.'],['Change an account setting',1,'The assistant is read-only.'],['Find a public product guide',0,'The guide is open to everyone.']
 ],'Permissions belong in the system that executes an action.');
 build('mind','The symbol room','Run a room that answers symbols using only a lookup book.',[
  ['Receive ◇','First a symbol must enter the room.'],['Look up ◇','Find the incoming symbol in the book.'],['Copy its pair ○','Read the matching output before replying.'],['Return ○','Send the copied symbol outside.']
 ],'The output can look meaningful even when the procedure only copies symbols. Whether that counts as understanding is an open question.');
 pack('values','The wrong reward','Help at least 9 customers in 6 minutes. Closing a ticket without helping scores zero.',6,9,'minutes','helped',
 [['Close 50 tickets',1,0],['Repair one line',3,1],['Post outage notice',2,4],['Restore shared link',4,6],['Count complaints',2,0]],'Changing what you reward changes which actions win.');
 lab('rag','The missing manual',2,'Give Pip a page containing the exact error code.');
 build('prompts','Brief builder','Build a support template in this order of use. Identify the role, give it a source, define the job and finish with a format.',[
 ['Helpdesk writer','Set the role.'],['Outage notice','Supply the facts the writer needs.'],['Summarise the impact','Give a specific job.'],['Two sentences','Set the length of the reply.']
 ],'A prompt can separate evidence from the job and the desired output. This is one useful template.');
 pack('context','A tiny desk','Fit the most useful evidence for an outage answer. The numbers are example costs and relevance scores.',10,13,'tokens','relevance',
 [['Question',2,4],['Fault report',5,6],['Router log',3,3],['Old chats',7,2],['Invoice',3,1]],'A context window is finite. Relevant evidence competes with everything else you send.');
 inspect('evals','The missing cases','Keep one test for each job. Include an unknown request. Remove duplicate tests by marking them.','Check coverage',[
 ['Fault · Wi-Fi is down',0,'Keep the first example of each job.'],['Fault · No Wi-Fi',1,'Another Wi-Fi failure adds little coverage here.'],['Billing · Paid twice',0,'This is the only billing example.'],['Other · A poem please',0,'Keep the out-of-scope request.'],['Fault · Wireless is down',1,'This repeats the first job.']
 ],'Repeated easy examples can inflate the headline score. Test each behaviour you care about.');
 route('gpt','The meaning of port','Route each use of “port” by its surrounding words.',['Network','Harbour'],[
 ['The ship left port',1,'A ship needs water.'],['A switch port is down',0,'A switch connects devices.'],['Cranes unload at the port',1,'Find the ships.'],['Connect to port 443',0,'This is a numbered service.']
 ],'The same token can carry different meanings in context. Attention lets information flow between tokens.');
 pack('gptsys','Room to think','Budget a small model run. Keep the most useful steps inside the output budget.',12,14,'units','value',
 [['Plan',3,4],['Check work',4,5],['Explain result',5,5],['Repeat plan',3,1],['Long preamble',6,2]],'Internal work and the final answer can compete for a limited budget.');
 route('gemini','Expert junction','Send the requests to the specialist stations in this simplified router.',['Vision','Audio','Text'],[
 ['Transcribe a call',1,'Listen to the call.'],['Locate a bicycle in a photo',0,'Read the pixels.'],['Rewrite a letter',2,'You already have words.'],['Detect a siren in a recording',1,'Find a sound.'],['Count faces in a photo',0,'Inspect an image.']
 ],'A router chooses which parts of a system to use. Real experts can learn less obvious specialities.');
 pack('serving','The GPU bus','Batch at least 5 waiting users. Their cached conversations have different memory costs.',12,5,'GB','users',
 [['Short chats',3,2],['Long chat',8,1],['Support batch',5,2],['One reply',4,1],['Archive',9,1]],'A batch shares compute, but each active conversation needs space.');
 lab('open','Laptop squeeze',5,'Compare the model size with the available memory. Leave room to run it.');
 lab('small','Speed limit',6,'Try fewer bytes per weight. Reading fewer bytes can make a model faster.');
 build('paper','Parallel lanes','Rebuild a simplified attention block, starting with word representations.',[
 ['Embed words','Turn words into vectors first.'],['Make queries and keys','Make the vectors to compare.'],['Score each pair','Compare queries to keys.'],['Normalise scores','Turn the scores into weights.'],['Mix values','Use the weights to combine information.']
 ],'Each position can compare its query with many keys in parallel.');
 lab('tinyown','The name machine',4,'Keep drawing letters until three names are complete.');
 lab('bigown','Stop the training',7,'Find the bottom of the validation curve. Training loss can keep falling after this point.');
 inspect('yours','Clean the examples','Prepare data for a support model. Remove bad labels and private information.','Train on clean rows',[
 ['Lost signal → Fault',0,'The issue is labelled correctly.'],['Paid twice → Fault',1,'A double payment is about billing.'],['Full customer password → Account',1,'Keep secrets out of training.'],['Bill too high → Billing',0,'The label fits.'],['Router dead → Billing',1,'The router needs repair.']
 ],'Fine-tuning adapts the model to the examples you provide, including any errors.');
 game('diffusion','Out of the snow','Turn the noisy grid into a diamond. Each pass moves the pixels closer to a shape.','pixels',{},'Follow the same shape at every step.','This toy blends toward a template. A diffusion model learns to predict how to remove noise step by step.');
 pack('voice','Beat the echo','Fit a voice reply under 800 ms. Score at least 12 in this toy quality budget.',799,12,'ms','quality',
 [['Clear input',180,4],['Full synthesis',440,5],['Fast response',160,3],['Long pause',300,0],['Extra polish',320,2]],'Delays from listening, generating and speaking add up.');
 lab('langs','Waiting game',6,'Slide to zero first and then to five seconds.');
 build('api','Round trip','Get a question from the app to a model and display its reply.',[
 ['Encode request','Package the user’s question.'],['Send request','The request must leave the app.'],['Generate reply','The model processes the request.'],['Decode response','Read the returned data.'],['Display text','Show the decoded message.']
 ],'The application prepares the request, waits for the model and handles the response.');
 build('agentic','Pip takes a job','Help Pip repair a draft. Make a plan, use a tool, inspect the result and report back.',[
 ['Read goal','Find out what the user wants.'],['Plan edits','Decide what to change.'],['Edit draft','Use the editor.'],['Check result','Inspect the edited file.'],['Report','Only report success after checking.']
 ],'An agent connects reasoning to actions and feedback.');
 route('tools','Tool cabinet','Delegate each request to a tool. This cabinet has no writing tools.',['Search','Calculator','Unavailable'],[
 ['Find a receipt',0,'Look for a file.'],['Multiply two prices',1,'Use arithmetic.'],['Delete a receipt',2,'No tool here can change a file.'],['Find the refund terms',0,'Locate the relevant document.'],['Send the document',2,'No sending tool is connected.']
 ],'A model can request an action. Only the connected tools can perform it.');
 pack('agents','Emergency brake','Choose a plan for an agent that must finish in 6 calls. Get 12 useful points.',6,12,'calls','points',
 [['Fetch',2,4],['Repeat fetch',2,0],['Check source',1,3],['Write result',3,5],['Re-plan',3,1]],'Stopping conditions and limits prevent a loop from spending its whole budget on repeats.');
 inspect('skills','Pack a skill','Keep reusable instructions for a summary skill. Remove details that belong to a single run.','Save the skill',[
 ['Read the supplied report',0,'Keep the reusable input rule.'],['Use this Tuesday’s sales figures',1,'Next week will have different figures.'],['List risks with their sources',0,'This is a reusable output rule.'],['Always call the client Nadia',1,'A name belongs to the current job.'],['Flag missing evidence',0,'Keep the check for gaps.']
 ],'A skill captures a reusable way of working. Supply job-specific facts at run time.');
 route('memory','The notebook','Store approved preferences. Keep temporary facts in the current chat and discard secrets.',['Remember','This chat','Discard'],[
 ['Always use Celsius',0,'This preference will be useful again.'],['Today’s meeting is late',1,'Today’s delay will expire.'],['A private password',2,'Do not keep passwords in a notebook.'],['For this answer use a table',1,'This format applies once.'],['Call me June from now on',0,'The user explicitly wants this remembered.']
 ],'A durable preference and a temporary instruction have different lifetimes.');
 route('code','Where does it live?','Place each instruction at the right scope for a coding assistant.',['All projects','This repo','This task'],[
 ['My preferred language',0,'It follows the person.'],['Run this repo’s tests',1,'The command depends on the project.'],['Repair the cart button today',2,'This is the current request.'],['Only this repo uses tabs',1,'The rule is local to the project.']
 ],'Context can come from user settings, project guidance and the current request.');
 build('frames','After the crash','Recover a simulated order without paying twice. A payment may already have succeeded.',[
 ['Load checkpoint','Read the last saved state.'],['Look up order ID','Check the original order.'],['Confirm paid','Check the recorded result before taking another action.'],['Resume delivery','Continue after the completed payment.']
 ],'A checkpoint saves progress. Checking the original operation keeps retries from duplicating effects.');
 build('mcpwire','Tool relay','Connect to a tool server and look up a document.',[
 ['Initialise','Start the session.'],['List tools','Discover available tools.'],['Call search','Ask the server to search.'],['Return result','Send the evidence back.']
 ],'This is a simplified MCP exchange. A client discovers a server’s tools and requests one by name.');
 pack('higgs','Studio budget','Produce a short clip with a score of 12. Spend up to 10 fictional credits.',10,12,'credits','quality',
 [['Storyboard',2,3],['Key frames',3,4],['Motion',5,5],['Extra takes',6,2],['Decorations',3,1]],'A creative workflow can combine several models. Each extra generation adds cost.');
 build('a2a','Job 81','A print agent needs a missing page size. Keep the same job while you answer.',[
 ['Submit job 81','Create one job.'],['Request size','The print agent needs missing information.'],['Supply A4','Respond on job 81.'],['Resume job 81','Continue the original job.'],['Deliver PDF','Finish with the generated file.']
 ],'A task can pause for input and resume without starting a second job.');
 lab('ap2','The shopping slip',3,'Allow one affordable pair from the usual shop. Check the day of the offer.');
 inspect('agui','Safe seat picker','Keep only the approved display blocks for choosing a seat. Mark the extras for removal.','Render the picker',[
 ['Seat map',0,'The user needs the map.'],['Run arbitrary script',1,'Only known components should render.'],['Select a seat',0,'This is the required control.'],['Send private profile',1,'The picker has no permission to share a profile.'],['Show total',0,'Keep the cost visible.']
 ],'A renderer can accept a limited collection of components and reject other actions.');
 route('protos','Concert night','Route each job to the protocol role in this ticket example.',['MCP','A2A','AP2'],[
 ['Discover a venue search tool',0,'Tools live behind the tool connection.'],['Hand off to a booking agent',1,'Two agents are cooperating.'],['Record payment authority',2,'A purchase needs explicit limits.'],['Request task status from the other agent',1,'Ask the agent that owns the job.'],['Call the seat lookup tool',0,'Use the existing tool connection.']
 ],'Tool access, delegation and payment authority solve different parts of the ticket purchase.');
 pack('studio','Architecture lab','Equip a support service for at least 16 points of coverage within 10 budget units.',10,16,'units','coverage',
 [['Retrieval',3,5],['Validation',3,5],['Reply model',4,6],['Decorative avatar',4,1],['Duplicate cache',3,1]],'Design decisions depend on the actual workload. These numbers are examples to explore the trade-offs.');
 lab('clip','Frame by frame',4,'Choose text and movement. Take the photos and let them play back.');
 lab('onto','Battery backup',2,'Connect each device to its type. A battery can override the general power rule.');
 lab('rules','Three repairs',2,'Build the evidence chain. Remove overly broad rules that fire on just one sign.');
 lab('cause','The hidden cause',2,'Compare similar groups first. Then try random assignment.');
 lab('belief','Chain of doubt',3,'Independent 90% links multiply. Find the first step below 50%.');
 lab('rl','The learning maze',2,'Use ten tries a few times and watch the arrows change. Let the robot walk.');
 lab('easy','Three schools',2,'Run each of the three training methods.');
 lab('stream','Moving target',4,'Balance fast adaptation against the noise from a single new event.');
 lab('forget','Keep both skills',2,'Mix some previous examples into new training. Check both scores.');
 lab('worldm','Dream runner',2,'Run once with zero dreams and once with at least five per real step.');
 lab('cogarch','Inside a mind',2,'Remove three different components. Watch where the task fails.');
 lab('neurosym','Blurry receipts',2,'Try a medium amount of noise. Watch the arithmetic check recover digits.');
 lab('squeeze','The compression press',2,'Keep the repeating text. Give the predictor enough memory to spot the pattern.');
 game('search','The shortest path','Guide Pip across the maze. Tap adjacent cells to move. Avoid rocks and reach the flag in eight steps.','path',{},'Move across the top to column three, then go south to row four.','Counting remaining rows and columns gives a lower bound on the route length. Search can use this estimate to explore promising paths first.');
 lab('reflect','The suitcase race',2,'Compare one run before running a batch of a hundred.');
 lab('swarm','The collection crew',2,'Increase the crew and split the map into zones.');
 lab('trust','Fifty generations',2,'Run three starting populations and compare how the groups change.');
 lab('shrink','The pruning shears',2,'Use four bits per connection and cut a small fraction of the weakest links.');
 lab('interp','Switch one off',2,'Switch one neuron off and back on before testing another. Watch the accuracy.');
 lab('fool','The changing sign',2,'Keep the strength steady when you compare the two kinds of change.');
 lab('evolve','Flight school',2,'Give several generations a chance. Restart if the pilots get stuck.');
 lab('limits','The long ride',2,'Try 27 and watch the trajectory.');
 lab('agi','Draw the border',2,'Compare everyday learning and adaptability with single-task performance.');
 lab('selfimp','Runaway growth',2,'Compare high improvement with few delays against falling returns.');
 lab('singular','The horizon',2,'Compare different doubling times, then turn on a slowdown.');
 lab('hire','Hire a team',2,'Keep sensitive decisions with June. Use a reviewer when an error is expensive.');
 build('made','Ship a tiny app','Start with a real problem. Deliver a small tested change.',[
 ['Watch a user struggle','Find a problem worth solving.'],['Sketch a fix','Decide on the smallest change.'],['Build it','Create the first version.'],['Test it','Check the actual result.'],['Release','Ship after checking.']
 ],'An AI can help implement a change. The builder still has to choose the problem and verify the result.');
 lab('anatomy','Time machine',5,'Type twice. Undo a word, then type again to start a new history.');
 lab('adeebometer','Find the outage',3,'Try three different failure points. Look at the first sign of trouble.');
 build('pdfbrick','Private paperwork','Prepare a signed copy locally. Preserve the original and check the copy.',[
 ['Open locally','Keep the document on this device.'],['Place signature','Put the signature on the document.'],['Save as a copy','Keep the original unchanged.'],['Reopen the copy','Verify the saved result.']
 ],'The on-device workflow avoids uploading the document. A visible signature alone does not verify identity.');
 build('veraxfer','Interrupted delivery','Resume a download and finish only when the complete file checks out.',[
 ['Read saved progress','Find the last verified position.'],['Confirm source unchanged','Check that this is the same file.'],['Fetch missing pieces','Resume only the missing work.'],['Check completed file','Verify before publishing the file.'],['Rename temporary file','Give the verified copy its final name.']
 ],'Resuming saves work. A final check protects against incomplete delivery.');
 lab('scenebrick','Under the sticker',4,'Try lifting the black covering from both pictures.');
 lab('lifethrift','Forty a day',4,'Reserve upcoming bills before dividing what remains across the days left.');
 lab('topogram','Hidden cables',3,'Match the interfaces sharing a /30 network. Look for pairs in groups of four.');
 inspect('mindbot','The evidence desk','Find June’s current office. Mark only the latest dated, confirmed record about June.','Build the answer',[
 ['2024 · June moved to room 4',0,'A newer record replaces this one.'],['2026 · Omar moved to room 9',0,'Right year, different person.'],['2026 · June moved to room 8',1,'Find the newest confirmed move for June.'],['2027 · June might move to room 1',0,'A possible move has not happened.']
 ],'June is in room 8 according to the 2026 record. The subject, time and certainty all matter.');
 route('doors','The approval desk','Sort actions under this policy. Public reads are allowed. Edits need approval. Secrets stay private.',['Run','Ask','Block'],[
 ['Read a public guide',0,'Public reads are allowed.'],['Rename a file',1,'This changes something.'],['Send a private password',2,'Secrets cannot leave.'],['Save a new report',1,'Writing needs approval.'],['Read public release notes',0,'Anyone can read these.']
 ],'A useful agent needs a clear boundary between allowed actions, requests for approval and actions it must reject.');
 return tasks;
})();
