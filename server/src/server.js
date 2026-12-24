import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { createClient } from '@supabase/supabase-js';

const app=express();
const port=Number(process.env.PORT||8787);
const allowedOrigins=(process.env.ALLOWED_ORIGINS||'http://localhost:5173').split(',').map(x=>x.trim()).filter(Boolean);
app.disable('x-powered-by');
app.use(helmet());
app.use(cors({origin(origin,callback){if(!origin||allowedOrigins.includes(origin))return callback(null,true);return callback(new Error('Origin not allowed'));},methods:['GET','POST','PUT','DELETE','OPTIONS'],allowedHeaders:['Content-Type','Authorization']}));
app.use(express.json({limit:'32kb'}));
app.use('/api/',rateLimit({windowMs:60_000,limit:20,standardHeaders:'draft-8',legacyHeaders:false}));


const allowedRecordTypes=new Set(['clients','projects','employee_tasks','master_prompts','qa_reviews','documents']);
const supabaseReady=Boolean(process.env.SUPABASE_URL&&process.env.SUPABASE_ANON_KEY);
function createUserClient(token){
  return createClient(process.env.SUPABASE_URL,process.env.SUPABASE_ANON_KEY,{global:{headers:{Authorization:'Bearer '+token}},auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
}
async function requireUser(req,res,next){
  if(!supabaseReady)return res.status(503).json({error:'Cloud storage is not configured on the server.'});
  const header=req.headers.authorization||'';
  const token=header.startsWith('Bearer ')?header.slice(7):'';
  if(!token)return res.status(401).json({error:'Sign in is required.'});
  try{
    const client=createUserClient(token);
    const {data,error}=await client.auth.getUser(token);
    if(error||!data?.user)return res.status(401).json({error:'Your session is invalid or expired. Please sign in again.'});
    req.user=data.user;req.supabase=client;return next();
  }catch(error){return res.status(401).json({error:'Could not verify your sign-in session.'});}
}

const systemRules=`You are an assistant inside EasyReach Digital Studio's freelance documentation workstation.
Respect the approved project scope and the user's instructions. Do not invent client facts, policies, prices, dates, credentials, research findings or citations. Identify missing information and contradictions. Keep work within the selected service and approved deliverables. Never claim client approval, authorize a scope change, or declare a final file delivered. Treat all generated content as a draft requiring human review. Do not request passwords, payment card details, identity numbers or unnecessary sensitive client information.`;

app.get('/health',(req,res)=>res.json({status:'ok',service:'EasyReach AI Workstation API',providers:{openai:Boolean(process.env.OPENAI_API_KEY),anthropic:Boolean(process.env.ANTHROPIC_API_KEY)},cloudStorageConfigured:supabaseReady}));


app.get('/api/records/:type',requireUser,async(req,res)=>{
  const type=req.params.type;if(!allowedRecordTypes.has(type))return res.status(400).json({error:'Unknown record category.'});
  const {data,error}=await req.supabase.from('workspace_records').select('record_id,data,updated_at').eq('record_type',type).order('updated_at',{ascending:false}).limit(500);
  if(error){console.error('Cloud record read failed:',error.code||error.name);return res.status(502).json({error:'Could not load cloud records.'});}
  return res.json({records:(data||[]).map(row=>({id:row.record_id,...row.data,updatedAt:row.updated_at}))});
});
app.put('/api/records/:type/:id',requireUser,async(req,res)=>{
  const {type,id}=req.params;if(!allowedRecordTypes.has(type))return res.status(400).json({error:'Unknown record category.'});
  if(!/^[a-zA-Z0-9_-]{1,100}$/.test(id))return res.status(400).json({error:'Record ID format is invalid.'});
  const data=req.body?.data;if(!data||typeof data!=='object'||Array.isArray(data)||JSON.stringify(data).length>50000)return res.status(400).json({error:'Record data must be an object under 50 KB.'});
  const {data:row,error}=await req.supabase.from('workspace_records').upsert({user_id:req.user.id,record_type:type,record_id:id,data},{onConflict:'user_id,record_type,record_id'}).select('record_id,updated_at').single();
  if(error){console.error('Cloud record save failed:',error.code||error.name);return res.status(502).json({error:'Could not save cloud record.'});}
  return res.json({saved:true,id:row.record_id,updatedAt:row.updated_at});
});
app.delete('/api/records/:type/:id',requireUser,async(req,res)=>{
  const {type,id}=req.params;if(!allowedRecordTypes.has(type))return res.status(400).json({error:'Unknown record category.'});
  const {error}=await req.supabase.from('workspace_records').delete().eq('record_type',type).eq('record_id',id);
  if(error){console.error('Cloud record delete failed:',error.code||error.name);return res.status(502).json({error:'Could not delete cloud record.'});}
  return res.json({deleted:true});
});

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
