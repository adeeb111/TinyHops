// The four tracks, and the stages in them. This file has the last word on the order of all lessons.
const TRACKS=[
['Understand AI','For everyone','lightbulb','What it is, how it learns, how to live with it, and the old questions behind it.',[
 ['The basics','No background needed. Start here even if you have used AI for years.',['whatai','learns','neural','words','models'],'sprout'],
 ['Living with AI','What to hand over, how to check it, and how to stay safe.',['delegate','verify','safety','career'],'shield-check'],
 ['Security: how attacks really happen','How people get in, how banks are robbed today, and why an AI refuses to help you build an attack tool.',['breakin','banks','aisec'],'shield-alert'],
 ['Big questions','Can a machine think, and what should it want? Philosophy, without a beard.',['mind','values'],'scale']]],
['Use it well','For everyone','target','Better answers, from your own documents, and how to know that they are better.',[
 ['Make it useful','Give a model the right information and instructions, and check its work.',['rag','prompts','context','evals'],'target']]],
['Look inside','For curious people','cpu','What happens between your question and the answer. And build a small model yourself.',[
 ['Inside the big models','From one word looking at another to a data centre full of cards.',['gpt','gptsys','gemini','serving','open','small','paper'],'cpu'],
 ['Build your own model','First a tiny one that you understand completely. Then the big ones, and how to fit one to your own job.',['tinyown','bigown','yours'],'hammer'],
 ['Pictures and voice','The same ideas, for the eye and the ear.',['diffusion','voice'],'image'],
 ['Other ways to learn and reason','Not everything is a language model.',['search','stream','forget','belief'],'compass']]],
['Build with it','For builders','blocks','From one call to a model to a whole system. With real apps as examples.',[
 ['Code and the first call','You don\'t have to write code to understand it.',['langs','api'],'code-xml'],
 ['Models that do things','Tools, agents, MCP, and what keeps them on the road.',['agentic','tools','agents','skills','memory','mcpwire','higgs','code','frames'],'bot'],
 null,
 ['Think like an architect','Design a whole system, and defend it.',['studio'],'building-2']]]];
{const old=PATH.find(p=>p[2].includes('anatomy'));TRACKS[3][4][2]=[old[0],old[1],old[2],'blocks'];
PATH.splice(0,PATH.length,...TRACKS.flatMap(t=>t[4]));ORDER.splice(0,ORDER.length,...PATH.flatMap(p=>p[2]));MODS.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id))}
const trackOf=id=>TRACKS.findIndex(t=>t[4].some(p=>p[2].includes(id)));
