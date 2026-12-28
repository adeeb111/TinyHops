// The six tracks, and the stages in them. This file has the last word on the order of all lessons.
const TRACKS=[
['Understand AI','For everyone','lightbulb','What it is, how it learns, how to live with it, and the old questions behind it.',[
 ['The basics','No background needed. Start here even if you have used AI for years.',['whatai','learns','neural','words','models'],'sprout'],
 ['Living with AI','What to hand over, how to check it, and how to stay safe.',['delegate','verify','real','feeds','safety','career'],'shield-check'],
 ['Security: how attacks really happen','How people get in, how banks are robbed today, and why an AI refuses to help you build an attack tool.',['breakin','banks','aisec'],'shield-alert'],
 ['Big questions','Can a machine think, and what should it want? Philosophy, without a beard.',['mind','values'],'scale']]],
['Use it well','For everyone','target','Better answers, from your own documents, and how to know that they are better.',[
 ['Make it useful','Give a model the right information and instructions, and check its work.',['rag','prompts','context','evals'],'target']]],
['Look inside','For curious people','cpu','What happens between your question and the answer. And build a small model yourself.',[
 ['Inside the big models','From one word looking at another to a data centre full of cards.',['gpt','gptsys','gemini','serving','open','small','paper'],'cpu'],
 ['Build your own model','First a tiny one that you understand completely. Then the big ones, and how to fit one to your own job.',['tinyown','bigown','yours'],'hammer'],
 ['Not every model writes word by word','Two that work differently, and what each of them is good for.',['allatonce','decide'],'split'],
 ['Pictures and voice','The same ideas, for the eye and the ear.',['diffusion','voice'],'image']]],
['Build with it','For builders','blocks','From one call to a model to a whole system.',[
 ['Code and the first call','You don\'t have to write code to understand it.',['langs','api'],'code-xml'],
 ['Models that do things','Tools, memory, and what keeps them on the road.',['agentic','tools','agents','screen','skills','memory','code','loops','frames'],'bot'],
 ['How agents talk','MCP, A2A, AP2 and the others: who speaks which language with whom.',['mcpwire','higgs','a2a','ap2','agui','protos'],'waypoints'],
 ['Think like an architect','Design a whole system, and defend it.',['studio'],'building-2'],
 ['How do they do that?','Cool apps, opened up. One trick at a time.',['clip'],'lightbulb']]],
['Beyond the basics','For the curious','brain','How intelligence works beyond today\'s language models. Move something, and watch what happens.',[
 ['Knowledge and reasoning','Can a machine understand how things belong together?',['onto','rules','cause','belief'],'network'],
 ['Learning from experience','Can it get better without a teacher?',['rl','easy','stream','forget'],'sprout'],
 ['Minds that are built differently','Is there intelligence without a language model?',['worldm','cogarch','neurosym','squeeze'],'brain'],
 ['Planning and cooperating','How do machines plan, look back and get along?',['search','reflect','swarm','trust'],'users'],
 ['Small, open and honest','Can you shrink it, look inside, and fool it?',['shrink','interp','fool'],'eye'],
 ['The frontier','Solutions that nobody designed, and questions that no machine can answer.',['evolve','limits'],'flask-conical'],
 ['What comes next','General, singular, or just very useful? And who works for whom?',['agi','selfimp','singular','hire'],'compass']]],
['Real projects','Made and maintained with AI','hammer','Six apps, an assistant and a team of agents. What they are for, how they think, what was hard, and who looks after them.',[
 ['How it is done','From an idea to an app that people download.',['made','anatomy'],'sprout'],
 ['Six apps','Each one solves a problem that somebody has every week.',['adeebometer','pdfbrick','veraxfer','scenebrick','lifethrift','topogram'],'blocks'],
 ['A brain and a team','An assistant without a language model, and agents that look after the rest.',['mindbot','doors'],'bot']]]];
{PATH.splice(0,PATH.length,...TRACKS.flatMap(t=>t[4]));ORDER.splice(0,ORDER.length,...PATH.flatMap(p=>p[2]));MODS.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id))}
const trackOf=id=>TRACKS.findIndex(t=>t[4].some(p=>p[2].includes(id)));
