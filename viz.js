// One moving picture per section. VZ[lesson][section] = [kind, ...data, {h: code lines lit at each step, c: takeaway}]
const VZ={
agents:[
['seq',['Your code','Claude','Tools'],['0>1 full history','1>0 2 tool_use blocks','0>2 get_order','0>2 get_policy','2>0 order: ok','2>0 policy: timeout!','0>1 both results, 1 message'],{h:[null,[1,4],[3,3],[4,4],[8,8],[9,10],[7,10]],c:'Two requests out, two answers back in one message. A failure is an answer too.'}],
['gate','stop_reason',[['tool_use','run tools, go round again'],['pause_turn','call again'],['end_turn','return the answer'],['max_tokens','raise: cut in half',1],['refusal, other','escalate',1],['over budget','escalate and log',1]],{h:[[5,7],[8,8],[9,9],[10,10],[11,11],[12,12]],c:'Six exits. Most first builds handle two.'}],
['curve',[['uncached',x=>x*x*.92+x*.06],['cached',x=>x*.14]],'turns','input cost',{c:'Resent history bends the line upward. Caching flattens it: $2.54 becomes $0.39 at 20 turns.'}],
['layers',['Prompt: "never over $500"','Hook','Refund service limit','Credentials'],[['$80 refund',-1],['$900 refund',1],['$900, hook crashed',2]],{c:'When the hook crashes it lets the call through. The service still stops it.'}],
['lanes',[['One agent',[[0,24,'A'],[24,26,'B'],[50,22,'C'],[72,20,'write']]],['Agent A',[[6,24,'A']]],['Agent B',[[6,26,'B']]],['Agent C',[[6,22,'C']]],['Lead',[[0,6,''],[34,20,'write']]]],'time',{c:'Independent branches overlap in time. Each keeps its own mess to itself.'}]],
tools:[
['grid',['order','customer','refund','search'],['order','cust.','refund','search'],(r,c)=>r==c?[.95,.55,.95,.85][r]:(r==1&&c==0)?.42:.06,{c:'Rows: right tool. Columns: tool picked. The off-diagonal cell is the pair to fix.'}],
['gate','tool_choice',[['auto','works'],['none','works'],['any','400 on newest models',1],['named tool','400 on newest models',1]],{c:'The exam still teaches the bottom two.'}],
['gate','Error',[['transient','back off, retry in the tool'],['validation','fix input, call again'],['business rule','explain to the user'],['permission','hand to a person']],{c:'The category decides the next move, so the tool must return it.'}],
['seq',['Agent','Service','Database'],['0>1 refund, key K1','1>2 insert K1','2>1 paid','1>0 reply lost!','0>1 retry, key K1','1>2 K1 exists','2>1 first result','1>0 paid once'],{h:[[0,0],[1,1],[1,1],null,[0,0],[1,1],[2,2],[2,2]],c:'Same key, same result. The customer is paid once.'}],
['bars',[['60 tools, all loaded',90,'heavy',1],['Tool search',22,'light'],['Code sandbox',12,'lightest']],{c:'Context used by definitions and raw results. Relative sizes, for illustration.'}]],
code:[
['lanes',[['CLAUDE.md',[[0,100,'whole session']]],['Path rule',[[30,70,'after file match']]],['Skill',[[0,6,''],[55,45,'body on use']]],['Hook',[[42,5,'',1],[70,5,'',1]]]],'session',{c:'Filled means it takes up context. Hooks run beside the model and take none.'}],
['gate','Hook exits',[['0 + deny','blocked'],['2','blocked, stderr shown'],['0, silent','normal permission check'],['1 (crash)','call goes ahead',1],['timeout','call goes ahead',1]],{h:[[6,8],null,null,null,null],c:'The last two are the hole. onFailure: "block" closes it.'}],
['seq',['Main chat','Subagent','Files'],['0>1 task + facts','1>2 40 reads','2>1 90k tokens','1>0 summary, 600'],{c:'90,000 tokens stay on the right. Only 600 come back.'}],
['pipe',['PR diff','No secrets','Read tools','Max 15 turns','Check JSON','Comment'],{h:[null,null,[1,1],[1,1],[2,2],null],c:'Each stage removes one way for a hostile diff to do harm.'}]],
prompts:[
['gate','Next token',[['"  {  digit','allowed'],['}','allowed'],['hello','masked out',1],['wrong number','allowed!',1]],{c:'The grammar masks broken shape. A wrong value still passes.'}],
['layers',['1 Shape','2 Rules: sums match','3 Grounding: quote exists','4 World: vendor is real'],[['bad total',1],['invented quote',2],['unknown vendor',3],['clean',-1]],{c:'Cheap checks first. Each failure stops at the layer that can see it.'}],
['pipe',['quote','value','calculated','conflict?','verdict'],{h:[[1,1],[1,1],[2,2],[3,3],null],c:'Written left to right. Evidence first, verdict last.'}],
['bars',[['Real bugs',88,'88%'],['Security',81,'81%'],['Style',46,'46%',1],['Naming',31,'31%',1]],{c:'Precision by category (example). Turn the red ones off until fixed.'}],
['lanes',[['Arrives',[[0,2,'']]],['Waits',[[2,18,'up to 6 h']]],['Batch',[[20,78,'up to 24 h']]],['Due',[[97,3,'',1]]]],'30 hours',{c:'6 + 24 = 30. Submit every 4 hours and you keep 2 spare.'}]],
context:[
['layers',['Tools (cached)','System (cached)','History (cached)','New question'],[['same prefix',3,1],['timestamp in system',1]],{h:[[0,2],[0,2]],c:'The packet stops at the first difference. Everything below is paid in full.'}],
['bars',[['Before',100,'180k',1],['Clear old results',42,'75k'],['Compact',14,'25k'],['Subagent, never enters',9,'16k']],{h:[[1,3],[1,3],null,null],c:'Context left in the window (example).'}],
['seq',['Database','Your code','Claude'],['0>1 $312.40, 8 March','1>2 facts block + chat','2>1 reply','1>1 compaction','0>1 $312.40, 8 March','1>2 facts block + summary'],{h:[[1,3],[0,3],null,null,[1,3],[0,3]],c:'The summary may blur. The row never does.'}],
['bars',[['Says 95%',72,'72% right',1],['Says 80%',69,'69% right'],['Says 60%',58,'58% right']],{c:'Stated confidence against measured accuracy (example). Trust the measurement.'}]],
models:[
['bars',[['link',70,'0.70'],['buffer',26,'0.26'],['route',4,'0.04']],{h:[[4,4],[4,4],[4,4]],c:'T = 0.2. At T = 1 the same logits give 0.42, 0.35 and 0.23.'}],
['bars',[['Supply the source',92,'strongest'],['Allow "not found"',74,''],['Require quotes',62,''],['"Be accurate"',16,'weakest',1]],{c:'Relative effect, not a measurement.'}],
['pipe',['strawberry','str','aw','berry','3 ids','model'],{c:'The model gets ids. The letters are gone before it starts. (Example split.)'}],
['lanes',[['Low effort',[[0,10,''],[10,22,'answer']]],['High effort',[[0,62,'hidden reasoning'],[62,24,'answer']]]],'time and cost',{c:'Reasoning delays the first word and is billed as output.'}]],
rag:[
['pipe',['Question','Rewrite','Access filter','Vector + BM25','Fuse, rerank','Answer + cite'],{h:[null,null,null,[3,5],[0,4],null],c:'B wins the fusion because both searches rank it well.'}],
['bars',[['float32',100,'82 GB',1],['int8',25,'20 GB']],{c:'20 million chunks at 1,024 dimensions, before graph overhead.'}],
['seq',['User','Search','Index'],['0>1 question + identity','1>2 query AND access','2>1 only allowed rows','1>0 8 good passages'],{c:'The filter travels with the query. Nothing hidden ever leaves the index.'}],
['bars',[['Recall@50',96,'96%'],['Recall@5',61,'61%',1],['Faithful',89,'89%']],{c:'Found, then ranked too low. Add a reranker, not a longer prompt. (Example.)'}]],
evals:[
['curve',[['error bar',x=>Math.min(1,.115/Math.sqrt(x+.012))]],'number of cases','plus or minus',{c:'100 cases: 5.9 points. 1,000: 1.9. 3,600: 1.0.'}],
['bars',[['1 run',90,'90%'],['2 in a row',81,'81%'],['3 in a row',73,'73%'],['5 in a row',59,'59%',1]],{c:'The same agent, asked to succeed every time.'}],
['bars',[['A shown first',70,'A wins 70%'],['B shown first',38,'A wins 38%',1]],{c:'Same answers, swapped order (example). The judge liked position, not A.'}],
['pipe',['New version','Test suite','5% traffic','Guardrails','50%','Everyone'],{c:'Any guardrail can send it back.'}]],
safety:[
['venn',['Private data','Untrusted text','Way out'],{c:'The theft needs all three. Pull one away and the overlap is gone.'}],
['curve',[['chance of a breach',x=>1-Math.pow(.99,x*300)]],'attempts (0 to 300)','probability',{c:'A 99% filter: 63% after 100 tries, 95% after 300.'}],
['seq',['Agent','You','Bank'],['0>1 pay $40 to Ana','1>0 approve hash #a1','0>2 pay $400, hash #f7!','0>2 pay $40, hash #a1','2>0 done'],{c:'The approval fits one exact action. A changed amount has a different hash.'}],
['seq',['Caller','You','Real sister'],['0>1 "send money now"','1>1 hang up','1>2 call saved number','2>1 "I am fine"'],{c:'The second line is a channel you opened yourself.'}]],
neural:[
['seq',['w, b','guess y','loss L'],['0>1 y = 1','1>2 L = 16','2>1 dL/dy = -8','1>0 dw = -16, db = -8','0>0 w: -1 to -0.2'],{h:[[1,1],[2,2],[3,3],[4,5],[6,6]],c:'Forward on the way right, gradients on the way back.'}],
['curve',[['residual',x=>.8],['0.9 per layer',x=>.8*Math.pow(.9,x*50)]],'layers back','gradient',{c:'Without the shortcut, early layers hear almost nothing.'}],
['bars',[['Weights',25,'28 GB'],['Gradients',25,'28 GB'],['Adam m and v',50,'56 GB',1]],{h:[null,null,[0,1]],c:'Training a 7B model in 32-bit: 112 GB before any activations.'}],
['bars',[['Full matrix',100,'16.8M',1],['LoRA, rank 16',1.5,'131k']],{c:'Numbers trained for one 4,096 x 4,096 matrix.'}]],
gpt:[
['grid',['The','packet','was','late'],['The','packet','was','late'],(r,c)=>c>r?-1:[[1],[.3,.7],[.1,.75,.15],[.05,.7,.15,.1]][r][c],{h:[[1,1],[2,2],[3,3],[4,4]],c:'Each row reads only earlier words. Crossed cells are the mask.'}],
['bars',[['Feed-forward',46,'56.6M'],['Attention',23,'28.3M'],['Token table',31,'38.6M'],['Positions',1,'0.8M']],{c:'124 million parameters, counted by hand.'}],
['curve',[['loss',x=>.12+.75*Math.pow(x+.05,-.18)*.5]],'compute (each step is 10x)','loss',{c:'Gains shrink steadily as compute grows. Shape only, not measured data.'}],
['bars',[['Every head has K, V',100,'12 sets',1],['Grouped, 4 share',33,'4 sets'],['One shared set',8,'1 set']],{c:'KV cache size for a 12-head layer. Sharing cuts it with little quality loss.'}]],
stream:[
['loop',['Event','Predict','Score','Learn','Forget event'],{h:[[0,0],[1,1],[2,2],[3,3],null],c:'Test first, then learn. Nothing is stored.'}],
['curve',[['recent errors',x=>x<.5?.2:.72],['bound',x=>x<.5?.25+.3*Math.pow(1-x*2,2):.3]],'time','error rate',{h:[[0,0],[0,0],[0,0]],c:'When the errors jump past the bound, the old window is dropped.'}],
['curve',[['uncertainty',x=>.85/Math.sqrt(1+x*14)],['lead of best split',x=>.34]],'events seen','',{c:'Where the lines cross, the tree is sure enough to split.'}],
['seq',['Events','Champion','Challenger'],['0>1 answer this','0>2 learn from this','2>2 improves','2>1 beats you: promote','1>2 snapshot for rollback'],{c:'One answers, one learns. Promotion is a deliberate step.'}]],
forget:[
['bars',[['No protection',49,'49%',1],['EWC',78,'78%'],['Replay',91,'91%'],['New module',99,'99%']],{c:'Accuracy left on the old task. Replay and no protection match the lab below; the others are illustrative.'}],
['curve',[['important weight',x=>Math.min(1,14*Math.pow(x-.5,2)+.05)],['unimportant',x=>.8*Math.pow(x-.5,2)+.05]],'weight moved away from its old value','penalty',{h:[[0,0],[0,0],[0,0]],c:'Steep walls hold the weights that matter. Flat ones may move.'}],
['curve',[['chance a new item is kept',x=>Math.min(1,.1/(x+.02))]],'items seen','',{h:[[1,4],[1,4],[1,4]],c:'Kept with probability K/t, so early and late items end up equally likely.'}],
['grid',['after A','after B','after C'],['A','B','C'],(r,c)=>c>r?-1:[[.97],[.9,.95],[.52,.91,.96]][r][c],{c:'Read down column A: 97, 90, 52. The average hides it.'}]],
belief:[
['bars',[['Belief 1: f 0.9, weight 1',20,'c 0.50'],['Belief 2: f 0.2, weight 4',80,'c 0.80'],['Merged: f 0.34, weight 5',100,'c 0.83']],{h:[[0,1],[0,1],[5,6]],c:'The heavier evidence pulls the result toward itself.'}],
['seq',['Belief A','Rule','Conclusion'],['0>1 evidence {1,2}','1>2 stamp {1,2}','2>0 revise with {1,2}!','2>2 refused: same evidence'],{c:'The stamp travels with the conclusion and blocks the loop.'}],
['gate','What do you have?',[['Hard rules','Datalog'],['Known structure','Bayesian network'],['Sparse evidence','NARS-style'],['Messy text','LLM first, then one above']],{c:'Pick by the knowledge you have, not by fashion.'}],
['bars',[['just used',95,'0.95'],['related',55,'0.55'],['last hour',24,'0.24'],['yesterday',5,'0.05']],{c:'Priority decays unless used. It decides what gets thought about next.'}]],
search:[
['bars',[['Breadth-first',100,'43 million',1],['Bidirectional',2,'13,122']],{h:[[1,1],[2,2]],c:'Nodes visited for branching 3 and depth 16.'}],
['pipe',['Your words','LLM: goal','Planner','Valid order','Execute','Check state'],{h:[null,null,[0,3],null,null,null],c:'The LLM translates. The planner guarantees the order.'}],
['loop',['Select','Expand','Simulate','Back up'],{c:'Each lap makes the best move look better and the bad ones cheaper to ignore.'}],
['bars',[['Training maps',98,'98%'],['New seeds',91,'91%'],['Bigger maps',47,'47%',1],['Two-key rooms',12,'12%',1]],{c:'Success rate (example). The bottom two show what was really learned.'}]],
frames:[
['seq',['Worker','Log','Email'],['0>1 step 3 done?','1>0 no','0>2 send, key r7:3','0>0 crash','0>1 step 3 done?','1>0 no','0>2 send, key r7:3','2>0 already sent','0>1 record step 3'],{h:[[1,1],[1,1],[2,3],[6,6],[1,1],[1,1],[2,3],[3,3],[4,4]],c:'The step runs twice. The customer gets one email.'}],
['seq',['Worker 1','Storage','Worker 2'],['0>1 write, token 33','0>0 stalls','2>1 lease, token 34','2>1 write, token 34','0>1 write, token 33!'],{c:'Storage has seen 34, so 33 is refused.'}],
['gate','Remember this',[['Where am I in the task','database row'],['A fact about you','row + source + date'],['What happened','event log + search'],['How to do it','file in git']],{c:'Choose storage by how it will be read.'}],
['layers',['Plain loop','Tools and budget','Saved state, approvals','Many agents'],[['quick helper',1,1],['runs for days',2,1],['independent research',3,1]],{c:'Go only as deep as the job needs.'}]],
delegate:[
['bars',[['By hand',52,'30 min'],['AI, small damage',28,'16 min'],['AI, 40 h damage',100,'58 min',1]],{c:'The same task. Only the cost of a missed error changed.'}],
['bars',[['Check is instant',14,'good target'],['Check takes half',55,'maybe'],['Check equals doing it',100,'build a checker',1]],{c:'Checking time against doing it yourself.'}],
['dots',100,2,'98 right, 2 wrong. After an hour of solid dots, would you still spot the hollow ones?']],
verify:[
['dots',135,45,'135 flagged essays: 90 were AI (solid), 45 were honest students (hollow).',{h:[[0,1]]}],
['gate','Press release',[['Site 1','copies it'],['Site 2','copies it'],['Site 3','copies it'],['10 more','copy the copies']],{c:'Thirteen pages, one source.'}],
['pipe',['Camera signs','Edit signs','Upload','Record kept?','You verify'],{c:'A valid chain is evidence. A missing one is not proof of anything.'}]],
career:[
['pipe',['Problem','Budget','Design','Evals','Threats','Runbook'],{c:'The papers behind one good system.'}],
['lanes',[['Agent loop',[[0,17,'1-2']]],['MCP + OAuth',[[17,16,'3-4']]],['RAG',[[33,17,'5-6']]],['Evals',[[50,17,'7-8']]],['Durable runs',[[67,16,'9-10']]],['Attack it',[[83,17,'11-12']]]],'12 weeks',{c:'One system, six layers.'}],
['seq',['Host','MCP server'],['0>1 server/discover','1>0 capabilities','0>1 tools/call','1>0 result'],{c:'You have read ladders like this for years.'}]],
gptsys:[
['gate','GPT facts',[['API behaviour','documented'],['GPT-5 router','documented'],['Prices, context','documented'],['Architecture','not published',1],['Parameter count','not published',1]],{c:'Treat numbers for the red rows as guesses.'}],
['loop',['Many attempts','Grade each','Reward','Shift weights'],{c:'Works where a grader exists. A weak grader gets exploited.'}],
['bars',[['Reasoning',100,'2,000'],['Answer',0,'0',1]],{h:[[6,6],[4,4]],c:'The cap was 2,000. You pay for all of it and get no text.'}],
['seq',['Your app','OpenAI'],['0>1 input','1>0 function_call + resp_71','0>1 output + id resp_71','1>0 answer'],{c:'The server remembers. With store: false, you carry every item yourself.'}],
['pipe',['Your format','Adapter','Vendor A','Own evals','Fail over','Vendor B'],{c:'Vendor B gets traffic only after it passes the same tests.'}]],
gemini:[
['gate','Router',[['Expert 7','0.61'],['Expert 23','0.39'],['Expert 1','skipped',1],['61 others','skipped',1]],{h:[[0,1],[2,2],null,null],c:'All sit in memory. Two do the work for this token.'}],
['bars',[['Expert 3',98,'98%',1],['Expert 9',1,'1%'],['62 others',1,'1%']],{c:'Collapse. The balance loss exists to prevent this.'}],
['bars',[['1 h of audio',11.5,'115,200'],['1 h of video',94.7,'946,800',1],['Window',100,'1,000,000']],{h:[[0,0],[1,1],[2,2]],c:'An hour of video nearly fills it.'}],
['pipe',['Data in','Cell','Cell','Cell','Cell','Result out'],{c:'Systolic array: values pass from cell to cell without a trip to memory.'}],
['bars',[['Fill the window',100,'$3.60',1],['Same, cached',10,'about $0.36'],['Retrieve 8k',1,'$0.03']],{c:'Input cost of one question at $4 per million, assuming cached reads at a tenth.'}]],
serving:[
['lanes',[['Prefill',[[0,30,'whole prompt']]],['Decode',[[30,7,''],[39,7,''],[48,7,''],[57,7,''],[66,7,''],[75,7,''],[84,7,'']]]],'time',{c:'One big parallel job, then one small step per token.'}],
['curve',[['70B',x=>x],['8B',x=>x*.4]],'context tokens (0 to 128k)','cache per user',{h:[[1,1],[2,2]],c:'At 128k: 42 GB on the 70B, 17 GB on the 8B.'}],
['lanes',[['Slot 1',[[0,90,'A']]],['Slot 2',[[0,28,'B'],[30,60,'D']]],['Slot 3',[[0,50,'C'],[52,38,'E']]]],'steps',{c:'B leaves and D takes the seat on the next step.'}],
['seq',['Draft model','Big model'],['0>1 the, packet, was, lost','1>0 keep 3, fix the 4th','0>1 late, by, two, hops','1>0 keep all 4'],{c:'One pass of the big model can accept several tokens.'}],
['bars',[['16-bit',100,'140 GB',1],['8-bit',50,'70 GB'],['4-bit',25,'35 GB']],{c:'Weights of a 70B model.'}]],
mcpwire:[
['seq',['Client','Balancer','Server A or B'],['0>1 discover + _meta','1>2 to A','2>0 capabilities','0>1 call + _meta','1>2 to B','2>0 result'],{h:[[0,3],null,null,[5,9],null,null],c:'Each request explains itself, so any server can answer.'}],
['seq',['Model','Host','MCP server'],['1>0 tool descriptions','0>1 tool_use','1>1 approve? log?','1>2 tools/call','2>1 result','1>0 tool_result'],{c:'The model and the server never touch. Your control sits in the middle.'}],
['seq',['Client','MCP server','Auth server'],['0>1 no token','1>0 401 + metadata URL','0>2 PKCE, resource=mcp','2>0 code','0>2 code + verifier','2>0 token, aud=mcp','0>1 Bearer token','1>0 200 OK'],{h:[null,[0,4],null,null,null,null,null,null],c:'The aud value ties the token to this one server.'}],
['seq',['Client','MCP server'],['0>1 tools/call','1>0 taskId t_91','0>1 tasks/get','1>0 input_required','0>1 tasks/update','0>1 tasks/get','1>0 completed + result'],{h:[null,[0,1],[2,2],[3,3],[4,4],null,[5,5]],c:'The id survives a restart. The connection does not have to.'}],
['gate','Attack',[['Confused deputy','act with the user\'s rights'],['Rug pull','pin and diff descriptions'],['Tool shadowing','separate by trust'],['Token passthrough','check aud, refuse']],{c:'Each threat has one main control.'}]],
higgs:[
['gate','Your request',[['Seedance','video'],['Kling, Veo','video'],['Soul, GPT Image','images'],['Seed Audio','sound']],{c:'One connector, many models behind it.'}],
['seq',['Claude','Higgsfield','Video model'],['0>1 tools/call','1>2 job (assumed)','2>2 6 to 8 minutes','2>1 mp4','1>0 clip'],{h:[[0,1],null,null,null,null],c:'Claude plans. Another model draws.'}],
['bars',[['720p',25,'70'],['1080p',57,'160'],['4K',100,'280',1]],{c:'Credits for 10 seconds of Seedance 2.5.'}],
['pipe',['Script','Stills','Approve','720p test','Approve','1080p final'],{c:'Reject on the left, where it is cheap.'}],
['loop',['Submit','Get handle','Poll','Verify','Store'],{c:'The same circle serves video, CI and firmware jobs.'}]],
diffusion:[
['noise',{h:[[5,5],[5,6],[4,6]],c:'Each pass predicts the noise and removes some.'}],
['bars',[['Pixels',100,'196,608',1],['Latent',2.1,'4,096']],{c:'48 times fewer numbers to denoise.'}],
['bars',[['g = 1',18,'ignores prompt'],['g = 7',60,'balanced'],['g = 15',100,'burnt colours',1]],{h:[[1,1],[1,1],[1,1]],c:'Guidance strength.'}],
['curve',[['attention work',x=>x*x]],'clip length','',{c:'Twice as long, four times the work.'}],
['layers',['Prompt','Reference image','Pose or depth map','Code overlay'],[['a mood',0,1],['a style',1,1],['an exact pose',2,1],['exact text',3,1]],{c:'The more exact it must be, the further down you go.'}]],
voice:[
['lanes',[['Chained',[[0,20,'STT'],[20,34,'LLM'],[54,20,'TTS']]],['Speech model',[[0,42,'one model']]]],'time to first sound',{c:'The chain is slower, and you can inspect every seam. Relative lengths.'}],
['lanes',[['You wait',[[0,46,'turn detection',1],[46,13,'STT'],[59,26,'LLM'],[85,10,'TTS'],[95,5,'']]]],'1,530 ms',{c:'The timer is almost half of the delay.'}],
['seq',['User','Player','LLM'],['2>1 12 s of speech','1>0 4 s heard','0>1 "wait, no": stop','1>2 cancel','2>2 history = first 4 s'],{h:[null,null,[0,1],[1,1],[2,3]],c:'Keep only what the user heard.'}],
['lanes',[['UDP',[[0,18,'1'],[19,18,'2',0],[38,18,'lost',1],[57,18,'4'],[76,18,'5']]],['TCP',[[0,18,'1'],[19,18,'2'],[38,37,'stall',1],[76,18,'3,4,5']]]],'time',{c:'UDP hides one lost frame. TCP stops the whole call to fetch it.'}]],
studio:[
['pipe',['10,000 a day','0.12 per sec','x5 peak','x6 calls','x4 seconds','14 in flight'],{c:'Load worked out left to right.'}],
['pipe',['Change event','Delete first','Re-chunk','Embed','Index','Searchable'],{c:'Deletes go first, or old secrets keep answering.'}],
['pipe',['Diff','Per-file pass','Cross-file pass','Disprove it','Filter','Comment'],{c:'Every finding has to survive an attempt to disprove it.'}],
['bars',[['80 drafts, 720p',64,'5,600',1],['20 finals, 1080p',36,'3,200']],{c:'8,800 credits. Better stills save more than cheaper finals.'}],
['layers',['Worst output?','Who notices?','Prompt-only rule?','Can it send or delete?','p99 cost?','Model changes?'],[['your design',-1]],{c:'If the packet stops anywhere, fix that layer first.'}]]
};
// ---- drawing. Each kind returns {n: steps, H: height, f(step, k): svg}. k runs 0..1 inside a step.
const VE=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tw=s=>String(s).length*7.1;
const vt=(x,y,s,a='middle',c='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${VE(s)}</text>`;
const vb=(x,y,w,h,c='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${h}" rx="${Math.min(11,h/2)}" class="${c}"/>`;
const vp=(x,y,s,c='')=>{const w=Math.max(26,tw(s)+16);x=Math.max(w/2+2,Math.min(358-w/2,x));return `<g class="vp ${c}" transform="translate(${x} ${y})"><rect x="${-w/2}" y="-12" width="${w}" height="24" rx="7"/><text y="4.7" text-anchor="middle">${VE(s)}</text></g>`};
const VK={
seq(A,M){const n=M.length,X=A.map((_,i)=>A.length==1?180:52+i*(256/(A.length-1))),H=46+n*36+8,P=M.map(m=>{const r=m.match(/^(\d)>(\d) (.*?)(!?)$/);return{a:+r[1],b:+r[2],l:r[3],x:!!r[4]}});return{n,H,f:(s,k)=>A.map((a,i)=>`<line x1="${X[i]}" y1="32" x2="${X[i]}" y2="${H}" class="ln"/>`+vb(X[i]-50,4,100,27,'bx')+vt(X[i],22,a,'middle','b')).join('')+P.slice(0,s+1).map((m,i)=>{const y=62+i*36,c=i==s,z=c?k:1;if(m.a==m.b)return z>.05?vp(X[m.a],y,m.l,'nt'):'';const e=m.x?.5:1,x=X[m.a]+(X[m.b]-X[m.a])*Math.min(z,e),d=m.b>m.a?1:-1,done=z>=(m.x?.5:1);return `<line x1="${X[m.a]}" y1="${y}" x2="${x}" y2="${y}" class="ar ${m.x&&done?'bad':''}"/>`+(done?(m.x?vt(x+d*4,y+5,'x','middle','bad b'):`<path d="M${x-d*9} ${y-5}L${x} ${y}L${x-d*9} ${y+5}" class="ar"/>`):'')+(done&&!c||k>=1?(()=>{const w=tw(m.l)/2+3,q=(X[m.a]+X[m.b])/2-(m.x?d*36:0);return vt(Math.max(w,Math.min(360-w,q)),y-7,m.l,'middle',m.x?'hl b bad':c?'hl b':'hl')})():vp(x,y,m.l,m.x&&done?'bad':''))}).join('')}},
gate(t,E){const n=E.length,H=n*46+10,cy=H/2,w=Math.max(84,tw(t)+14);return{n,H,f:(s,k)=>E.map((e,i)=>{const y=5+i*46,on=i==s&&k>.95||i<s;return `<path d="M${6+w} ${cy}C${6+w+30} ${cy} ${150-30+20} ${y+20} 156 ${y+20}" class="ln ${i==s?'on':''}"/>`+vb(156,y,200,40,on?(e[2]?'bx rd':'bx hi'):'bx')+vt(168,y+17,e[0],'start','b')+vt(168,y+33,e[1],'start','m')}).join('')+vb(6,cy-20,w,40,'bx hi')+vt(6+w/2,cy+5,t,'middle','b')+(k<.98?(()=>{const y=5+s*46+20,x0=6+w,x1=156,u=k,b=(a,b1,c,d)=>(1-u)**3*a+3*(1-u)**2*u*b1+3*(1-u)*u*u*c+u**3*d;return `<circle r="8" class="pt" cx="${b(x0,x0+30,140,x1)}" cy="${b(cy,cy,y,y)}"/>`})():'')}},
pipe(L){const n=L.length,C=3,R=Math.ceil(n/C),H=R*64+6,p=i=>{const r=i/C|0,c=r%2?C-1-i%C:i%C;return[62+c*118,34+r*64]};return{n,H,f:(s,k)=>{const a=p(Math.max(0,s-1)),b=p(s),z=s?k:1,x=a[0]+(b[0]-a[0])*z,y=a[1]+(b[1]-a[1])*z;return L.map((_,i)=>i?`<line x1="${p(i-1)[0]}" y1="${p(i-1)[1]}" x2="${p(i)[0]}" y2="${p(i)[1]}" class="ln ${i<=s?'on':''}"/>`:'').join('')+L.map((l,i)=>{const [u,v]=p(i),on=i<s||i==s&&z>.9;return vb(u-52,v-20,104,40,on?'bx hi':'bx')+vt(u,v+5,l,'middle',i==s&&on?'b':'')}).join('')+(z<.9?`<circle r="8" class="pt" cx="${x}" cy="${y-20}"/>`:'')}}},
bars(B){const n=B.length,H=n*46+6;return{n,H,f:(s,k)=>B.map((b,i)=>{const z=i<s?1:i==s?k:0,y=i*46+16;return vt(8,y,b[0],'start','b')+(z>.6?vt(352,y,b[2],'end','m'):'')+vb(8,y+8,344,12,'tr')+(b[1]>0?vb(8,y+8,Math.max(5,344*b[1]/100)*z,12,b[3]?'rdf':'blf'):'')}).join('')}},
curve(F,xl,yl){const H=190,X=x=>30+x*310,Y=y=>158-Math.min(1,y)*130;return{n:3,H,f:(s,k)=>{const p=(s+k)/3,N=60;return `<path d="M30 22V158H346" class="ln"/>`+vt(340,180,xl,'end','m')+(yl?vt(30,14,yl,'start','m'):'')+F.map((f,i)=>{const pts=[];for(let j=0;j<=N*p;j++)pts.push(X(j/N)+','+Y(f[1](j/N)));const ey=Y(f[1](p)),ex=X(p),mid=Y(f[1](.5));return `<polyline points="${pts.join(' ')}" class="cv ${i?'c2':''}"/><circle r="7" class="${i?'p2':'pt'}" cx="${ex}" cy="${ey}"/>`+(p>.55?vt(Math.max(40+tw(f[0])/2,Math.min(350-tw(f[0])/2,X(.55))),mid+(i?20:-10),f[0],'middle',i?'hl b m':'hl b'):'')}).join('')}}},
lanes(L,xl){const n=4,H=L.length*40+30;return{n,H,f:(s,k)=>{const p=(s+k)/4*100;return L.map((l,i)=>{const y=6+i*40;return vt(2,y+20,l[0],'start','b')+vb(104,y,252,30,'tr')+l[1].map(g=>{const v=Math.max(0,Math.min(g[1],p-g[0]));return v>0?vb(104+g[0]*2.52,y,v*2.52,30,g[3]?'rdf':'blf')+(v>=g[1]*.98&&g[2]&&tw(g[2])<g[1]*2.52+6?vt(104+(g[0]+g[1]/2)*2.52,y+20,g[2],'middle','w'):''):''}).join('')}).join('')+`<line x1="${104+p*2.52}" y1="2" x2="${104+p*2.52}" y2="${H-24}" class="ar"/>`+vt(356,H-6,xl,'end','m')}}},
layers(L,P){const n=P.length,H=36+L.length*42+30;return{n,H,f:(s,k)=>{const [t,st,ok]=P[s],end=st<0?H-14:36+st*42+16,y=12+(end-12)*k,hit=k>.97&&st>=0;return L.map((l,i)=>vb(8,36+i*42,344,32,hit&&i==st?(ok?'bx hi':'bx rd'):36+i*42<y-10&&(st<0||i<st)?'bx hi':'bx')+vt(20,36+i*42+21,l,'start','b')).join('')+vp(356-tw(t)/2-14,y,t,hit&&!ok?'bad':'')+(st<0&&k>.97?vt(20,H-9,'passes every layer','start','m'):'')}}},
grid(R,C,f){const w=Math.min(60,250/C.length),H=30+R.length*42+4,n=R.length;return{n,H,f:(s,k)=>C.map((c,j)=>vt(100+j*(w+4)+w/2,20,c,'middle','m')).join('')+R.map((r,i)=>vt(92,30+i*42+25,r,'end','b')+C.map((_,j)=>{const v=f(i,j),x=100+j*(w+4),y=30+i*42,on=i<s||i==s&&k*C.length>j;return vb(x,y,w,38,'tr')+(on?v<0?vt(x+w/2,y+25,'x','middle','m'):`<g opacity="${.12+.88*v}">${vb(x,y,w,38,'blf')}</g>`+vt(x+w/2,y+24,Math.round(v*100),'middle',v>.45?'w':'b'):'')}).join('')).join('')}},
loop(L){const n=L.length,H=214,p=a=>[180+118*Math.sin(a),104+78*-Math.cos(a)],A=i=>i/n*6.2832;return{n:n+1,H,f:(s,k)=>{const a=A(s-1+k),q=p(s?a:0);return `<ellipse cx="180" cy="104" rx="118" ry="78" class="ln" fill="none"/>`+L.map((l,i)=>{const [x,y]=p(A(i)),w=Math.max(70,tw(l)+16),on=i==s%n&&k>.85;return vb(x-w/2,y-17,w,34,on?'bx hi':'bx')+vt(x,y+5,l,'middle','b')}).join('')+(k<.85&&s?`<circle r="8" class="pt" cx="${q[0]}" cy="${q[1]}"/>`:'')}}},
venn(L){return{n:3,H:216,f:(s,k)=>{const z=s==2?k:0,c=[[130,82],[230,82],[180+z*96,142+z*6]];return c.map((q,i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="66" class="vn ${i==2&&z>.5?'off':''}"/>`).join('')+(z<.3?`<circle cx="180" cy="102" r="${s?17:17*k}" class="rdf"/>`:'')+vt(98,58,L[0],'middle','b')+vt(262,58,L[1],'middle','b')+vt(180+z*96,186,L[2],'middle','b')+vt(z>.5?70:180,212,z>.5?'no path to steal':'overlap = theft possible','middle',z>.5?'m':'bad b')}}},
dots(n,bad,txt){const C=20,R=Math.ceil(n/C),H=R*17+8,B=new Set(Array.from({length:bad},(_,i)=>(i*Math.max(1,Math.floor(n/bad))+Math.floor(n/bad/2)+(bad<9?5:0))%n));return{n:3,H,f:(s,k)=>Array.from({length:Math.round((s+k)/3*n)},(_,i)=>`<circle cx="${16+i%C*17.2}" cy="${12+(i/C|0)*17}" r="6.5" class="${B.has(i)?'rdf':'blf'}"/>`).join('')}},
noise(){let s=11;const r=()=>(s=s*16807%2147483647)/2147483647,N=[...Array(180)].map(()=>r()),T=i=>{const x=i%18,y=i/18|0;return x>=3&&x<=14&&y>=5&&y<=8&&!(y==7&&[5,7,9].includes(x))||(x==5||x==12)&&y>1&&y<5};return{n:3,H:206,f:(q,k)=>{const a=((q+k)/3)**1.5;return N.map((v,i)=>`<rect x="${i%18*20}" y="${(i/18|0)*20+2}" width="19" height="19" rx="3" class="ik" opacity="${(a*(T(i)?1:.06)+(1-a)*v).toFixed(2)}"/>`).join('')}}}
};
function Viz(el,spec,art){const last=spec[spec.length-1],o=last&&last.constructor===Object?last:{},a=spec.slice(1,o===last?-1:undefined);const g=VK[spec[0]](...a),cap=o.c||(spec[0]=='dots'?a[2]:'');
 el.innerHTML=`<svg class="vz" viewBox="0 0 360 ${g.H}" role="img" aria-label="${VE(cap)}"></svg><div class="vf"><p>${VE(cap)}</p><button type="button" class="vr" aria-label="Replay animation"></button></div>`;
 const svg=el.firstChild,btn=el.querySelector('.vr'),lines=art?[...art.querySelectorAll('pre i')]:[],T=g.n*(o.h||spec[0]=='seq'?1500:spec[0]=='bars'?750:1150);let t=0,raf=0,prev=0,on=false,dead=false,ls=-1;
 const ez=u=>u<.5?2*u*u:1-(-2*u+2)**2/2,draw=()=>{const p=Math.min(.99999,t/T)*g.n,s=Math.floor(p),k=t>=T?1:ez(Math.min(1,(p-s)/.62));svg.innerHTML=g.f(s,k);const hs=t>=T?-2:s;if(hs!=ls){ls=hs;const h=hs<0?null:(o.h||[])[s];lines.forEach((e,i)=>e.classList.toggle('lit',!!h&&i>=h[0]&&i<=h[1]))}},
 ui=()=>{const l=on?'Pause':t>=T?'Replay':'Play';btn.textContent=l;btn.setAttribute('aria-label',l+' animation')},
 tick=n=>{if(dead||!on)return;t+=Math.min(60,n-prev);prev=n;if(t>=T){t=T;on=false;draw();ui();return}draw();raf=requestAnimationFrame(tick)},
 play=()=>{if(t>=T)t=0;on=true;ui();prev=performance.now();raf=requestAnimationFrame(tick)},pause=()=>{on=false;cancelAnimationFrame(raf);ui()};
 t=T;draw();ui();btn.onclick=()=>on?pause():play();let seen=false;const io=new IntersectionObserver(x=>{if(x[0].isIntersecting){if(!seen&&!calm()){seen=true;t=0;play()}}else if(on)pause()},{threshold:.55});io.observe(svg);stages.push(()=>{dead=true;on=false;cancelAnimationFrame(raf);io.disconnect()});
}
