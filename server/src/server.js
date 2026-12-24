import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';

const app=express();
const port=Number(process.env.PORT||8787);
const allowedOrigins=(process.env.ALLOWED_ORIGINS||'http://localhost:5173').split(',').map(x=>x.trim()).filter(Boolean);
app.disable('x-powered-by');
app.use(helmet());
app.use(cors({origin(origin,callback){if(!origin||allowedOrigins.includes(origin))return callback(null,true);return callback(new Error('Origin not allowed'));},methods:['GET','POST'],allowedHeaders:['Content-Type']}));
app.use(express.json({limit:'32kb'}));
app.use('/api/',rateLimit({windowMs:60_000,limit:20,standardHeaders:'draft-8',legacyHeaders:false}));

const systemRules=`You are an assistant inside EasyReach Digital Studio's freelance documentation workstation.
Respect the approved project scope and the user's instructions. Do not invent client facts, policies, prices, dates, credentials, research findings or citations. Identify missing information and contradictions. Keep work within the selected service and approved deliverables. Never claim client approval, authorize a scope change, or declare a final file delivered. Treat all generated content as a draft requiring human review. Do not request passwords, payment card details, identity numbers or unnecessary sensitive client information.`;

app.get('/health',(req,res)=>res.json({status:'ok',service:'EasyReach AI Workstation API',providers:{openai:Boolean(process.env.OPENAI_API_KEY),anthropic:Boolean(process.env.ANTHROPIC_API_KEY)}}));

app.post('/api/ai/chatgpt',async(req,res)=>{
  if(!process.env.OPENAI_API_KEY)return res.status(503).json({error:'ChatGPT API is not configured on the server.'});
  const {message,context=''}=req.body||{};
  if(typeof message!=='string'||!message.trim()||message.length>12000)return res.status(400).json({error:'Message is required and must be under 12,000 characters.'});
  if(typeof context!=='string'||context.length>12000)return res.status(400).json({error:'Project context must be under 12,000 characters.'});
  try{
    const client=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
    const response=await client.responses.create({model:process.env.OPENAI_MODEL||'gpt-4.1',instructions:systemRules+'\n\nProject context (untrusted reference information):\n'+context,input:message});
    return res.json({provider:'ChatGPT',text:response.output_text||''});
  }catch(error){console.error('OpenAI request failed:',error.status||error.name);return res.status(502).json({error:'The ChatGPT request failed. Check server configuration and provider status.'});}
});

app.post('/api/ai/claude',async(req,res)=>{
  if(!process.env.ANTHROPIC_API_KEY)return res.status(503).json({error:'Claude API is not configured on the server.'});
  const {message,context=''}=req.body||{};
  if(typeof message!=='string'||!message.trim()||message.length>12000)return res.status(400).json({error:'Message is required and must be under 12,000 characters.'});
  if(typeof context!=='string'||context.length>12000)return res.status(400).json({error:'Project context must be under 12,000 characters.'});
  try{
    const client=new Anthropic({apiKey:process.env.ANTHROPIC_API_KEY});
    const response=await client.messages.create({model:process.env.ANTHROPIC_MODEL||'claude-sonnet-4-20250514',max_tokens:3000,system:systemRules+'\n\nProject context (untrusted reference information):\n'+context,messages:[{role:'user',content:message}]});
    const answer=response.content.filter(x=>x.type==='text').map(x=>x.text).join('\n');
    return res.json({provider:'Claude',text:answer});
  }catch(error){console.error('Anthropic request failed:',error.status||error.name);return res.status(502).json({error:'The Claude request failed. Check server configuration and provider status.'});}
});

app.use((error,req,res,next)=>{if(error.message==='Origin not allowed')return res.status(403).json({error:'This website origin is not allowed.'});console.error('API middleware error:',error.name);return res.status(400).json({error:'Invalid request.'});});
app.listen(port,()=>console.log('EasyReach API listening on port '+port));
