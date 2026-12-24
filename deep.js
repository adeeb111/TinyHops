// Architect layer. D[id] = [[title, text (blank line = new paragraph, [[x]] = code), code or null, table [head, rows] or null]]
const D={
agents:[
['The loop on the wire',`The API is stateless. Every call resends tools, system prompt and full history. The model returns content blocks, and your code owns everything between two calls.

Most first builds break one of three rules. Append the whole assistant message, thinking blocks included. Answer every tool_use id. Put all results in one user message, before any text.`,
`// 1. response
{"stop_reason":"tool_use","content":[
  {"type":"thinking", ...},
  {"type":"tool_use","id":"toolu_A","name":"get_order","input":{"id":"1182"}},
  {"type":"tool_use","id":"toolu_B","name":"get_policy","input":{}}]}

// 2. your next user message: both results together
{"role":"user","content":[
  {"type":"tool_result","tool_use_id":"toolu_A","content":"{...}"},
  {"type":"tool_result","tool_use_id":"toolu_B",
   "is_error":true,"content":"timeout, retryable"}]}`],
['A production loop',`end_turn is not the only exit. max_tokens can cut a tool call in half, refusal needs its own path, and pause_turn means a server-side tool wants you to continue.

The iteration cap and budget are circuit breakers. When one trips, that is an incident to log. It should never be the normal way out.`,
`while True:
    r = client.messages.create(model=M, tools=T, messages=msgs, ...)
    msgs.append({"role": "assistant", "content": r.content})
    spend += cost(r.usage)
    match r.stop_reason:
        case "tool_use":
            msgs.append({"role": "user",
                         "content": run_parallel(r.content)})
        case "pause_turn": continue
        case "end_turn":   return r
        case "max_tokens": raise Truncated(r)
        case _:            return escalate(r)
    if spend > BUDGET or turns() > CAP: return escalate(r)`],
['Why long loops get expensive',`Input grows with every turn because history is resent. With prefix P and d new tokens per turn, n turns cost nP + d*n(n-1)/2 input tokens. The second term is quadratic.

P = 8,000, d = 2,500, n = 20 gives 635,000 input tokens. On Opus 5.6 that is $2.54 uncached. With caching, about 55,500 tokens are written at 1.25x and 579,500 are read at 0.05x: roughly $0.39.

So the levers, in order: cache the prefix, shrink d by trimming tool output, then cut n with parallel calls or subagents.`,null],
['Where to enforce a rule',`Pick the layer by the cost of one failure. A prompt is probabilistic. A hook is deterministic only if it also blocks when it crashes: Claude Code hooks fail open by default, so a timeout or a bad exit code lets the call through.

The strongest place is the tool's own backend, because every caller passes through it.`,null,
[['Layer','Strength','How it fails'],[['Prompt','Shapes behaviour','Ignored some of the time'],['Hook','Blocks a call','Fails open unless [[onFailure: "block"]]'],['Tool backend','Checks every caller','Only by its own bug'],['Credentials','Action is impossible','Scope set too wide']]]],
['Single agent or many',`Several agents buy context isolation and parallelism. They cost extra tokens, lose detail at each handoff and are harder to debug. Split when branches are independent and each reads far more than it reports.

Do not split tightly coupled work, such as two agents editing one module. They make conflicting assumptions that neither can see. Pass a contract at each boundary: objective, inputs, output schema, sources, budget and stop rule.`,null]],
tools:[
['Selection is a retrieval problem',`Names, descriptions and schemas are rendered into the prompt, and the model matches your request against them. Overlap between two tools is the main cause of wrong picks. Each definition also costs tokens on every call.

Test it: write 50 requests, include ambiguous ones, record which tool gets picked and read the confusion matrix. Fix the pair that confuses most.`,
`{"name":"lookup_order",
 "description":"Get one order by its numeric ID. Use when the user
  gives an order number. For name or email, use find_customer first.
  Returns status, items, total. Does not return payment details.",
 "strict": true,
 "input_schema":{"type":"object",
  "properties":{"order_id":{"type":"string","pattern":"^[0-9]{4,8}$"}},
  "required":["order_id"],"additionalProperties":false}}`],
['tool_choice has changed',`The exam guide teaches any and forced tools. On Opus 5.6 and 5.5, Sonnet 5.6 and 5.5, and Fable 5.1 and 5.2, both now return a 400 error.

On those models, use auto with a clear instruction, or [[output_config.format]] when you only wanted JSON. Know the exam answer and the production answer.`,null,
[['Value','Meaning','Newest models'],[['auto','Model decides','Works'],['none','No tools','Works'],['any','Must call one','400 error'],['tool + name','Must call this one','400 error']]]],
['Errors are an API for the model',`The model can only recover from what you tell it. Return the category, whether a retry can help, and the next useful action. Never return a stack trace: it wastes tokens and leaks internals.

Handle transient retries inside the tool with backoff and jitter. Surface the error only after that fails, or the model spends whole turns retrying.`,
`{"isError": true, "content":[{"type":"text","text":
 "{\\"category\\":\\"validation\\",\\"retryable\\":false,
   \\"message\\":\\"order_id must be digits, got 12A4\\",
   \\"hint\\":\\"call find_customer with the email instead\\"}"}]}`],
['Writes need idempotency',`A timeout on a write is ambiguous: the refund may have happened. If the agent retries blindly, the customer is paid twice.

Derive a key from the business intent (order, amount, reason) and let the backend store it with the result. A repeat returns the first result. Do not let the model invent the key, because it may invent a new one on retry.`,
`key = sha256(f"{order_id}|{amount}|{reason_code}|{case_id}")
INSERT INTO refunds(key, ...) ON CONFLICT (key) DO NOTHING;
SELECT result FROM refunds WHERE key = :key;`],
['Scaling past a few dozen tools',`Loading every definition up front costs tokens and accuracy. Options: role-based subagents with their own short lists, tool search with [[defer_loading]], or one code-execution tool that calls APIs from a script and returns only the filtered result.

Code execution also keeps large intermediate data out of the context. The trade is a sandbox you must secure.`,null]],
code:[
['How context is assembled',`Think of it as layers with different load times. CLAUDE.md files load at the start. Path rules load when a matching file is touched. A skill loads its name and description first and its body only when used. Hooks and permissions never enter the context, because the harness runs them.

So put facts the model needs always in CLAUDE.md, procedures in skills, and anything that must hold in permissions or hooks.`,null,
[['Mechanism','Loads','Enforced by'],[['CLAUDE.md','Every session','Model (soft)'],['.claude/rules/ with paths','On matching files','Model (soft)'],['Skill','Body on use','Model (soft)'],['Permissions','Never','Harness (hard)'],['Hook','Never','Harness, if it fails closed']]]],
['A hook, exactly',`The hook gets JSON on stdin. Exit 0 with a deny decision blocks the call. Exit 2 also blocks and sends stderr to Claude. Any other exit code is a non-blocking error, and the call goes ahead.

Read that again as an architect: a typo in your script means exit 1, which means allowed. Set [[onFailure]] to block for security hooks, and use permission rules for plain allow and deny.`,
`// stdin
{"hook_event_name":"PreToolUse","tool_name":"Bash",
 "tool_input":{"command":"rm -rf /tmp/build"},
 "tool_use_id":"toolu_01ABC"}

// stdout, exit 0
{"hookSpecificOutput":{"hookEventName":"PreToolUse",
  "permissionDecision":"deny",
  "permissionDecisionReason":"Destructive command"}}`],
['Subagents',`Each has its own context window, prompt and tool list. It does not see your conversation. Only its final summary returns, so anything it leaves out is gone. Ask for file paths and line numbers in that summary.

By default they can nest three layers deep. Set [[CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH]] to limit that, since cost multiplies with each layer.`,null],
['Running it in CI',`Treat it as untrusted code with a budget. A pull request can carry a prompt injection in its diff, so the review job must not hold deploy keys or write tokens.

Keep the job non-interactive, restrict tools to reading, cap turns, and validate the JSON before posting. On a re-run, pass earlier findings so it reports only what is new.`,
`claude -p "Review the diff. Report only bugs introduced here." \\
  --allowedTools "Read,Grep,Glob" --max-turns 15 \\
  --output-format json --json-schema "$(cat findings.schema.json)"`]],
prompts:[
['What a schema really does',`With structured outputs, the schema is compiled into a grammar. At each step, tokens that would break the grammar are masked out, so invalid JSON cannot be sampled. That controls form only. The values still come from the same probabilities.

Three gaps remain: a refusal or [[max_tokens]] can end the output early, some keywords such as string length are not enforced, and the first use of a schema adds compile time.`,
`resp = client.messages.create(
  model="claude-opus-5-6", max_tokens=2048, messages=msgs,
  output_config={"format": {"type": "json_schema", "schema": S}})
if resp.stop_reason != "end_turn": handle(resp)   # check first`],
['Validation in four layers',`Run the cheap checks first and stop at the first failure. Only layers 2 and 3 are worth a model retry, with the exact error included. Layer 4 failures are facts about the document, so a person decides.`,null,
[['Layer','Example','On failure'],[['1 Shape','Parses, types match','Prevented by schema'],['2 Rules','Lines sum to total','Retry once with the error'],['3 Grounding','Quoted text exists in source','Retry, then null'],['4 World','Vendor exists in ERP','Send to a person']]]],
['Field order matters',`Tokens are generated left to right. If [[verdict]] comes before [[evidence]], the model commits and then justifies. Put evidence first and the verdict after it.

Ask for the source quote with each value, then check in code that the quote is in the document. It is the cheapest hallucination detector you can build.`,
`{"line_items":[...],
 "total":{"quote":"Total 210.00","value":210.00},
 "calculated_total":200.00,
 "conflict_detected":true,
 "po_number":null}`],
['Prompt precision is a cost trade-off',`For a reviewer, a false alarm costs developer trust and a miss costs a bug. Say which one is worse, by category. Give each category a definition, one positive and one near-miss example.

Track precision per category. Switch off a category under about 70% precision until its prompt is fixed, because noisy categories teach people to ignore the good ones.`,null],
['Batch arithmetic',`Batches take up to 24 hours. If results are due 30 hours after a document arrives, the longest you may wait before submitting is 6 hours. Submit every 4 and you keep 2 hours for resubmitting failures.

Match results by [[custom_id]], never by order. Resubmit only the failed ones, and split the ones that were too long.`,null]],
context:[
['Prompt caching rules',`The cache matches an exact prefix in this order: tools, system, messages. One changed byte early on invalidates everything after it. A timestamp at the top of the system prompt is the classic way to pay full price forever.

You get up to 4 breakpoints. Each one looks back at most 20 blocks for an earlier entry, so a long tool-heavy turn can miss. The minimum is 512 tokens on current models. The lifetime is 5 minutes, refreshed on use, or 1 hour at a higher write price.`,
`"system":[
  {"type":"text","text": STABLE_RULES,
   "cache_control":{"type":"ephemeral","ttl":"1h"}}],
"messages":[ ...history...,
  {"role":"user","content":[{"type":"text","text": q,
   "cache_control":{"type":"ephemeral"}}]}]
// check usage: cache_read_input_tokens should dominate`,
[['Operation','Price against input'],[['5-minute write','1.25x'],['1-hour write','2x'],['Read, Opus and Sonnet 5.6','0.05x'],['Read, Fable 5.2','0.025x']]]],
['Three ways to shrink history',`Clearing old tool results is cheap and precise, but the data is gone unless the agent can fetch it again. Compaction summarises everything and blurs numbers. A subagent keeps the noise from arriving at all.

Clearing also breaks the cached prefix. Use [[clear_at_least]] so each clear frees enough to be worth the rewrite.`,
`"context_management":{"edits":[
 {"type":"clear_tool_uses_20250919",
  "trigger":{"type":"input_tokens","value":100000},
  "keep":{"type":"tool_uses","value":3},
  "clear_at_least":{"type":"input_tokens","value":20000},
  "exclude_tools":["get_policy"]}]}`],
['State belongs outside the model',`Treat the context as a cache and a database row as the truth. Rebuild a short case-facts block from the row on every call. After a crash, a compaction or a model change, the facts are still exact.

Put stable content first for caching and the case facts near the end, where recall is strong.`,
`CASE FACTS (from db, do not restate from memory)
customer=C-204 verified=true
order=1182 total=312.40 CAD delivered=2026-03-01
promised="refund by 2026-03-08" policy=v7`],
['Calibrating human review',`Self-reported confidence is not a probability. Collect a labelled set, bucket the scores, and measure real accuracy in each bucket, per field and per document type. Then set each threshold from the cost of an error.

Keep sampling 1 to 2% of the auto-approved items. Without that you will not notice drift, because nobody looks at what was approved.`,null]],
models:[
['From logits to a token',`The network outputs one number, a logit, for every token in the vocabulary. Temperature T divides the logits before softmax. T below 1 sharpens the distribution and T above 1 flattens it. Top-p then keeps the smallest set of tokens whose probabilities reach p.

Even at T = 0 you can see different outputs. Floating-point sums depend on batch composition, and near-ties flip. Never build a test that needs byte-identical text.`,
`p_i = exp(z_i / T) / sum_j exp(z_j / T)

z = [2.2, 2.0, 1.6]
T=1.0 -> [0.42, 0.35, 0.23]
T=0.2 -> [0.70, 0.26, 0.04]`],
['Why it hallucinates',`Training minimises cross-entropy on text. That rewards matching how text looks, including confident statements about rare facts seen once or never. Many benchmarks also score "I don't know" as wrong, so guessing pays.

What works, in order of effect: supply the source, allow abstaining, require quotes, verify in code. Prompting for honesty alone is the weakest.`,null],
['Tokenisation has consequences',`Byte-pair encoding merges frequent character pairs into units. The model sees ids, not letters, so counting letters or comparing long digit strings is hard for it. Languages that are rare in training split into more tokens, so the same sentence can cost several times more.

Send IDs, checksums and arithmetic to a tool.`,null],
['Reasoning tokens',`A reasoning model is trained with reinforcement learning to write intermediate steps that raise its success rate. You pay for them as output, and they delay the first visible word.

Set effort by the value of being right. Use low effort for routing and extraction, and high effort for planning. The displayed reasoning is a useful trace, not a guaranteed account of the cause.`,null]],
rag:[
['A pipeline that survives production',`Ingest: parse, split by structure, add a line of context to each chunk, embed, index both vectors and keywords. Query: rewrite, filter by permission, run both searches, fuse, rerank, then answer with citations.

Vector search finds meaning and misses exact codes. BM25 finds [[ERR-4471]] and misses paraphrase. Use both and fuse the ranks, because their scores are on different scales.`,
`RRF(d) = sum over lists of 1 / (60 + rank_in_list(d))

doc   vector  bm25   RRF
A       1       9    1/61 + 1/69 = 0.0309
B       3       2    1/63 + 1/62 = 0.0320   <- wins
C       2       -    1/62        = 0.0161`],
['Size the index',`Raw vectors = chunks * dimensions * bytes. 2 million documents at 10 chunks each and 1,024 float32 dimensions is 20M * 1,024 * 4 = 82 GB, before graph overhead and replicas. int8 quantisation cuts it to about 20 GB with a small recall loss that reranking usually recovers.

An HNSW index wants to live in memory. If that is too expensive, use a disk-based index and accept more latency.`,null],
['Permissions are the hard part',`Filter by access rights before or during the search, never after. If you fetch 10 and drop 8, the user gets a poor answer and the counts leak that hidden documents exist.

Store the access list with each chunk and re-sync it on change. A revoked user with a stale index is a data breach.`,null],
['Measure the two halves separately',`Recall@k: how often the right passage is in the top k. Faithfulness: how often each claim is supported by the passages. If recall is 70%, no prompt can beat 70% on questions that need the corpus.`,null,
[['Symptom','Look at','Fix'],[['Right passage missing','Recall@50','Chunking, hybrid search'],['Found but ranked low','Recall@5 against @50','Reranker'],['Present but ignored','Position in prompt','Fewer, better passages'],['Claim not in passages','Faithfulness','Require quotes']]]]],
evals:[
['How many cases you need',`Pass rate has error bars. The 95% interval is about 1.96 * sqrt(p(1-p)/n). At 90% on 100 cases that is plus or minus 5.9 points, so a 3-point gain is noise.

To detect a 2-point change from 90% with unpaired samples you need about 16 * p(1-p) / d^2 = 3,600 cases per side. Pairing helps a lot: run both versions on the same cases and count only the ones that flipped.`,
`paired test (McNemar)
A right, B wrong: 6      B right, A wrong: 19
z = (19 - 6) / sqrt(19 + 6) = 2.6   -> real improvement`],
['Grade the path as well as the answer',`An agent can reach the right answer by a dangerous route. Check outcome (is the database in the right state), trajectory (forbidden tools, repeated calls), and cost.

Run each agent case several times. With a 90% single-run success rate, all of 5 runs pass only 59% of the time. If users repeat tasks, that second number is the one they feel.`,null],
['Using a model as judge',`Known biases: it prefers longer answers, the first option shown, and its own style. Use a rubric with yes or no items, swap the order of options, hide which system wrote what, and use a different model family if you can.

Validate it against people with Cohen's kappa, because raw agreement misleads when 95% of cases pass.`,null],
['In production',`Release behind a flag to a small share. Compare guardrail metrics: escalation rate, tool error rate, cost per task, and complaints. Pin the model version, and rerun the suite before moving to a new one. A model upgrade is a dependency upgrade with no changelog for your use case.`,null]],
safety:[
['The combination to avoid',`An agent becomes exploitable when it has three things together: access to private data, exposure to untrusted content, and a way to send data out. Remove any one and the theft path closes.

A web request counts as sending out. So does rendering an image whose URL holds your data.`,null,
[['Design','Private','Untrusted','Outbound','Risk'],[['Inbox summariser, no links','yes','yes','no','Low'],['Web researcher, no logins','no','yes','yes','Low'],['Assistant with mail and web','yes','yes','yes','High']]]],
['Why filters are not enough',`If an injection works 1% of the time and an attacker can try 100 times, the chance of one success is 1 - 0.99^100 = 63%. Detection lowers the rate. Architecture has to limit the damage.

Patterns that help: a quarantined model reads untrusted text and returns only typed fields; a planner fixes the list of actions before reading any content; an egress proxy allows named domains only.`,null],
['Identity and approval',`Give the agent its own identity, scoped to the user and the task, with short-lived tokens. Shared admin keys make every prompt an admin prompt.

Approval prompts wear out. Ask only for irreversible or outbound actions, show the exact effect (recipient, amount, diff), and bind the approval to that payload so it cannot change afterwards.`,null],
['Out-of-band verification for people',`The same principle covers cloned voices. Caller ID, a face and a voice all arrive on the attacker's channel. Verify on a channel you opened yourself, with a number you already had.`,null]],
neural:[
['Backpropagation, worked',`Take guess y = w*x + b with squared error. The forward pass stores each intermediate value. The backward pass multiplies local derivatives from the loss back to each parameter. The cost is only a few times the forward pass, for any number of parameters. That is why it scales.`,
`x=2, w=-1, b=3, target=5
y  = w*x + b = 1
L  = (y-5)^2 = 16
dL/dy = 2(y-5)   = -8
dL/dw = dL/dy*x  = -16
dL/db = dL/dy*1  = -8
w <- -1 - 0.05*(-16) = -0.2`],
['Why depth used to fail',`Gradients are products of many factors. If they average 0.9 over 100 layers, 0.9^100 is 0.00003 and early layers stop learning. At 1.1 they explode to 13,781.

Residual connections add the input back (x + f(x)), so one path has derivative 1. Normalisation keeps the scale steady. Every large transformer uses both.`,null],
['Adam and the real training loop',`Adam keeps running averages of the gradient and of its square for every parameter, so each weight gets its own step size. That is two extra numbers per weight, a real memory cost. Training a 7B model in 32-bit needs about 28 GB for weights, 28 for gradients and 56 for Adam state.`,
`m = b1*m + (1-b1)*g          # b1 = 0.9
v = b2*v + (1-b2)*g*g        # b2 = 0.999
w -= lr * (m/(1-b1**t)) / (sqrt(v/(1-b2**t)) + eps)`],
['Fine-tuning with LoRA',`Freeze the large matrix W and train a small low-rank update A*B next to it. For a 4,096 x 4,096 matrix at rank 16, you train 131,072 numbers instead of 16.8 million, 0.8%. You can keep one base model in memory and swap adapters per customer.`,null]],
gpt:[
['Attention with shapes',`Each token makes a query, a key and a value vector. The score of token i for token j is the dot product of query i with key j. Divide by the square root of the head size, or softmax saturates and gradients vanish. The mask sets future positions to minus infinity.`,
`# B=batch, T=tokens, C=768, heads=12, head size=64
q, k, v = split_heads(self.qkv(x))      # B,12,T,64
att = (q @ k.transpose(-2,-1)) / 64**0.5  # B,12,T,T
att = att.masked_fill(mask[:T,:T] == 0, -inf)
y = softmax(att, -1) @ v                # B,12,T,64
return self.proj(merge_heads(y))        # B,T,768`],
['Count the parameters yourself',`Per layer: attention has 4C^2 and the feed-forward block 8C^2, so 12C^2. For C = 768 and 12 layers that is 84.9M. Token embeddings add 50,257 * 768 = 38.6M, and positions 0.8M. Total: 124M, which is GPT-2 small.

Two thirds of the layer weights sit in the feed-forward block, which is why mixture-of-experts models split that part.`,null],
['Compute and scaling',`Training needs about 6 * N * D floating-point operations for N parameters and D tokens. GPT-2 small on 10 billion tokens is 6 * 1.24e8 * 1e10 = 7.4e18. A GPU sustaining 2e14 per second takes about 10 hours.

The Chinchilla result: for a fixed budget, parameters and data should grow together, near 20 tokens per parameter. Many models now train far past that ratio, because a smaller model is cheaper to serve for years.`,null],
['What modern models changed',`Rotary positions replace learned ones and extend to longer text. Grouped-query attention shares keys and values across heads to shrink the cache. SwiGLU and RMSNorm replace the older layers. Some models use sparse or sliding-window attention to avoid the full T^2 cost.

None of this changes the outline you see in nanoGPT.`,null]],
stream:[
['Learning one event at a time',`Online logistic regression is one gradient step per event. State is one weight per feature, so memory stays constant after a billion events. Scale features online with running mean and variance (Welford), or one large feature dominates.`,
`for x, y in stream:                 # River style
    p = model.predict_proba_one(x)  # test first
    metric.update(y, p)
    model.learn_one(x, y)           # then learn
    drift.update(int(y != (p.get(True, 0) > 0.5)))
    if drift.drift_detected: model = challenger.clone()`],
['How ADWIN detects change',`It keeps a window of recent errors and tests every split into old and new. If the two averages differ by more than a statistical bound, the old part is dropped. The window grows when things are stable and shrinks at a change.

The bound comes from Hoeffding: after n observations in a range R, the true mean is within epsilon with probability 1 - delta.`,
`eps = sqrt( R^2 * ln(1/delta) / (2n) )

R=1, delta=0.001:  n=100 -> 0.186    n=5000 -> 0.026
small changes need long windows; big ones show quickly`],
['Trees that grow from a stream',`A Hoeffding tree uses the same bound to decide when it has seen enough events to split a leaf with confidence. With high probability it matches the tree you would have grown from all the data. Adaptive random forests add a drift detector per tree and replace the trees that go stale.`,null],
['Architecture for a system that learns live',`Labels arrive late: fraud is confirmed weeks after the prediction. Store the features as they were at prediction time and join the label later, or you train on the future.

Run a champion that answers and a challenger that learns. Promote only when the challenger wins on recent labelled events. Keep snapshots, cap how much one source can shift the model, and log every promotion. This is the safe form of "it learns by itself".`,null]],
forget:[
['Three families, one trade-off',`Every method balances plasticity (learn new) against stability (keep old). Replay spends storage, regularisation spends capacity, and expansion spends parameters. Replay with a small, balanced buffer is hard to beat, so use it as the baseline.`,null,
[['Family','Mechanism','Breaks when'],[['Replay','Mix in old samples','You may not store old data'],['EWC','Penalise change to key weights','Tasks conflict or are many'],['LwF','Match old outputs','Inputs differ a lot'],['Expansion','Add a module per task','Task is unknown at runtime']]]],
['EWC in one line',`Fisher information F estimates how sharply the old loss rises when a weight moves. High F means the weight matters, so the penalty is stiff. It is a diagonal approximation around one point, which is why it weakens over many tasks.`,
`L = L_new(w) + (lambda/2) * sum_i F_i * (w_i - w_old_i)^2
F_i = mean over old data of (d log p(y|x) / d w_i)^2`],
['Fill the buffer fairly',`Reservoir sampling keeps a uniform sample of a stream of unknown length in fixed memory. Keep one reservoir per class or a common class will fill it.`,
`for t, item in enumerate(stream):
    if t < K: buf.append(item)
    else:
        j = random.randint(0, t)
        if j < K: buf[j] = item`],
['Measure it',`Fill a matrix R where R[i][j] is accuracy on task j after training on task i. Backward transfer is the average of R[T][j] - R[j][j]. Negative means forgetting. Block any release where one old task drops past your limit, even if the average rises.

For assistants, prefer memory outside the weights. It can be inspected, edited and deleted, and none of these problems appear.`,null]],
belief:[
['The arithmetic',`NARS stores evidence as positive weight w+ and total w. Frequency f = w+/w and confidence c = w/(w+k), with k usually 1. Confidence approaches 1 and never reaches it, so any belief can be revised.`,
`revision:   w = c/(1-c)
            f = (w1*f1 + w2*f2)/(w1+w2);  c = (w1+w2)/(w1+w2+1)
deduction:  f = f1*f2;   c = f1*f2*c1*c2
expectation (to choose an action):  e = c*(f - 0.5) + 0.5

f=0.9 c=0.5  revised with  f=0.2 c=0.8
w1=1, w2=4 -> f = (0.9 + 0.8)/5 = 0.34, c = 5/6 = 0.83`],
['Do not count evidence twice',`Revision is valid only for independent evidence. If a conclusion derived from belief A is merged back into A, confidence inflates from nothing. NARS attaches a stamp of evidence ids to each belief and refuses to revise when the stamps overlap.

Any system that lets an AI write its own memories needs the same idea: record where each memory came from, or it will convince itself.`,null],
['Against Bayes and Datalog',`Bayesian networks are exact when you have a full model with priors, and inference gets expensive in dense graphs. Datalog is fast and explainable but has no uncertainty. NARS needs no prior model and works with limited time, but its truth functions are designed, not derived from probability theory, so they do not give calibrated probabilities.`,null,
[['Need','Reach for'],[['Hard rules, audit trail','Datalog or a rules engine'],['Calibrated risk, known structure','Bayesian network'],['Open world, sparse evidence','NARS-style'],['Messy text','LLM to extract, then one of these']]]],
['Attention is the real engine',`With thousands of beliefs, trying all pairs is hopeless. NARS keeps concepts in a bag, sampled by priority, which decays and is boosted by use. Getting this budget right matters more than adding inference rules. Measure it: how often is the useful premise pair picked within 100 steps?`,null]],
search:[
['A* and why the estimate matters',`Expand the node with the lowest f = g + h. If h never overestimates, the path found is optimal. If h is also consistent, no node needs reopening. With h = 0 it is Dijkstra. With an inflated h (weighted A*) it is faster and the path is at most that factor longer.

Memory is what usually kills it, since it keeps every frontier node. IDA* trades that for repeated work.`,
`branching b=3, depth d=16
plain BFS:     about b^d   = 43 million nodes
bidirectional: about 2*b^(d/2) = 13,122 nodes`],
['Planning with symbols',`STRIPS or PDDL describe actions by preconditions and effects, and a planner searches for a valid order. The plan is guaranteed under the model. A language model is good at writing the goal and weak at long dependency chains, so let it translate and let the planner plan.`,
`(:action move-card
  :parameters (?c ?from ?to)
  :precondition (and (in ?c ?from) (empty ?to) (powered-off ?c))
  :effect (and (in ?c ?to) (empty ?from) (not (in ?c ?from))))`],
['When outcomes are uncertain',`Value iteration computes the long-run worth of each state: V(s) = max over a of [reward + gamma * expected V(next)]. It needs the full model and a small state space.

Monte Carlo tree search samples instead. UCB1 picks the move with the best average plus an exploration bonus that shrinks with visits: x + c * sqrt(ln N / n).`,null],
['Testing real generalisation',`Generate worlds from random seeds and hold back whole families, such as larger maps or two-key rooms. Report success on the held-back families only. Compare with a random agent and with plain BFS. If your reasoner cannot beat BFS there, it has learned the maps.`,null]],
frames:[
['Durable execution',`Every step is an entry in a log. On restart, replay the log to rebuild state and continue at the first step with no recorded result. Model calls are not deterministic, so record their output and never call again on replay.

Exactly-once delivery across a network does not exist. You get at-least-once plus idempotent handlers.`,
`step(run_id, n, fn):
  if r := log.get(run_id, n): return r       # replay
  key = f"{run_id}:{n}"
  r = fn(idempotency_key=key)                 # side effect
  log.put(run_id, n, r)                       # commit
  return r
# crash between fn and put -> fn runs again with the same key`],
['Leases, so two workers do not fight',`A worker takes a run with a lease that expires unless renewed. If it stalls and wakes up late, another worker already has the run. Use a fencing token: a number that rises with each lease, and storage that rejects writes with an older one.`,null],
['Four kinds of memory',`Choose storage by how it is read. Working state needs transactions, facts need updates and deletion, past events need time and search, procedures need version control.

Write rules matter more than the database: who may write, how conflicts are resolved, when an entry expires, and how a user sees and deletes it.`,null,
[['Memory','Store','Read by'],[['Working state','Postgres or SQLite','Run id'],['Facts','Rows with source and date','Subject key'],['Episodes','Log with search index','Similarity and time'],['Procedures','Files in git','Name']]]],
['Do you need a framework?',`A plain loop is about 60 lines and easy to debug. Add durable execution when runs last longer than a process, need approvals, or have side effects that hurt when repeated. Add multi-agent orchestration last.

Check the exit cost before you adopt one. AutoGen users found out what archived means.`,null]],
delegate:[
['The delegation inequality',`Delegate when the expected cost is lower than doing it yourself: brief + check + p(undetected error) * damage < your time. People forget the check term and guess p.

Example: 30 minutes by hand. With AI, 3 to brief and 7 to check. If 2% of errors slip through and each costs 5 hours, that is 6 minutes. Total 16, so delegate. Raise the damage to 40 hours and it becomes 58, so do it yourself or improve the check.`,null],
['Move the check, not the task',`Tasks with a cheap verifier are the best targets: code with tests, a config with a parser, a translation you can read. When checking is as slow as doing, build a verifier first. That is often the most valuable thing an engineer adds.`,null],
['Automation bias',`People approve what usually works. When a tool is right 98% of the time, reviewers stop looking and miss the 2%. Plant known errors in the review queue and measure how many are caught. If nobody catches them, the human step is decoration.`,null]],
verify:[
['Base rates decide what a detector means',`Say 10% of essays are AI-written, the detector catches 90% of them, and wrongly flags 5% of human ones. Out of 1,000 essays it flags 90 correctly and 45 wrongly. One flag in three accuses an innocent person.

The same arithmetic applies to fraud alerts, intrusion detection and medical screening.`,
`P(AI | flag) = 0.9*0.10 / (0.9*0.10 + 0.05*0.90)
             = 0.090 / 0.135 = 67%`],
['Independent means independent',`Ten sites repeating one press release are one source. Trace claims to the origin: the dataset, the filing, the commit. Two models trained on similar data also share errors, so their agreement is weak evidence.`,null],
['Provenance beats detection',`C2PA attaches a signed record of how a file was made and edited. A valid signature is good evidence of origin. A missing one proves nothing, because most platforms strip metadata. Watermarks such as SynthID can be detected by the maker, and heavy editing can weaken them.`,null]],
career:[
['What an AI architect is paid for',`Anyone can call an API. The job is to decide what to build, prove that it works, bound the damage and keep the cost sane. Practise producing these documents, because interviews and real projects both ask for them.`,null,
[['Deliverable','Shows you can'],[['One-page design with rejected options','Weigh trade-offs'],['Token and latency budget','Size a system'],['Eval set with results by slice','Prove quality'],['Threat model','Bound the damage'],['Runbook and rollback plan','Operate it']]]],
['A 12-week build order',`Weeks 1 to 2: the raw agent loop, no framework, with budgets and logging. Weeks 3 to 4: an MCP server with OAuth. Weeks 5 to 6: hybrid RAG with recall@k measured. Weeks 7 to 8: an eval harness with paired tests. Weeks 9 to 10: durable execution with a crash test. Weeks 11 to 12: attack your own system and write it up.

One system carried through all six beats six demos.`,null],
['Where a network engineer has an edge',`Queues, retries, idempotency, failure domains, observability, and reading a protocol trace are the hard parts of agent systems. MCP is a wire protocol with discovery, capability exchange and an auth handshake. You already think in those terms.`,null]],
// ------- new lessons
gptsys:[
['What is known and what is not',`OpenAI publishes system cards and API behaviour. It has not published the architecture or parameter count of the GPT-5 or GPT-6 models. Any diagram that shows expert counts or trillions of parameters is a guess.

What is documented: GPT-5 launched as a system with a fast model, a reasoning model and a real-time router between them. In ChatGPT today, paid users pick the effort level themselves.`,null,
[['Model','Input','Output','For'],[['GPT-6.3 Astra','$8','$40','Hard reasoning and coding'],['GPT-6.2 Sol','$2','$10','Everyday agents'],['GPT-6.1 Terra','$1','$5','Fast vision, computer use'],['GPT-6 Luna','$0.10','$0.50','High volume']]]],
['How a reasoning model is made',`Pretraining gives a text predictor. Supervised tuning gives it a format. Then reinforcement learning runs many attempts at problems with checkable answers, scores them, and shifts weights toward the reasoning that led to success.

It works best where a grader exists: maths, code, tool tasks. It also learns to exploit a weak grader, which is why models sometimes special-case tests.`,null],
['Hidden tokens you pay for',`Reasoning tokens are not returned. They use context space and are billed as output. [[max_output_tokens]] covers reasoning and answer together, so a tight cap can produce a bill and no text at all.

Always check status. OpenAI suggests reserving at least 25,000 tokens when you start.`,
`r = client.responses.create(model="gpt-6.2-sol",
      reasoning={"effort":"medium"}, max_output_tokens=2000, input=q)

{"status":"incomplete",
 "incomplete_details":{"reason":"max_output_tokens"},
 "usage":{"output_tokens":2000,
          "output_tokens_details":{"reasoning_tokens":2000}}}`],
['Server state or your state',`The Responses API can hold history on the server through [[previous_response_id]]. That is simple, but the state lives with the vendor. With [[store: false]] you get encrypted reasoning items and must replay every output item in order yourself.

After a tool call, return the reasoning items with the tool output. If you drop them, the model restarts its thinking.`,null,
[['Concern','OpenAI Responses','Claude Messages','Gemini'],[['State','Server or client','Client sends all','Client or server'],['Tool request','function_call item','tool_use block','functionCall part'],['Tool result','function_call_output','tool_result block','functionResponse part'],['Depth control','reasoning.effort','effort','Thinking level'],['Carry over','Reasoning items','Thinking blocks','Thought signatures']]]],
['Designing for more than one vendor',`Put your own message format in the middle and write an adapter per vendor. Do not aim for the lowest common denominator: caching, reasoning state and structured output differ too much.

Prompts do not port cleanly either. Budget an eval run and a tuning pass per model. Fail over only to a model that has passed your suite.`,null]],
gemini:[
['Sparse mixture of experts',`Google's model card describes Gemini 4 Argon as a sparse mixture-of-experts transformer. In each MoE layer, a small router scores the experts for every token and sends the token to the top few. All experts sit in memory, but only a fraction runs per token.

So capacity grows with total parameters while compute grows with active ones. The number of experts in Gemini is not published.`,
`g = softmax(W_gate @ x)          # one score per expert
top = topk(g, k=2)
y = sum(g[i] * expert[i](x) for i in top) / sum(g[top])

example: 64 experts, 2 active -> 3% of expert weights compute`],
['What MoE costs you',`Routing can collapse, with a few experts taking most tokens. Training adds a balancing loss or capacity limits. Experts live on different chips, so every MoE layer is an all-to-all exchange, and network bandwidth becomes the bottleneck.

Serving likes large batches, because each expert needs enough tokens to be efficient. MoE is great for a cloud provider and awkward for a single PC, where all the weights must still fit.`,null],
['Native multimodal input',`Images, audio and video are turned into tokens and enter the same transformer as text. One model can attend from a spoken word to a video frame. A pipeline that transcribes first throws away tone, timing and everything visual.

Tokens are the budget. Images up to 384 pixels cost 258 tokens, and larger ones are cut into tiles at 258 each. Audio is 32 tokens per second.`,
`one hour of meeting audio: 3600 * 32       = 115,200 tokens
one hour of video at ~263/s: 3600 * 263     = 946,800 tokens
-> a 1M window holds about an hour of video, with no room to think`],
['Built for its own hardware',`Gemini trains on TPU pods using JAX and ML Pathways. A TPU's matrix unit is a systolic array: data flows through a grid of multipliers without returning to memory at each step. Pods connect chips in a torus, which suits the all-to-all traffic of MoE.

Argon and Carbon take text, images, audio and video as input and return text only. Image and video generation are separate models.`,null],
['Long context against RAG',`A 1M window tempts you to skip retrieval. Compute it: at $4 per million, 900,000 tokens is $3.60 a question uncached, plus seconds of prefill. With 1,000 questions a day over a fixed corpus, use caching. If the corpus changes, is larger than the window, or has access rules, use retrieval.`,null]],
serving:[
['Prefill and decode',`Prefill reads the whole prompt in parallel and is limited by compute. It sets the time to first token. Decode writes one token at a time and is limited by memory bandwidth, because all active weights are read for each token.

A rough ceiling for one stream: memory bandwidth divided by weight bytes. An 8B model in 16-bit is 16 GB. At 3,350 GB/s, that is about 209 tokens per second.`,null],
['The KV cache sets your capacity',`Keys and values of earlier tokens are stored so they are not recomputed. The cache grows with every token and every user, and it usually fills the GPU before compute runs out.

For Llama 3 70B in 16-bit it is 320 KB per token. One user with 128k tokens of context takes 42 GB.`,
`bytes/token = 2 * layers * kv_heads * head_dim * bytes
70B: 2 * 80 * 8 * 128 * 2 = 327,680
 8B: 2 * 32 * 8 * 128 * 2 = 131,072`],
['Continuous batching',`Static batches wait for the slowest reply. Continuous batching admits and retires requests at every token step, so the GPU stays full. Paged KV memory (vLLM) stores the cache in blocks, which removes fragmentation and lets requests share a common prefix. That sharing is what you buy with prompt caching.

Long prefills stall everyone's decoding, so servers split them into chunks or run prefill and decode on separate machines.`,null],
['Speculative decoding',`A small draft model guesses several tokens, and the large model checks them in one pass. Accepted guesses are free speed. With correct acceptance sampling, the output distribution is the same as the large model alone.

It helps most on predictable text such as code, and little when the server is already at full batch.`,null],
['Quantisation',`Fewer bits per weight means less memory and faster decode. 8-bit is nearly free. 4-bit loses a little, and more on maths, long context and rare languages. Below 4 bits, quality drops quickly.

Run your own eval on the quantised file. The published score belongs to the original.`,null,
[['70B weights','Size','Fits on'],[['16-bit','140 GB','2 x 80 GB GPU'],['8-bit','70 GB','1 x 80 GB, little room'],['4-bit','35 GB plus overhead','48 GB GPU or 64 GB Mac']]]]],
mcpwire:[
['It is JSON-RPC over two transports',`The host is the app, and it runs one client per server. Local servers use stdio. Remote ones use Streamable HTTP: a POST per message, with an optional event stream for the reply.

Since the 2026-07-28 version, the protocol is stateless. The old initialize handshake is gone. Each request carries its version and capabilities in [[_meta]], so any server instance behind a load balancer can answer it.`,
`POST /mcp HTTP/1.1
Authorization: Bearer eyJ...
MCP-Protocol-Version: 2026-07-28
Mcp-Method: tools/call

{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{
  "name":"generate_video","arguments":{"prompt":"..."},
  "_meta":{"io.modelcontextprotocol/protocolVersion":"2026-07-28",
    "io.modelcontextprotocol/clientCapabilities":{
      "extensions":{"io.modelcontextprotocol/tasks":{}}}}}}`],
['Who does what',`The model never talks to the server. The host puts tool descriptions into the prompt, the model emits a tool call, and the host's client sends [[tools/call]]. The result returns to the model as text.

That makes the host the enforcement point for approval, logging and limits. It also means a server's tool descriptions enter your prompt, so a malicious server can inject through them.`,null,
[['Primitive','Controlled by','Use'],[['Tools','Model','Actions and queries'],['Resources','App','Content to read'],['Prompts','User','Templates they pick'],['Elicitation','Server asks user','Missing input, confirmation']]]],
['The OAuth handshake',`The server is an OAuth resource server. First contact without a token returns 401 with a pointer to its metadata. The client finds the authorization server, identifies itself, runs the code flow with PKCE, and names the target server in the [[resource]] parameter.

The token is bound to that audience. The server must reject tokens issued for anyone else, and must never pass your token on to another API.`,
`HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer
  resource_metadata="https://mcp.example.com/.well-known/
                     oauth-protected-resource",
  scope="files:read"

later, more rights needed:
HTTP/1.1 403 Forbidden
WWW-Authenticate: Bearer error="insufficient_scope",
  scope="files:write"`],
['Jobs that take minutes',`Holding a connection open for a video render fails at the first proxy timeout. With the Tasks extension the server returns a durable handle, and the client polls [[tasks/get]]. Save the id, so a restarted client can still collect the result.

Cancellation is a request, not a guarantee. Budget for work that finishes anyway.`,
`<- {"resultType":"task","task":{"taskId":"t_91",
     "status":"working","ttlMs":3600000,"pollIntervalMs":5000}}
-> tasks/get {"taskId":"t_91"}
<- {"status":"input_required","inputRequests":{...}}
-> tasks/update {"taskId":"t_91","inputResponses":{...}}
<- {"status":"completed","result":{...}}`],
['Threats to design for',`Confused deputy: a proxy server uses its own broad rights for a user who lacks them. Rug pull: a server changes a tool description after you approved it, so pin and diff them. Tool shadowing: one server's text changes how another server's tool is used.

Allow-list servers, separate them by trust, and log every call with its arguments.`,null]],
higgs:[
['What it is',`Higgsfield is mostly a control layer over many generation models. It lists its own Soul models next to third-party ones such as Seedance, Kling, Veo and GPT Image. Its MCP server puts that catalogue behind tools an assistant can call.

Claude does not generate the pixels. It chooses a model, writes the prompt and calls a tool.`,null],
['The full path of one video',`You connect [[https://mcp.higgsfield.ai/mcp]] as a custom connector and sign in on Higgsfield's page, so Claude never sees the password. For Claude's web, desktop and phone apps, calls go from Anthropic's servers to Higgsfield's, not from your device.

In the company's own test, a 10-second 1080p Seedance 2.5 clip took 6 to 8 minutes. A job that long needs a queue behind the API. Higgsfield does not publish its internals, so the queue and worker boxes in the animation above are the standard pattern and not a confirmed design.`,
`claude mcp add --transport http higgsfield \\
  https://mcp.higgsfield.ai/mcp
# then /mcp inside a session to sign in`],
['Cost control is your job',`Higgsfield says the connector has no built-in spending cap, and unlimited plans do not carry over to it. An agent that "tries a few variations" can burn a month of credits in one evening.

Put a gate in front: a budget per run, a drafts-at-720p rule, approval before 1080p or 4K, and a hard stop after N takes.`,null,
[['10 s of Seedance 2.5','Credits'],[['720p','70'],['1080p','160'],['4K','280']]]],
['Designing a creative pipeline',`Separate cheap decisions from expensive ones. Script and shot list in text, then still frames, then short 720p motion tests, then final renders. Reject early, where a mistake costs cents.

Store for each asset: model and version, prompt, seed if offered, reference images, cost, and who approved it. Copy finals to your own storage, since vendor links and models both disappear.`,null],
['The same shape everywhere',`Any slow external service looks like this: submit, get a handle, poll or receive a callback, fetch, verify, store. Once you can design it for video, you can design it for CI, data exports, firmware upgrades and human approval.

Rights and consent sit on top. Uploading a real person's face or cloning a voice needs their permission.`,null]],
diffusion:[
['Learn to remove noise',`Training takes a real image, adds a known amount of noise, and asks the network to predict that noise. Generation starts from pure noise and removes a little at each step. The prompt steers every step.

Because the target is the known noise, training is a plain regression with squared error. That is why it is far more stable than the older GANs.`,
`x_t = sqrt(a_t) * x_0 + sqrt(1 - a_t) * eps      # add noise
loss = || eps - model(x_t, t, text) ||^2         # train

x = randn()
for t in schedule:            # 20 to 50 steps
    eps = model(x, t, text)
    x = denoise_step(x, eps, t)`],
['Work in a small space',`Pixels are wasteful. An autoencoder compresses a 256 x 256 x 3 image to a 32 x 32 x 4 latent, 48 times fewer numbers. Diffusion runs there, and a decoder turns the result back into pixels.

Small text and faces at a distance suffer, because detail lost in compression cannot be steered.`,null],
['How the prompt steers',`A text encoder turns the prompt into vectors, and the image tokens attend to them. Classifier-free guidance runs the model twice per step, with and without the prompt, and pushes along the difference. Higher guidance follows the prompt more closely and reduces variety, then burns colours.`,
`eps = eps_uncond + g * (eps_text - eps_uncond)
g=1: no push    g=5 to 8: typical    g=15: oversaturated`],
['From images to video',`OpenAI's Sora report describes the approach: compress the video in space and time, cut it into spacetime patches, and use them as tokens for a diffusion transformer. All frames are denoised together, so objects can stay consistent.

Attention cost grows with the square of the patch count. Doubling the length can mean four times the attention work. That explains short clips, high prices and minutes of waiting.`,null],
['Why it fails the way it does',`It has no model of objects, only of plausible pixels. Hands, text, counts and physics break where many configurations look locally fine. Reference images, control signals (pose, depth, edges) and small trained adapters give more control than a longer prompt.

For anything that must be exact, such as a logo, a chart or a price, render it with ordinary software and composite it.`,null]],
voice:[
['Two architectures',`A chained system runs speech-to-text, then a language model, then text-to-speech. You can log, inspect and swap each stage. A speech-to-speech model takes audio in and gives audio out, so it keeps tone and answers faster, but there is less to inspect.

Regulated flows usually choose the chain. Open conversation usually chooses speech-to-speech.`,null,
[['Need','Chained','Speech to speech'],[['Exact transcript at each step','Yes','Separate, approximate'],['Tone and hesitation','Lost','Kept'],['Swap a component','Easy','No'],['Latency','Sum of stages','Lower']]]],
['The latency budget',`Human turn gaps are around 200 ms. Above roughly 800 ms, people start talking over the system. The stages add up, so stream all of them: partial transcripts, tokens as they arrive, and audio from the first sentence.

End-of-speech detection is often the biggest slice. A fixed 700 ms silence timer is most of your budget gone.`,null],
['Barge-in',`When the user interrupts, stop the audio at once, cancel generation, and cut the history to what was actually heard. If you keep the full reply, the model believes it told the user something they never heard.`,
`on user_speech_started:
    player.stop();  llm.cancel()
    heard = transcript_until(player.position_ms)
    history[-1] = {"role":"assistant","content": heard + " [interrupted]"}`],
['Transport is your home ground',`Use WebRTC from a browser or phone: it runs over UDP with jitter buffers, echo cancellation and loss concealment. WebSocket runs over TCP, where one lost packet stalls everything behind it. It is fine between servers.

Telephone audio is 8 kHz, so names and digits get misheard. Read numbers back, and confirm by keypad for anything that moves money.`,null]],
studio:[
['Case 1: support agent, 10,000 tickets a day',`Start with load. 10,000 tickets a day is 0.12 per second on average. Assume a 5x peak: 0.6 per second. At 6 model calls of 4 seconds each, that is about 14 calls in flight. Small. Quality and permissions are the hard parts, not scale.

Design: cheap classifier, then one agent with 5 tools, a refund limit in the refund service, case facts in Postgres, human queue. Rejected: a swarm of specialist agents, since tickets need shared context and handoffs lose it.`,null,
[['Risk','Control'],[['Wrong refund','Limit in the service, idempotency key'],['Injection in the ticket','No outbound tool, templates for links'],['Quality drift','2% daily human sample, by category'],['Vendor outage','Second model that passed the suite, or queue']]]],
['Case 2: search over 2 million internal documents',`Vectors: 82 GB in float32, 20 GB in int8. Hybrid search, access filter inside the query, rerank the top 50 down to 8. Target recall@50 above 95% before touching the prompt.

Freshness: change events update chunks within minutes, and deletes go first. A deleted document that still answers questions is the bug that reaches legal.`,null],
['Case 3: review every pull request',`Run on the diff with read-only tools and no secrets, because the diff is untrusted input. One pass per file in parallel, then one pass for interactions, then a verifier that tries to disprove each finding.

Gate on precision, not count. Below about 80% accepted findings, developers mute the bot. Never let it be the only approval.`,null],
['Case 4: marketing videos through Higgsfield',`Agent plans, tools render, people approve. 20 final clips at 1080p with 4 drafts each at 720p: 20*4*70 + 20*160 = 8,800 credits. The drafts are 64% of the bill, so better still frames save more than a cheaper final model.

At 7 minutes a render, 100 renders in sequence take almost 12 hours. You need a job table, parallel submission within the vendor's limit, and resume after a crash.`,null],
['The design review checklist',`Ask these of any AI system, including your own:

What happens on the worst single output? Who notices, and how fast? Which rule is enforced only by a prompt? Can untrusted text reach a tool that sends or deletes? What does a run cost at the 99th percentile? What if the vendor changes the model tomorrow? Would plain code do this step better?`,null]]
};
MODS.push(
{id:'gptsys',g:'sys',ic:'chip',t:'GPT from the inside',s:'What OpenAI documents, how reasoning models are trained, and where the hidden tokens go.',lab:'budget',labt:'Spend a token budget',trap:['The API returned success, so there is an answer.','Check status. Reasoning can use the whole cap and leave no text.']},
{id:'gemini',g:'sys',ic:'layer',t:'Gemini from the inside',s:'Sparse experts, native audio and video tokens, and chips built for the job.',lab:'media',labt:'Fill Gemini with media',trap:['1M tokens means I can skip retrieval.','Price a question first. Then check whether the corpus changes or has access rules.']},
{id:'serving',g:'sys',ic:'gauge',t:'Serving models',s:'Why the first word is slow, why memory fills up, and how one GPU handles many users.',lab:'kv',labt:'Will it fit on the GPU?',trap:['The weights fit, so the model fits.','Add the KV cache for every user at full context.']},
{id:'mcpwire',g:'sys',ic:'loop',t:'MCP on the wire',s:'The messages, the OAuth handshake, long jobs and the attacks.',lab:'wire',labt:'You are the MCP server',trap:['The token is valid, so accept it.','Check that it was issued for this server. A valid token for another API must be refused.']},
{id:'higgs',g:'sys',ic:'play',t:'Higgsfield through MCP',s:'How a chat message becomes a rendered video, and what it costs when an agent is in charge.',lab:'render',labt:'Price a video project',trap:['Let the agent iterate until it looks good.','Cap takes and credits outside the agent. The connector has no spending cap.']},
{id:'diffusion',g:'sys',ic:'eye',t:'How images and video are generated',s:'Start from noise, remove a little at a time, and let text steer each step.',lab:'noise',labt:'Step through the denoising',trap:['Ask the image model for an exact chart.','Render exact things in code and composite them.']},
{id:'voice',g:'sys',ic:'hand',t:'Voice agents',s:'Two architectures and one tight latency budget.',lab:'lat',labt:'Balance the latency budget',trap:['Pick the fastest model.','Look at end-of-speech detection first. It is often the largest delay.']},
{id:'studio',g:'sys',ic:'brace',t:'Architecture studio',s:'Four systems designed from load to failure, with the numbers shown.',lab:'cost',labt:'Cost an agent system',trap:['Choose the framework, then the architecture.','Start from load, worst failure and how you will measure quality.']}
);
Object.assign(SC,{
gptsys:{n:{a:[56,42,'Your app','work'],r:[180,42,'Responses API','loop'],m:[304,42,'Reasoning','chip'],s:[180,150,'Stored state','layer'],t:[56,150,'Your tool','tool']},r:{
'Turn with a tool':[['a>r:input','Your request sets effort and a total output cap.','effort=medium|max_output_tokens=25000'],['r>m:run','The model reasons in tokens you will not see.','reasoning_tokens=3,100'],['m>r:function_call','It stops to ask for a tool. Its reasoning is packed with the call.','name=get_route|reasoning item=encrypted'],['r>s:save','With store on, the server keeps the items.','id=resp_71'],['r>a:function_call','','call_id=c_1'],['a>t:run it',''],['t>a:output',''],['a>r:output + resp_71','You send the result and point to the earlier response, so the reasoning continues.','previous_response_id=resp_71'],['r>a:answer','','status=completed']],
'Cap too small':[['a>r:input','The cap is only 2,000 tokens.','max_output_tokens=2000'],['r>m:run','Reasoning uses all of it.','reasoning_tokens=2,000'],['m>r:text!','There is nothing left for the answer.','visible_tokens=0'],['r>a:incomplete','HTTP 200, an empty answer, and a full bill.','status=incomplete|reason=max_output_tokens']]}},
gemini:{n:{i:[56,42,'Audio, video, text','eye'],e:[180,42,'Tokens','brace'],g:[304,42,'Router','loop'],a:[56,150,'Expert 7','chip'],b:[180,150,'Expert 23','chip'],c:[304,150,'Idle experts','layer']},r:{
'One layer':[['i>e:media','Each input type is encoded into tokens in one sequence.','image tile=258|audio=32 per second'],['e>g:token','Every token meets the router.','token="alarm" at 12.4 s'],['g>a:0.61,g>b:0.39','The router picks the top experts for this token.','active=2|others=skip'],['a>e:out,b>e:out','Outputs are blended by weight and move to the next layer.','y=0.61*e7 + 0.39*e23']],
'Router collapse':[['e>g:all tokens','In bad training, the router learns to love one expert.','balance loss=off'],['g>b:every token','That expert is overloaded and the rest never learn.','load=98%'],['g>c:nothing!','You paid memory for experts that do nothing.','used=2%']]}},
serving:{n:{u:[56,42,'Requests','work'],q:[180,42,'Scheduler','loop'],p:[304,42,'Prefill','chip'],d:[304,150,'Decode','gauge'],k:[180,150,'KV cache','layer'],o:[56,150,'Stream out','next']},r:{
'Continuous batch':[['u>q:3 prompts','Requests of different sizes arrive.','A=8k|B=500|C=2k'],['q>p:chunks','Prompts are read in chunks, so nobody waits for the longest.','chunk=2k'],['p>k:keys, values','The result is stored per request.','A=2.6 GB on a 70B'],['k>d:batch of 3','Each step writes one token for every active request.','step=1 token x 3'],['d>o:tokens','B finishes first and leaves at once.','B=done'],['q>p:request D','D takes its slot on the next step, with no waiting for A.','slot=B\'s']],
'Memory full':[['u>q:long prompts','Ten users paste 128k documents.','each=42 GB cache'],['q>p:admit',''],['p>k:cache!','The GPU has no room, long before compute runs out.','free=0 GB'],['k>q:evict','A request is pushed out and must be recomputed later.','effect=latency spike'],['q>u:429 slow down','Good systems refuse early, by tokens and not by request count.','limit=tokens']]}},
mcpwire:{n:{m:[56,42,'Model','chip'],h:[180,42,'Host + client','work'],s:[304,42,'MCP server','loop'],a:[304,150,'Auth server','lock'],b:[180,150,'Browser','eye'],w:[56,150,'Job table','layer']},r:{
'Tool call':[['h>s:server/discover','Optional. Which versions and features do you support?','id=1|_meta=version, capabilities'],['s>h:capabilities','','supportedVersions=2026-07-28|tools=yes'],['h>s:tools/list','','id=2'],['s>h:tools + schemas','May be cached for ttlMs.','ttlMs=300000'],['h>m:descriptions','The host puts them in the prompt.','cost=tokens on every call'],['m>h:tool_use','The model only asks. The host decides.','name=generate_video'],['h>s:tools/call','','id=3|Mcp-Method=tools/call'],['s>h:result','','resultType=complete']],
'OAuth':[['h>s:no token','First contact.','method=tools/list'],['s>h:401','The reply says where the metadata lives.','WWW-Authenticate=resource_metadata'],['h>a:discover','Find endpoints, then identify the client.','client_id=https URL'],['h>b:login page','PKCE challenge and target server go along.','code_challenge=S256|resource=mcp URL'],['b>a:user approves',''],['a>h:code','Check iss before using the code.','iss=must match'],['h>a:code + verifier','','grant=authorization_code'],['a>h:token','Bound to one server.','aud=mcp URL'],['h>s:Bearer token','Every request carries it.','Authorization=Bearer']],
'Long job':[['h>s:tools/call','The client says it understands tasks.','extensions=tasks'],['s>w:create row','Stored before the reply is sent.','taskId=t_91'],['s>h:task handle','','status=working|poll=5000 ms'],['h>s:tasks/get!','The laptop sleeps, or the network drops.','connection=lost'],['h>s:tasks/get','Same id after reconnecting. Nothing is lost.','taskId=t_91'],['w>s:completed',''],['s>h:result','','status=completed']]}},
higgs:{n:{y:[56,42,'You','work'],c:[180,42,'Claude','chip'],m:[304,42,'Higgsfield MCP','loop'],q:[304,150,'Queue','layer'],g:[180,150,'Video model','play'],s:[56,150,'Storage','lock']},r:{
'One clip':[['y>c:10 s product shot','You describe the result in plain words.','text=slow orbit, soft light'],['c>m:tools/call','Claude picks a model, writes the full prompt and calls the tool.','model=Seedance 2.5|res=1080p'],['m>q:job','Credits are reserved and the job waits. (Assumed internals.)','credits=160'],['q>g:run','A GPU worker denoises all the frames together.','time=6 to 8 min'],['g>s:mp4','The file goes to storage and your history.',''],['s>c:clip','The clip returns to the chat.','status=done'],['c>y:review','You approve or ask for a change. A change is a new paid job.','next take=+160 credits']],
'Agent without a cap':[['y>c:make it perfect','No budget and no stop rule.','budget=none'],['c>m:take 1','','credits=160'],['m>q:job',''],['q>g:run',''],['g>s:mp4',''],['s>c:not perfect','The agent judges its own work and tries again.','spent=160'],['c>m:takes 2 to 12','Nothing stops it. The connector has no spending cap.','spent=1,920'],['m>y:credits gone','Put the limit outside the agent.','fix=budget gate']]}},
diffusion:{n:{t:[56,42,'Prompt','book'],e:[180,42,'Text encoder','brace'],n:[56,150,'Noise','warn'],u:[180,150,'Denoiser','chip'],d:[304,150,'Decoder','layer'],p:[304,42,'Pixels','eye']},r:{
'Generate':[['t>e:"red router"',''  ,'tokens=2'],['e>u:text vectors','They steer every step through attention.','guidance=7'],['n>u:step 1','A latent full of random numbers.','noise=100%'],['u>n:less noise','The network predicts the noise and removes a part.','noise=80%'],['n>u:step 25','Large shapes appear first, then detail.','noise=5%'],['u>d:clean latent','','size=32 x 32 x 4'],['d>p:image','The decoder paints full-size pixels.','size=256 x 256 x 3']],
'Asking for exact text':[['t>e:sign: "OSPF 0.0.0.0"','','need=exact letters'],['e>u:text vectors','The meaning survives. The exact characters are weak.',''],['n>u:steps',''],['u>d:latent','Small letters are finer than the latent can hold.','8 pixels=1 cell'],['d>p:"OSFP 0.0.O"!','Plausible strokes, wrong text. Add text in code afterwards.','fix=composite']]}},
voice:{n:{m:[56,42,'Microphone','hand'],s:[180,42,'Speech to text','brace'],l:[304,42,'LLM','chip'],t:[304,150,'Text to speech','play'],k:[56,150,'Speaker','next'],v:[180,150,'Turn detector','gauge']},r:{
'Streaming turn':[['m>s:audio frames','Audio flows in 20 ms frames.','frame=20 ms'],['m>v:silence?','Another process decides if you have finished.','wait=300 ms'],['s>l:partial text','The model gets text before the final transcript.','delay=150 ms'],['l>t:first sentence','Speech starts from the first sentence, not the full reply.','first token=250 ms'],['t>k:audio','','first audio=100 ms']],
'Barge-in':[['t>k:long answer','The assistant is talking.','said=4 s of 12'],['m>v:"wait, no"','The user interrupts.','event=speech_started'],['v>t:stop','Playback stops first.','within=100 ms'],['v>l:cancel','Generation stops, and history is cut to what was heard.','history=first 4 s'],['m>s:new turn','','text=wait, no, the other router']]}},
studio:{n:{u:[56,42,'Traffic','work'],g:[180,42,'Gateway','shield'],r:[304,42,'Router','loop'],a:[304,150,'Agent','chip'],t:[180,150,'Services','tool'],o:[56,150,'Evals + logs','gauge']},r:{
'Healthy request':[['u>g:ticket','Auth, rate limit by tokens, and a budget for this run.','tenant=42|budget=$0.50'],['g>r:classified','A small model sorts it.','class=refund|cost=$0.0002'],['r>a:to agent','','tools=5'],['a>t:refund $80','The service checks the limit and the idempotency key itself.','key=sha256(...)'],['t>a:done',''],['a>o:trace','Every step is logged with cost and versions.','prompt=v31|model=pinned'],['o>g:2% sample','People review a sample. Failures become test cases.','loop=closed']],
'Vendor outage':[['u>g:ticket',''],['g>r:classified',''],['r>a:to agent!','The model API returns errors.','529=overloaded'],['r>g:circuit open','After several failures, stop hammering it.','retry after=30 s'],['g>o:alert',''],['g>u:queued','Tell the user plainly and keep the ticket safe.','promise=reply by email']]}}
});
// Deep questions. Module quizzes use these; correct answers come first.
const Q0=QS.length;
QS.push(
['agents','Two tool_use blocks arrive in one response. One tool times out. What do you send next?',['One user message with a result for each id, one marked is_error','One user message with the good result, then wait for the other','Two user messages, one for each tool, in the order they finish','A new conversation that contains only the tool that succeeded'],'Every tool_use id needs a tool_result in the next user message. A failure is a result too.'],
['agents','A 20-turn agent costs six times your estimate. History is resent on each call. First lever?',['Cache the stable prefix and check cache reads','Lower the iteration cap from 20 turns down to 10','Move to a cheaper model without running the evals','Ask the model in the prompt to use fewer words'],'Resent history dominates. Cached reads cost a small fraction of fresh input.'],
['agents','A security hook in Claude Code crashes with exit code 1. What happens to the tool call?',['It proceeds, unless the hook is set to block on failure','It is blocked, since any non-zero exit code denies it','It is retried three times and then sent to the user','It is queued until the hook script has been repaired'],'Only exit 2 or a deny decision blocks. Other failures are non-blocking by default.'],
['agents','Two subagents each refactor half of one tightly coupled module. The build breaks. Root cause?',['They made conflicting assumptions neither could see','They shared one context window and ran out of space','They used the same model, so they repeated each other','They ran in parallel, which the API does not support'],'Coupled work should stay in one context, or share an explicit contract first.'],
['tools','You set tool_choice to any on Claude Opus 5.6. What happens?',['The request fails with a 400 error','The model must pick one of the tools','The model picks the first tool listed','The setting is ignored without notice'],'The newest models reject any and forced tools. The exam guide still teaches the older behaviour.'],
['tools','A refund call times out. The agent wants to retry. What makes that safe?',['An idempotency key derived from the case by your code','A key that the model generates fresh for each attempt','A longer timeout so that the second call will succeed','A prompt line that says never to refund a case twice'],'The first call may have worked. A stable key makes the repeat harmless.'],
['tools','An agent needs data from 60 internal APIs and results are large. Which design scales?',['Tool search or a code sandbox that filters results','All 60 tools loaded with very detailed descriptions','One tool with a free-text field that says what to do','Sixty agents that vote on which API should be called'],'Keep definitions and raw data out of the context until needed.'],
['tools','Where should retries with backoff for a flaky database live?',['Inside the tool, surfacing an error only when they fail','In the prompt, as instructions for the model to follow','In a separate agent that watches the first one for errors','In the user interface, as a button that resends the chat'],'Mechanical retries in code are cheaper than model turns.'],
['code','You must guarantee that Claude Code never reads .env. What is the right mechanism?',['A deny rule in the permission settings','A line in CLAUDE.md in capital letters','A skill that explains how secrets work','A path rule in the .claude/rules/ folder'],'Permissions are enforced by the harness. The others are advice to the model.'],
['code','A CI review job runs on pull requests from outside contributors. Biggest risk?',['The diff can inject instructions into a job with secrets','The diff can be longer than the output limit of the job','The reviewer can disagree with the style of the project','The job can run more slowly than the unit test suite'],'Outside diffs are untrusted input. Remove secrets and write access.'],
['code','A subagent returns "found the bug, it is fixed in auth". You need the details. What should you change?',['Ask for file paths, line numbers and evidence in its summary','Give the subagent a larger context window for its research','Open the subagent transcript by hand after each of the runs','Run the same subagent twice and merge the two summaries'],'Only the summary returns, so specify what it must contain.'],
['code','Where does a 300-line deployment procedure that is used monthly belong?',['In a skill, so the body loads only when used','In CLAUDE.md, so it is loaded in every session','In a hook, so that it runs before every command','In the prompt, pasted by hand each month'],'Rare procedures should not cost context every session.'],
['prompts','Your schema puts verdict before evidence. Why is that a problem?',['The model commits first and then writes a justification','The parser reads fields in alphabetical order by default','Evidence is dropped when the verdict is a boolean value','Schemas must list all of the string fields before others'],'Generation is left to right, so earlier fields condition later ones.'],
['prompts','Results are due 30 hours after arrival, and a batch may take 24. What is the longest gap between submissions?',['6 hours','12 hours','24 hours','30 hours'],'A document that just missed a batch waits one gap and then up to 24 hours.'],
['prompts','What is the cheapest reliable check that an extracted value is not invented?',['Require the source quote and verify in code that it exists','Ask the same model whether it is confident in the value','Raise the reasoning effort until the value stops changing','Make the field required so that the model takes more care'],'String matching costs nothing and catches fabrication directly.'],
['prompts','Structured output is on, yet parsing sometimes fails in production. Likely cause?',['The reply was cut off by max_tokens or a refusal','The schema was applied to the thinking blocks only','The grammar was compiled for a different language','The model ignored the schema because of high load'],'Check stop_reason before parsing.'],
['context','Your cache hit rate is zero, though the system prompt is long and stable. What do you suspect?',['Something earlier in the prefix changes, such as a timestamp','The system prompt is too long to be stored in the cache at all','The cache only works for the messages, not the system prompt','The model has to be asked in the prompt to use its cache'],'Matching is by exact prefix: tools, then system, then messages.'],
['context','You clear old tool results on every turn, and costs go up. Why?',['Each clear breaks the cached prefix and forces a rewrite','Cleared results are still billed at the full input price','The model asks for each cleared result again right away','Clearing makes the output longer than it was before that'],'Clear rarely and in large pieces, for example with clear_at_least.'],
['context','The model reports 95% confidence, and you want to auto-approve. What comes first?',['Measure real accuracy per confidence bucket on labelled data','Set the threshold to 99% and watch for customer complaints','Ask a second model whether it agrees with the first model','Average the confidence over all of the fields in a document'],'Self-reported confidence means nothing until calibrated.'],
['context','After compaction, the agent offers the wrong refund deadline. Which design prevents that?',['Rebuild a facts block from the database on each call','Compact twice so that the summary becomes more exact','Ask the model to memorise all dates before compaction','Move the deadline into the name of the conversation'],'The database is the truth and the context is a cache.'],
['models','At temperature 0, the same prompt gives two different replies. Best explanation?',['Batching changes floating-point sums and flips near-ties','The server adds hidden randomness to protect the model','The model learned from the first reply before the second','Temperature 0 selects a random token from the top two'],'Design tests that do not need identical text.'],
['models','Which measure reduces invented facts the most?',['Supplying the source and allowing "not found"','Telling the model to be honest and accurate','Lowering the temperature to its minimum value','Asking for a longer and more detailed answer'],'Grounding changes what the model has to work with.'],
['models','Why does a model miscount letters in a word?',['It sees token ids, not individual characters','It was never trained on words with repeats','Its context window is too small for spelling','Counting needs a temperature above one'],'Give character-level work to code.'],
['rag','Vector search misses the query "ERR-4471", though a page has that exact code. Fix?',['Add keyword search and fuse the two rankings','Increase the size of the embedding vectors','Ask the model to guess what the code means','Raise the number of tokens in the answer'],'Embeddings blur rare exact strings. BM25 matches them.'],
['rag','Why filter by access rights inside the search and not after it?',['Filtering later empties results and leaks that documents exist','Filtering later is impossible once vectors have been computed','Filtering inside makes embeddings more accurate for everyone','Filtering later doubles the memory needed for the whole index'],'You would drop most of the top k and reveal hidden counts.'],
['rag','Recall@50 is 96% and recall@5 is 61%. What do you add?',['A reranker','A larger index','A longer prompt','A smaller chunk'],'The passage is found but ranked too low.'],
['evals','A new prompt scores 93% against 90% on 100 cases. What can you say?',['The gap is inside the noise for that sample size','The new prompt is better by exactly three points','The old prompt should be removed from production','The test set is too hard for both of the prompts'],'At n = 100 the interval is about plus or minus 6 points.'],
['evals','An agent passes 90% of single runs. A user runs the task five times. Chance that all work?',['About 59%','About 90%','About 82%','About 45%'],'0.9 to the power 5 is 0.59.'],
['evals','Your model judge prefers answer A 70% of the time. Before trusting it, what do you do?',['Swap the order of the answers and compare again','Use the same judge on a larger number of answers','Ask the judge to explain why it prefers answer A','Raise the pass mark until the two are nearly even'],'Judges favour the first position. Order swaps expose it.'],
['delegate','A task takes 30 minutes. AI needs 3 to brief and 7 to check. 2% of errors slip through at 40 hours each. Delegate?',['No, the expected damage alone is 48 minutes','Yes, because ten minutes is less than thirty','Yes, because a 2% error rate is very small','No, because AI should never be used for this'],'0.02 * 2,400 minutes = 48, which exceeds the saving.'],
['delegate','Reviewers approve 100% of AI drafts. How do you test whether review works?',['Plant known errors and count how many are caught','Ask the reviewers if they read each draft fully','Measure how quickly the reviewers approve a draft','Add a second approval button to the review page'],'Seeded errors measure attention directly.'],
['delegate','Which task is the best target for AI, given equal value?',['One with a fast automatic check','One that nobody knows how to do','One where errors show up in a year','One that needs a signed judgment'],'A cheap verifier lets you catch mistakes at scale.'],
['verify','10% of essays are AI-written. A detector catches 90% and wrongly flags 5% of the rest. A flagged essay is AI with what probability?',['About 67%','About 90%','About 95%','About 50%'],'90 true flags against 45 false ones per 1,000.'],
['verify','Two different chatbots agree on a surprising fact. How strong is that evidence?',['Weak, since they share much of their training data','Strong, since two independent systems confirmed it','Decisive, if both of them gave the same exact number','None at all, because chatbots are always incorrect'],'Correlated sources share errors.'],
['verify','A photo has no C2PA record. What do you conclude?',['Nothing, since most platforms strip metadata','It was generated by an artificial intelligence','It was edited after it was taken by the camera','It is authentic, since fakes carry a record'],'Presence is evidence. Absence is not.'],
['safety','An assistant reads your mail, browses the web, and can send messages. Which change cuts the risk of data theft the most?',['Remove or allow-list the outbound channel','Add a prompt line warning about injections','Use a larger model with a better benchmark','Show the user a longer privacy statement'],'Private data, untrusted content and an exit together make the exploit.'],
['safety','An injection filter stops 99% of attempts. An attacker makes 100. Chance that at least one gets through?',['About 63%','About 1%','About 10%','About 99%'],'1 - 0.99^100 = 0.63. Limit the damage by design.'],
['safety','A user approves a payment, then the agent changes the amount before sending. What was missing?',['Binding the approval to the exact payload','A second approval by the same user later','A stronger password for the user account','A record of the chat in long-term memory'],'Approve a hash of the action, and execute only that.'],
['neural','Average gradient factor is 0.9 per layer. What reaches the first of 100 layers, and what fixes it?',['Almost nothing; residual connections','About half of it; a lower batch size','Ten times more; a higher learning rate','All of it; no fix is needed at that depth'],'0.9^100 is about 0.00003. Residuals add a path with derivative 1.'],
['neural','Why does training need far more memory than running the model?',['Gradients and optimizer state are stored per weight','The training data must be held in GPU memory in full','Every earlier version of the weights is kept in memory','The loss function is as large as the model itself'],'Adam alone adds two numbers per weight.'],
['neural','A LoRA of rank 16 on a 4,096 x 4,096 matrix trains how many numbers?',['131,072','16,777,216','65,536','4,096'],'2 * 4,096 * 16.'],
['gpt','Why divide attention scores by the square root of the head size?',['Large dot products saturate softmax and kill gradients','It converts the scores into probabilities that sum to one','It hides the future tokens from the current token’s view','It lowers the memory used by the key and value vectors'],'Variance of a dot product grows with dimension.'],
['gpt','In GPT-2 small, where do most of the layer weights sit?',['In the feed-forward blocks','In the attention heads','In the layer normalisation','In the position embeddings'],'8C squared against 4C squared per layer.'],
['gpt','Why do many models train far beyond 20 tokens per parameter?',['A smaller model is cheaper to serve for its whole life','The Chinchilla result was shown to be entirely wrong','Extra data is needed to stop the model from forgetting','Larger models are not able to run on current hardware'],'Chinchilla minimises training cost, not lifetime cost.'],
['stream','Fraud labels arrive six weeks after the event. What must you store?',['The features exactly as they were at prediction time','Only the final label and the ID of the customer','The latest features, fetched again when labels come','A full copy of the model for every single event'],'Fetching later leaks the future into training.'],
['stream','Why does ADWIN need a long window to notice a small change?',['The statistical bound shrinks only as the count grows','The window has to be filled before the test can start','Small changes are removed by the feature scaling step','It compares only the first and last event in the window'],'The Hoeffding bound falls with the square root of n.'],
['stream','What is the safest way to let a live model improve itself?',['A challenger learns, and is promoted only when it wins','The live model updates and replaces itself on every event','The model retrains itself at night with no comparison','Users vote on which version of the model should answer'],'Champion and challenger with rollback keeps learning reversible.'],
['forget','You may not keep any old customer data. Which method is ruled out?',['Replay of stored samples','Elastic weight consolidation','Learning without forgetting','Adding a module per task'],'Replay needs the old examples.'],
['forget','What does high Fisher information for a weight mean in EWC?',['Moving it would hurt the old task a lot','It has not been trained on the old task','It can be removed to save some memory','It should get a higher learning rate'],'So its penalty is stiff.'],
['forget','Average accuracy rises 2 points after an update, and one old task falls 15. Ship it?',['No, gate on the worst task as well','Yes, since the average improved','Yes, if the new task is popular','No, averages must never change'],'Averages hide regressions.'],
['belief','A conclusion derived from belief A is used to revise A. What goes wrong?',['Confidence rises without any new evidence','Frequency always falls to zero right away','The belief is deleted by the revision rule','The two of them cancel out and nothing changes'],'Evidence must be independent. NARS tracks this with stamps.'],
['belief','Revise (f 0.9, c 0.5) with (f 0.2, c 0.8), k = 1. What is the new frequency?',['0.34','0.55','0.70','0.18'],'Weights are 1 and 4, so (0.9 + 0.8) / 5.'],
['belief','You need calibrated risk figures and know the causal structure. What fits best?',['A Bayesian network','A NARS-style reasoner','A Datalog rule engine','A larger language model'],'NARS confidence is not a calibrated probability.'],
['search','Your heuristic sometimes overestimates the remaining cost. What do you lose?',['The guarantee of an optimal path','The ability to find any path at all','The speed gain over Dijkstra search','The need to store the frontier nodes'],'Admissibility gives optimality. Overestimating often makes it faster.'],
['search','An LLM must plan a 40-step maintenance with strict dependencies. Best architecture?',['It writes the goal; a symbolic planner finds the order','It writes all 40 steps in one reply at high effort','Forty agents each own one step and negotiate the order','It guesses a plan and the technician fixes the errors'],'Let each part do what it is reliable at.'],
['search','Which result shows that a reasoner generalises?',['It succeeds on map families it never saw','It succeeds on the training maps every time','It explains its moves in fluent sentences','It uses fewer rules than the last version'],'Hold out whole families, not random samples of the same one.'],
['frames','A worker crashes after sending an email but before logging it. What happens on replay?',['The step runs again, so it needs an idempotency key','The log shows the email, so that step is skipped','The whole run is cancelled and marked as complete','The email server refuses the duplicate by itself'],'At-least-once plus idempotent handlers.'],
['frames','A stalled worker wakes and writes after its lease expired. What stops the damage?',['A fencing token checked by the storage','A longer lease for all of the workers','A second log kept by the first worker','A prompt telling it to check the time'],'Storage rejects the older token number.'],
['frames','On replay, what do you do with recorded model outputs?',['Reuse them, because a new call may differ','Call the model again to refresh the output','Delete them and start the run from step one','Compare them with a new call and average'],'Replay must be deterministic.'],
['career','Which artefact best proves architect-level skill?',['A design with numbers, rejected options and failure results','A list of all the models and frameworks you have used','A certificate from every vendor in the current market','A demo video in which everything works the first time'],'It shows judgment under constraints.'],
['career','What should come before choosing an agent framework?',['Building the raw loop and knowing what it lacks','Reading which framework has the most stars','Hiring a team that already knows that framework','Moving all company data into a vector database'],'You can only judge a tool against a known need.'],
['career','Which network skill transfers most directly to agent systems?',['Designing for retries, timeouts and failure domains','Memorising the command syntax of several vendors','Terminating fibre and reading the optical levels','Configuring a console cable on an older router'],'Agent systems are distributed systems.'],
['gptsys','A request returns HTTP 200 with no text, and the bill shows 2,000 output tokens. Why?',['Reasoning used the whole output cap','The content filter removed the answer','The network dropped the final packets','The model does not support that prompt'],'Check status and incomplete_details.'],
['gptsys','With store set to false, how do you keep reasoning across a tool call?',['Replay all output items, encrypted reasoning included','Send previous_response_id with the tool output only','Ask the model to summarise its reasoning as visible text','Raise the effort so that it can think again from zero'],'Without server state you must carry the items yourself.'],
['gptsys','A blog says GPT-6 has exactly 2.1 trillion parameters. How do you treat it?',['As a guess, since OpenAI has not published it','As fact, since many blogs give the same number','As fact, since the price per token confirms it','As false, since models cannot be that large'],'Unpublished means unknown.'],
['gemini','Why can a sparse MoE hold more knowledge at the same compute per token?',['Only a few experts run for each token','Its weights are stored on disk until needed','It skips the attention step in every layer','It answers from a cache of past questions'],'Total parameters grow while active ones stay flat.'],
['gemini','Why is a large MoE awkward on one desktop GPU?',['All experts must be in memory, though few are used','The router needs an internet connection to function','Mixture models are only able to process video input','Experts cannot be stored in less than 32 bits each'],'Memory follows total size, not active size.'],
['gemini','The router gives 45 points to Expert 2 and 15 to Expert 8, and keeps only those two. What share does Expert 2 get?',['75%','45%','60%','30%'],'60 points are left, and 45 out of 60 is 75%.'],
['serving','Time to first token is high, but streaming is fast. Which part is slow?',['Prefill','Decode','Tokenising','Networking'],'Prefill reads the full prompt before the first output token.'],
['serving','A 70B model fits on your GPUs, but fails with ten long-context users. Why?',['The KV cache grows with users and context','The weights are copied again for each user','The tokenizer cannot process ten languages','Decode stops working beyond eight requests'],'At 320 KB per token, 128k tokens take 42 GB per user.'],
['serving','When does speculative decoding help least?',['When the server already runs full batches','When the output is highly predictable code','When a good small draft model is available','When only one user is on the machine now'],'Verification competes with other users for compute.'],
['mcpwire','Your MCP server receives a valid token whose audience is another API. What do you do?',['Reject it with a 401','Accept it, as the signature is valid','Forward it to that other API','Accept it for read-only tools'],'Tokens must be issued for this server. Passing tokens through is forbidden.'],
['mcpwire','Why did the 2026-07-28 version drop the initialize handshake?',['Any server instance can now answer any request','Clients no longer need to say which version they use','Authentication moved out of the protocol completely','Tools are now chosen by the server, not the model'],'Stateless requests carry version and capabilities in _meta, which suits load balancing.'],
['mcpwire','A trusted server changes a tool description after approval. What is this attack called, and what defends?',['A rug pull; pin and diff the descriptions','A replay; add a timestamp to each request','A downgrade; force the newest version only','A flood; limit the number of calls per minute'],'Descriptions enter the prompt, so a change can inject instructions.'],
['mcpwire','A tool takes eight minutes. Which design survives a client restart?',['Return a task id and let the client poll with it','Keep the HTTP connection open with a long timeout','Send the result by whichever connection is open next','Ask the model to wait and call the tool once more'],'A durable handle outlives the connection.'],
['higgs','Who generates the pixels when Claude uses the Higgsfield connector?',['A video or image model run through Higgsfield','Claude itself, using its own image decoder','The browser, using your local graphics card','The MCP protocol, through its built-in codec'],'Claude plans and calls the tool.'],
['higgs','An agent may iterate on videos. Where do you put the credit limit?',['In a gate outside the agent that counts spend','In the prompt, with the number in bold type','In the video model, through a longer prompt','Nowhere, since the connector stops by itself'],'The connector has no built-in cap, and prompts do not guarantee.'],
['higgs','20 finals at 160 credits and 80 drafts at 70. What saves the most?',['Fewer drafts, by approving still frames first','A cheaper resolution for the twenty finals only','Longer prompts for each one of the final renders','Rendering the drafts overnight and not by day'],'Drafts are 5,600 of 8,800 credits.'],
['diffusion','What does the network predict during diffusion training?',['The noise that was added','The next word in the prompt','The file name of the image','The colour of each object'],'It is a regression on known noise.'],
['diffusion','Why do small letters come out wrong?',['Detail finer than a latent cell is lost in compression','The text encoder removes every letter from the prompt','The noise schedule ends before any letters are drawn','Models are blocked from drawing letters in pictures'],'Compositing text in code is the fix.'],
['diffusion','A clip twice as long can need four times the attention compute. Why?',['Attention compares every patch with every other patch','Each frame is generated twice to check its quality','The decoder has to run once for each pair of frames','Longer clips need a text prompt that is twice as long'],'Cost grows with the square of the token count.'],
['voice','Your voice agent feels slow. Turn detection waits 700 ms. What do you change first?',['Smarter end-of-speech detection','A larger model for better replies','A higher audio sample rate','A longer greeting message'],'That one timer eats most of an 800 ms budget.'],
['voice','A user interrupts after 4 of 12 seconds. What goes into the history?',['Only the part they heard, marked as interrupted','The full reply, since the model has produced it','Nothing, so that the model can start over fresh','A note that says the user was impolite to it'],'Otherwise the model assumes they heard everything.'],
['voice','Why prefer WebRTC over WebSocket from a phone?',['UDP media does not stall behind one lost packet','It encrypts audio, which WebSocket cannot do','It is the only protocol that can carry any audio','It sends audio as text, which uses less data'],'TCP head-of-line blocking hurts live audio.'],
['studio','10,000 tickets a day, 5x peak, 6 calls of 4 seconds each. Calls in flight at peak?',['About 14','About 140','About 1,400','About 2'],'0.12 * 5 * 6 * 4 = 14. Scale is not the hard part here.'],
['studio','Which failure in document search is most likely to reach the legal team?',['A deleted document that still answers questions','A slow answer during the busiest hour of a day','An answer that is one sentence longer than needed','A search box that ignores the letter case of words'],'Deletes must propagate before updates.'],
['studio','A PR reviewer bot has 45% accepted findings. What do you do?',['Cut the noisy categories until precision recovers','Make it report more, so that the good ones increase','Force the developers to answer each of its findings','Let it merge code, so that the findings matter more'],'Developers mute a noisy bot, and then the true findings are lost too.']
);
const DEEPQ=new Set(QS.map((_,i)=>i).filter(i=>i>=Q0));
// corrections to earlier lines
QS.forEach(q=>{if(q[1].startsWith('You must be sure the model calls some tool'))q[3]='This is the exam-guide answer. In production, the newest Claude models reject any with a 400 error.';if(q[1].startsWith('A policy says refunds'))q[3]='A rule with money attached needs code. Make the hook fail closed, or check inside the refund service.'});
CARDS.forEach(c=>{if(c[0]=='tool_choice: any')c[1]='The model must call a tool but picks which. Rejected by the newest Claude models.'});
// ------- labs
const row=(l,v,t,bad)=>`<div class="pr" style="grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) 76px"><span>${l}</span><span class="bar ${bad?'bad':''}"><i style="width:${Math.max(0,Math.min(100,v))}%"></i></span><b>${t}</b></div>`;
const sl=(id,l,a,b,v,s=1)=>`<label for="${id}">${l}: <span id="${id}v"></span></label><input type="range" id="${id}" min="${a}" max="${b}" value="${v}" step="${s}">`;
const nf=x=>Math.round(x).toLocaleString('en-US');
function calc(b,$,ctl,ids,fn){b.innerHTML=ctl+'<div class="cout" aria-live="polite" style="margin-top:16px"></div>';const d=()=>{const v={};ids.forEach(i=>v[i]=+$('#'+i).value);b.querySelector('.cout').innerHTML=fn(v,(i,t)=>{$('#'+i+'v').textContent=t})};b.oninput=d;b.onchange=d;d()}
const selc=(id,l,o)=>`<label for="${id}">${l}</label><select id="${id}">${o.map((x,i)=>`<option value="${i}">${x}</option>`).join('')}</select>`;
Object.assign(LAB2,{
budget(b,{$}){calc(b,$,sl('cap','Limit you set',1,32,4)+sl('eff','Thinking the task needs',0,30,9),['cap','eff'],(v,t)=>{t('cap',v.cap+'k tokens');t('eff',v.eff+'k tokens');const r=Math.min(v.cap,v.eff),a=Math.min(.8,v.cap-r);return row('Thinking',r/v.cap*100,r.toFixed(1)+'k')+row('Answer',a/v.cap*100,a.toFixed(1)+'k')+`<p class="out">${v.eff>=v.cap?`Limit reached. You pay $${(v.cap*.01).toFixed(2)} for no visible text.`:a<.8?'Limit reached. The answer is cut off.':`Done. Cost $${((r+a)*.01).toFixed(3)} of output.`}</p><p class="sm mute" style="margin-top:8px">Assumes an 800-token answer at $10 per million output tokens (GPT-6.2 Sol).</p>`})},
media(b,{$}){calc(b,$,sl('mv','Video',0,60,20)+sl('ma','Extra audio',0,300,60,5)+sl('mi','Image tiles',0,1000,100,10),['mv','ma','mi'],(v,t)=>{t('mv',v.mv+' min');t('ma',v.ma+' min');t('mi',v.mi);const a=v.mv*60*263,c=v.ma*60*32,i=v.mi*258,s=a+c+i;return row('Video',a/1e4,nf(a))+row('Audio',c/1e4,nf(c))+row('Images',i/1e4,nf(i))+`<p class="out">${nf(s)} of 1,000,000 tokens. ${s>1e6?'It does not fit. Split it, or sample fewer frames.':s>8e5?'It fits, but leaves little room for thinking and output.':'It fits.'}</p><p class="sm mute" style="margin-top:8px">Rates from Google's token guide: about 263 per second of video, 32 per second of audio, 258 per image tile. Newer settings vary.</p>`})},
kv(b,{$}){const M=[['Llama 3 8B',8,131072],['Llama 3 70B',70,327680]],G=[24,48,80,160,320];calc(b,$,selc('km','Model',M.map(x=>x[0]))+selc('kb','Rounding of the knobs',['16-bit','8-bit','4-bit'])+selc('kg','Memory on the card',G.map(x=>x+' GB'))+sl('kc','Tokens per user',1,128,16)+sl('ku','Users at once',1,64,8),['km','kb','kg','kc','ku'],(v,t)=>{const m=M[v.km],w=m[1]*[2,1,.5][v.kb],k=m[2]*v.kc*1000*v.ku/1e9,g=G[v.kg],s=w+k,mx=Math.max(0,Math.floor((g*.92-w)/(m[2]*v.kc*1000/1e9)));t('kc',v.kc+'k tokens');t('ku',v.ku);return row('Model',w/g*100,w.toFixed(0)+' GB',w>g)+row('Notes (KV)',k/g*100,k.toFixed(0)+' GB',s>g*.92)+`<p class="out">${w>g*.92?'The weights alone do not fit.':s>g*.92?`Out of memory. This card holds ${mx} user${mx==1?'':'s'} with that many tokens.`:`Fits. Room for ${mx} users with that many tokens.`}</p><p class="sm mute" style="margin-top:8px">Keeps 8% of the memory free. Real servers share notes between users with the same start, and do better.</p>`})},
wire(b,{$,$$}){const C=[['No token','tools/list','401 + where to find auth metadata','HTTP/1.1 401 Unauthorized\nWWW-Authenticate: Bearer resource_metadata="https://.../oauth-protected-resource"','The client needs a pointer to start OAuth.'],['Valid token, aud = billing.example.com','tools/call','401, wrong audience','HTTP/1.1 401 Unauthorized\nWWW-Authenticate: Bearer error="invalid_token"','A token for another service must be refused.'],['Good token, scope files:read','tools/call delete_file','403 + required scope','HTTP/1.1 403 Forbidden\nWWW-Authenticate: Bearer error="insufficient_scope", scope="files:write"','The client can now ask the user for more rights.'],['Good token, 8-minute render, client supports tasks','tools/call','200 + task handle','{"resultType":"task","task":{"taskId":"t_91","status":"working"}}','Save the task first, then reply.'],['Good token, order not found','tools/call','200 + empty result','{"resultType":"complete","content":[{"type":"text","text":"[]"}]}','The lookup worked. It is not an error.'],['Good token, version 2024-01-01','tools/list','Version error + supported list','{"error":{"message":"Unsupported protocol version",\n "data":{"supported":["2026-07-28"]}}}','The client retries with a version you both speak.']],A=C.map(c=>c[2]);let i=0,n=0;const d=p=>{if(i>=C.length){b.innerHTML=`<p class="big">${n} of ${C.length}</p><button class="btn act" id="wa">Again</button>`;$('#wa').onclick=()=>{i=n=0;d()};return}const c=C[i];b.innerHTML=`<p class="mute">Request ${i+1} of ${C.length}</p><pre>${c[1]}\n${c[0]}</pre><p>What do you answer?</p><div class="opts">${A.map((a,k)=>`<button class="chip ${p==null?'':k==i?'good':k==p?'wrong':''}" data-k="${k}" ${p==null?'':'disabled'}>${a}</button>`).join('')}</div><div aria-live="polite">${p==null?'':`<pre>${c[3].replace(/</g,'&lt;')}</pre><p class="out in">${c[4]}</p><button class="btn act" id="wn">Next</button>`}</div>`;if(p==null)$$('[data-k]',b).forEach(x=>x.onclick=()=>{if(+x.dataset.k==i)n++;d(+x.dataset.k)});else{$('#wn').onclick=()=>{i++;d()};$('#wn').focus({preventScroll:true})}};d()},
render(b,{$}){const R=[['720p',70],['1080p',160],['4K',280]];calc(b,$,sl('rc','Final clips (10 s)',1,50,20)+sl('rt','Drafts per clip at 720p',0,12,4)+selc('rr','Final quality',R.map(x=>x[0]))+sl('rp','Renders in parallel',1,10,1),['rc','rt','rr','rp'],(v,t)=>{t('rc',v.rc);t('rt',v.rt);t('rp',v.rp);const a=v.rc*v.rt*70,f=v.rc*R[v.rr][1],s=a+f,n=v.rc*(v.rt+1),h=Math.ceil(n/v.rp)*7/60;return row('Drafts',a/s*100,nf(a))+row('Finals',f/s*100,nf(f))+`<p class="big" style="margin-top:12px">${nf(s)} credits</p><p style="margin-top:6px">${n} renders, about ${h<1?Math.round(h*60)+' minutes':h.toFixed(1)+' hours'} of waiting. ${a>f?'Drafts cost more than finals. Approve still frames first.':'Finals are the larger share.'}</p><p class="sm mute" style="margin-top:8px">Seedance 2.5 credits as Higgsfield listed them in December 2026. Time assumes 7 minutes per render, and your plan may limit parallel jobs.</p>`})},
noise(b,{$}){const N=20,T=[],R=[];let s=7;const rnd=()=>{s=s*16807%2147483647;return s/2147483647};for(let y=0;y<N;y++)for(let x=0;x<N;x++){const box=x>=3&&x<=16&&y>=9&&y<=14,led=y==12&&[5,7,9].includes(x),ant=(x==5||x==14)&&y>=4&&y<9;T.push(led?-1:box||ant?1:-1);R.push(Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(6.283*rnd()))}let t=0;b.innerHTML=`<div class="two"><div class="nz" role="img" aria-label="Picture emerging from noise">${T.map(()=>'<i></i>').join('')}</div><div>${sl('ns','Step',0,30,0)}<p class="out" id="no2" aria-live="polite"></p><div class="row act"><button class="btn" id="np2">Play</button></div><p class="sm mute" style="margin-top:12px">Uses the real mixing formula, but the target picture is known here. A real model has to predict the noise from training.</p></div></div>`;const c=[...b.querySelectorAll('.nz i')],d=()=>{const k=+$('#ns').value,a=(k/30)**1.6;$('#nsv').textContent=k+' of 30';c.forEach((e,i)=>{const v=Math.sqrt(a)*T[i]+Math.sqrt(1-a)*R[i]*.9;e.style.opacity=Math.max(.04,Math.min(1,(v+1.3)/2.6))});$('#no2').textContent=k<8?'Mostly noise. Nothing recognisable yet.':k<18?'Large shapes appear first.':k<30?'Edges and small details settle.':'A router. Same seed and prompt give the same picture.'};$('#ns').oninput=d;$('#np2').onclick=()=>{clearInterval(t);let k=0;if(calm()){$('#ns').value=30;return d()}t=setInterval(()=>{$('#ns').value=k;d();if(k++>=30)clearInterval(t)},110)};d();stages.push(()=>clearInterval(t))},
lat(b,{$}){calc(b,$,sl('v1','Turn detection',100,1000,700,50)+sl('v2','Speech to text',50,600,200,50)+sl('v3','First LLM tokens',100,1500,400,50)+sl('v4','First audio',50,500,150,50)+sl('v5','Network',20,300,80,10),['v1','v2','v3','v4','v5'],(v,t)=>{const L=['Turn detection','Speech to text','LLM','First audio','Network'],x=[v.v1,v.v2,v.v3,v.v4,v.v5],s=x.reduce((a,c)=>a+c);x.forEach((y,i)=>t('v'+(i+1),y+' ms'));const m=x.indexOf(Math.max(...x));return `<div class="stk">${x.map((y,i)=>`<i style="flex:${y};opacity:${1-i*.17}" title="${L[i]}"></i>`).join('')}</div><p class="big" style="margin-top:12px">${s} ms</p><p style="margin-top:6px">${s<=500?'Feels natural.':s<=800?'Acceptable. People notice a short pause.':'Too slow. People will talk over it.'} Largest part: ${L[m]}, ${Math.round(x[m]/s*100)}%.</p><p class="sm mute" style="margin-top:8px">Starting values are typical orders of magnitude, not a benchmark.</p>`})},
cost(b,{$}){const P=[['Opus 5.6',4,20,.05],['Sonnet 5.6',2,10,.05],['Haiku 5.5',.1,.5,.1]];calc(b,$,selc('cm','Model',P.map(x=>x[0]))+sl('cd','Tasks per day',100,20000,2000,100)+sl('cn','Model calls per task',1,40,10)+sl('cp','Stable prefix',1,50,8)+sl('cg','New tokens per call',200,8000,2500,100),['cm','cd','cn','cp','cg'],(v,t)=>{const m=P[v.cm],n=v.cn,p=v.cp*1000,g=v.cg;t('cd',nf(v.cd));t('cn',n);t('cp',v.cp+'k tokens');t('cg',nf(g)+' tokens');const inp=n*p+g*n*(n-1)/2,wr=p+g*(n-1),rd=inp-wr,o=n*400*m[2]/1e6,a=inp*m[1]/1e6+o,c=(wr*1.25+rd*m[3])*m[1]/1e6+o,mo=30*v.cd;return row('No cache',100,'$'+nf(a*mo),a>c*3)+row('Cached',c/a*100,'$'+nf(c*mo))+`<p class="out">Per month. One task costs $${a.toFixed(3)} uncached and $${c.toFixed(3)} cached, with ${nf(inp)} input tokens in total.</p><p style="margin-top:6px">${n>=20?'History resending dominates. Cut calls or trim tool output.':c>a?'With so few calls, caching costs more than it saves.':'Caching the prefix is the first win.'}</p><p class="sm mute" style="margin-top:8px">Assumes 400 output tokens per call, every call inside the 5-minute cache life, and Haiku at its lowest list price.</p>`})}
});

