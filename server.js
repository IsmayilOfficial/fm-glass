import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __filename=fileURLToPath(import.meta.url),__dirname=path.dirname(__filename);
const app=express(),PORT=Number(process.env.PORT)||3000,RAWG_KEY=process.env.RAWG_API_KEY||'';
const cache=new Map(),requests=new Map();
app.disable('x-powered-by');
app.use((_req,res,next)=>{res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()');next()});
app.get('/api/health',(_req,res)=>res.json({status:'ok',rawgConfigured:Boolean(RAWG_KEY)}));
app.get('/api/games/search',async(req,res)=>{
 const q=String(req.query.q||'').trim().slice(0,80);
 if(q.length<2)return res.status(400).json({error:'Search query must contain at least 2 characters.'});
 if(!RAWG_KEY)return res.status(503).json({error:'Game database is not configured. Add RAWG_API_KEY to your server environment.'});
 const ip=req.ip||req.socket.remoteAddress||'unknown',now=Date.now(),recent=(requests.get(ip)||[]).filter(t=>now-t<60000);
 if(recent.length>=30)return res.status(429).json({error:'Too many searches. Please wait a minute.'});
 recent.push(now);requests.set(ip,recent);
 const key=q.toLowerCase(),cached=cache.get(key);if(cached&&now-cached.time<300000)return res.json(cached.data);
 try{const url=new URL('https://api.rawg.io/api/games');url.searchParams.set('key',RAWG_KEY);url.searchParams.set('search',q);url.searchParams.set('page_size','8');url.searchParams.set('search_precise','true');
 const response=await fetch(url,{signal:AbortSignal.timeout(8000),headers:{Accept:'application/json'}});
 if(!response.ok)return res.status(response.status===429?429:502).json({error:'The game database could not complete this search.'});
 const body=await response.json(),data={results:(body.results||[]).map(g=>({id:g.id,name:g.name,released:g.released||'',background_image:g.background_image||'',rating:Number(g.rating)||0,metacritic:Number(g.metacritic)||0,genres:Array.isArray(g.genres)?g.genres.map(x=>({name:String(x.name||'').slice(0,40)})):[]}))};
 cache.set(key,{time:now,data});if(cache.size>150)cache.delete(cache.keys().next().value);return res.json(data);
 }catch{return res.status(504).json({error:'Game database timed out. Please try again.'})}
});
app.use(express.static(__dirname));app.get('*',(_req,res)=>res.sendFile(path.join(__dirname,'index.html')));
app.listen(PORT,'0.0.0.0',()=>console.log(`FM Glass listening on port ${PORT}`));