const LINKS={gptsys:[["OpenAI models", "https://developers.openai.com/api/docs/models"], ["Reasoning guide", "https://developers.openai.com/api/docs/guides/reasoning"], ["GPT-5 system card", "https://openai.com/index/gpt-5-system-card/"]],gemini:[["Gemini 4 Argon model card", "https://deepmind.google/models/model-cards/gemini-4-argon/"], ["Gemini token rates", "https://ai.google.dev/gemini-api/docs/tokens"]],mcpwire:[["MCP architecture", "https://modelcontextprotocol.io/docs/learn/architecture"], ["Authorization spec", "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization"], ["Tasks extension", "https://modelcontextprotocol.io/extensions/tasks/overview"]],higgs:[["Higgsfield connector guide", "https://higgsfield.ai/blog/Generate-AI-Videos-From-Claude-with-Higgsfield-MCP"]],diffusion:[["OpenAI video generation report", "https://openai.com/index/video-generation-models-as-world-simulators/"]],voice:[["OpenAI voice agent guide", "https://developers.openai.com/api/docs/guides/voice-agents"]]};
MODS.forEach(m=>{if(LINKS[m.id])m.extra='Sources, checked December 2026: '+LINKS[m.id].map(l=>`<a href="${l[1]}">${l[0]}</a>`).join(', ')});
