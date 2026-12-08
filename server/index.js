import 'dotenv/config';
import express from 'express';
import PDFDocument from 'pdfkit';
import crypto from 'node:crypto';
import {createClient} from '@supabase/supabase-js';
import {createNurseryHandler,nurseryEnabled} from './nursery-ai.js';

const app=express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({limit:'3mb'}));
app.use((req,res,next)=>{res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');next()});
const required=['SUPABASE_URL','SUPABASE_ANON_KEY','SUPABASE_SERVICE_ROLE_KEY','AZURE_TENANT_ID','AZURE_CLIENT_ID','AZURE_CLIENT_SECRET','SENDER_MAILBOX','DEXXTER_INBOX','ALLOWED_USER_EMAIL'];
const missing=required.filter(k=>!process.env[k]);
if(missing.length) console.warn('Configuration incomplete. Missing:',missing.join(', '));
const supabase=(!missing.includes('SUPABASE_URL')&&!missing.includes('SUPABASE_SERVICE_ROLE_KEY'))?createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{autoRefreshToken:false,persistSession:false}}):null;
const authClient=(!missing.includes('SUPABASE_URL')&&!missing.includes('SUPABASE_ANON_KEY'))?createClient(process.env.SUPABASE_URL,process.env.SUPABASE_ANON_KEY,{auth:{autoRefreshToken:false,persistSession:false}}):null;
const money=(value)=>`EUR ${value.toFixed(2).replace('.',',')}`;
const clampText=(value,length=180)=>String(value??'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,length);
const emailOK=s=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const round2=n=>Math.round((n+Number.EPSILON)*100)/100;
function validateProposal(input){
 if(!input||typeof input!=='object')throw Error('Factuurvoorstel ontbreekt.');
 const invoiceId=clampText(input.id,80),ref=clampText(input.ref,80),client=clampText(input.client,160);
 if(!/^[\w-]{8,80}$/.test(invoiceId)||!ref||!client)throw Error('Ongeldig voorstel of klant.');
 if(!Array.isArray(input.lines)||input.lines.length===0||input.lines.length>120)throw Error('Factuurvoorstel moet 1–120 regels bevatten.');
 const lines=input.lines.map(line=>{
  const title=clampText(line.description,250),date=clampText(line.date,20),quantity=Number(line.quantity),unitPrice=Number(line.unitPrice);
  if(!title||!Number.isFinite(quantity)||!Number.isFinite(unitPrice)||quantity<=0||quantity>100000||unitPrice<0||unitPrice>1000000)throw Error('Ongeldige regel in het voorstel.');
  return {title,date,quantity,unitPrice,total:round2(quantity*unitPrice)};
 });
 const total=round2(lines.reduce((sum,l)=>sum+l.total,0));
 if(total>100000000)throw Error('Totaal te groot.');
 return {invoiceId,ref,client,address:clampText(input.address,250),vat:clampText(input.vat,40),note:clampText(input.note,200),date:clampText(input.date,20),lines,total};
}
async function pdfForProposal(p){
 return new Promise((resolve,reject)=>{
  const doc=new PDFDocument({size:'A4',margin:48,info:{Title:'Concept '+p.ref,Author:'Semper Viridi'}});
  const chunks=[];doc.on('data',c=>chunks.push(c));doc.on('end',()=>resolve(Buffer.concat(chunks)));doc.on('error',reject);
  doc.fillColor('#173e32').fontSize(18).text('SEMPER VIRIDI');
  doc.fillColor('#333333').fontSize(10).text('FACTUURVOORSTEL — GEEN DEFINITIEVE FACTUUR');
  doc.moveDown().fontSize(10).text('Referentie: '+p.ref).text('Datum: '+p.date).text('Klant: '+p.client).text('Adres: '+p.address).text('Btw-nummer klant: '+p.vat);
  if(p.note)doc.text('Opmerking: '+p.note);
  doc.moveDown().font('Helvetica-Bold').text('Werkuren, materialen en planten').font('Helvetica');
  for(const l of p.lines){if(doc.y>705)doc.addPage();doc.moveDown(.5).text(`${l.date}  ${l.title}`,{width:500}).text(`${l.quantity} × ${money(l.unitPrice)} = ${money(l.total)}`,{align:'right'});}
  doc.moveDown().font('Helvetica-Bold').fontSize(13).text('Totaal excl. btw: '+money(p.total),{align:'right'});
  doc.moveDown().font('Helvetica').fontSize(9).fillColor('#666666').text('Conceptdocument voor interne beoordeling door Dexxter. Btw-regime, factuurnummer en definitieve uitgifte moeten in Dexxter worden gecontroleerd. Niet rechtstreeks aan de eindklant verzenden.');
  doc.end();
 });
}
async function requireUser(req,res,next){
 if(!authClient)return res.status(503).json({error:'Authenticatie niet geconfigureerd.'});
 const token=(req.headers.authorization||'').match(/^Bearer (.+)$/)?.[1];
 if(!token)return res.status(401).json({error:'Meld je aan om te verzenden.'});
 const {data,error}=await authClient.auth.getUser(token);
 if(error||!data?.user)return res.status(401).json({error:'Ongeldige sessie.'});
 if(data.user.email?.toLowerCase()!==process.env.ALLOWED_USER_EMAIL?.toLowerCase())return res.status(403).json({error:'Geen toegang tot deze mailbox.'});
 req.user=data.user;next();
}
// Hosted state API. Every route requires a verified Supabase session for the allowed account.
app.get('/api/state',requireUser,async(req,res)=>{
 if(!supabase)return res.status(503).json({error:'Database is niet ingesteld.'});
 const {data,error}=await supabase.from('business_state').select('state,revision').eq('owner_id',req.user.id).maybeSingle();
 if(error)return res.status(500).json({error:'Kan bedrijfsgegevens niet lezen.'});
 res.json({state:data?.state||{},revision:data?.revision||0});
});
app.put('/api/state',requireUser,async(req,res)=>{
 if(!supabase)return res.status(503).json({error:'Database is niet ingesteld.'});
 const {state,revision}=req.body||{};
 if(!state||typeof state!=='object'||Array.isArray(state)||!Number.isSafeInteger(revision)||revision<0)return res.status(400).json({error:'Ongeldige opslagaanvraag.'});
 const fields=['clients','jobs','events','tasks','entries','articles','quotes','invoices','machines','machineLogs','settings'];
 if(Object.keys(state).some(k=>!fields.includes(k))||fields.some(k=>k!=='settings'&&state[k]!==undefined&&!Array.isArray(state[k])))return res.status(400).json({error:'Ongeldige gegevensstructuur.'});
 if(JSON.stringify(state).length>2500000)return res.status(413).json({error:'Opslaglimiet overschreden.'});
 const {data,error}=await supabase.rpc('update_business_state',{p_owner:req.user.id,p_expected:revision,p_state:state});
 if(error)return res.status(500).json({error:'Opslaan is mislukt.'});
 if(data===null)return res.status(409).json({error:'De gegevens zijn ondertussen op een ander toestel aangepast. Vernieuw eerst om wijzigingen te controleren.'});
 res.json({revision:data,ok:true});
});
const tokenHash=s=>crypto.createHash('sha256').update(s).digest('hex');
app.post('/api/portal-links',requireUser,async(req,res)=>{
 if(!process.env.APP_ORIGIN?.startsWith('https://'))return res.status(503).json({error:'Klantenportaal staat nog uit tot de veilige publieke APP_ORIGIN is ingesteld.'});
 if(!supabase)return res.status(503).json({error:'Database is niet ingesteld.'});
 const clientId=clampText(req.body?.clientId,80);
 const {data:record,error:readError}=await supabase.from('business_state').select('state').eq('owner_id',req.user.id).maybeSingle();
 if(readError||!record?.state?.clients?.some(c=>c.id===clientId))return res.status(400).json({error:'Onbekende klant.'});
 const token=crypto.randomBytes(32).toString('base64url');
 const {error}=await supabase.from('portal_links').insert({owner_id:req.user.id,client_id:clientId,token_hash:tokenHash(token),expires_at:new Date(Date.now()+14*86400000).toISOString()});
 if(error)return res.status(500).json({error:'Klantlink kon niet worden gemaakt.'});
 const base=(process.env.APP_ORIGIN||`${req.protocol}://${req.get('host')}`).replace(/\/$/,'');
 res.json({url:`${base}/portal.html#${token}`,expiresDays:14});
});
app.get('/api/portal/:token',async(req,res)=>{
 if(!supabase)return res.status(503).json({error:'Portaal is nog niet online ingesteld.'});
 const token=req.params.token;
 if(!/^[A-Za-z0-9_-]{30,100}$/.test(token))return res.status(404).json({error:'Link niet gevonden.'});
 const {data:link}=await supabase.from('portal_links').select('owner_id,client_id,expires_at,revoked_at').eq('token_hash',tokenHash(token)).maybeSingle();
 if(!link||link.revoked_at||Date.parse(link.expires_at)<Date.now())return res.status(404).json({error:'De link is verlopen of ingetrokken.'});
 const {data:r}=await supabase.from('business_state').select('state').eq('owner_id',link.owner_id).maybeSingle();
 const st=r?.state||{};
 const client=(st.clients||[]).find(c=>c.id===link.client_id);
 if(!client)return res.status(404).json({error:'Klant niet gevonden.'});
 const jobs=(st.jobs||[]).filter(j=>j.clientId===link.client_id);
 const ids=new Set(jobs.map(j=>j.id));
 // Only non-sensitive public summaries; no internal costs, full notes, other customers.
 res.json({client:{name:client.name},jobs:jobs.map(j=>({id:j.id,title:j.title,status:j.status})),events:(st.events||[]).filter(e=>e.clientId===link.client_id||ids.has(e.jobId)).map(e=>({date:e.date,start:e.start,title:e.title})),quotes:(st.quotes||[]).filter(q=>q.clientId===link.client_id&&q.status==='sent').map(q=>({number:q.number,date:q.date,total:q.total,status:q.status})),invoices:(st.invoices||[]).filter(i=>i.clientId===link.client_id&&i.status==='final').map(i=>({number:i.number,date:i.date,total:i.total,status:i.status}))});
});
app.get('/api/config',(req,res)=>res.json({supabaseUrl:process.env.SUPABASE_URL||'',supabaseAnonKey:process.env.SUPABASE_ANON_KEY||'',sender:process.env.SENDER_MAILBOX||'',available:process.env.ENABLE_DEXXTER_SEND==='true'&&missing.length===0,cloudReady:!!(supabase&&authClient),nurseryAiReady:!!(supabase&&authClient)&&nurseryEnabled()}));
app.get('/api/health',(req,res)=>res.json({status:'ok',cloudConfigured:!!(supabase&&authClient),mailEnabled:process.env.ENABLE_DEXXTER_SEND==='true'&&missing.length===0}));
app.post('/api/nursery/chat',requireUser,createNurseryHandler());
app.get('/api/dispatches',requireUser,async(req,res)=>{
 try{
  const {data,error}=await supabase.from('mail_dispatch').select('invoice_id,status,created_at,updated_at,error_message').eq('owner_id',req.user.id).order('created_at',{ascending:false}).limit(100);
  if(error)throw error;res.json({dispatches:data});
 }catch(e){res.status(500).json({error:'Kan verzendregister niet laden.'})}
});
async function graphAccessToken(){
 const params=new URLSearchParams({client_id:process.env.AZURE_CLIENT_ID,client_secret:process.env.AZURE_CLIENT_SECRET,scope:'https://graph.microsoft.com/.default',grant_type:'client_credentials'});
 const response=await fetch(`https://login.microsoftonline.com/${encodeURIComponent(process.env.AZURE_TENANT_ID)}/oauth2/v2.0/token`,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:params,signal:AbortSignal.timeout(15000)});
 const json=await response.json();if(!response.ok||!json.access_token)throw Error('Microsoft token ophalen mislukt ('+response.status+').');return json.access_token;
}
app.post('/api/send-dexxter',requireUser,async(req,res)=>{
 if(process.env.ENABLE_DEXXTER_SEND!=='true'||missing.length)return res.status(503).json({error:'Dexxter-verzending staat uit of is nog niet geconfigureerd.'});
 let p;try{p=validateProposal(req.body)}catch(e){return res.status(400).json({error:e.message})}
 let pdf;try{pdf=await pdfForProposal(p)}catch(e){return res.status(500).json({error:'PDF kon niet worden opgebouwd.'})}
 if(pdf.length>=2_500_000)return res.status(413).json({error:'PDF is te groot voor eenvoudige Graph-bijlage.'});
 const hash=crypto.createHash('sha256').update(JSON.stringify(p)).digest('hex');
 // The unique constraint is the idempotency lock, across processes/devices.
 const {error:insertError}=await supabase.from('mail_dispatch').insert({owner_id:req.user.id,invoice_id:p.invoiceId,document_sha256:hash,status:'sending',recipient:process.env.DEXXTER_INBOX,sender:process.env.SENDER_MAILBOX});
 if(insertError){if(insertError.code==='23505')return res.status(409).json({error:'Dit voorstel is eerder aangeboden voor verzending. Controleer het verzendregister; geen automatische tweede poging.'});return res.status(500).json({error:'Verzendregister niet beschikbaar; niets verstuurd.'})}
 try{
  const token=await graphAccessToken();
  const graph=await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(process.env.SENDER_MAILBOX)}/sendMail`,{
   method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
   body:JSON.stringify({message:{subject:`Semper Viridi — CONCEPT ${p.ref} — ${p.client}`,
    body:{contentType:'Text',content:`Factuurvoorstel ${p.ref} voor ${p.client} in bijlage. Dit is een concept. Gelieve de definitieve verwerking en eventuele Peppol-verzending in Dexxter te controleren.\n\nSemper Viridi`},
    toRecipients:[{emailAddress:{address:process.env.DEXXTER_INBOX}}],
    attachments:[{'@odata.type':'#microsoft.graph.fileAttachment',name:`concept-${p.ref.replace(/[^\w-]/g,'_')}.pdf`,contentType:'application/pdf',contentBytes:pdf.toString('base64')}]},saveToSentItems:true}),signal:AbortSignal.timeout(20000)
  });
  if(graph.status!==202){const description=(await graph.text()).slice(0,400);await supabase.from('mail_dispatch').update({status:'failed',graph_status:graph.status,error_message:description,updated_at:new Date().toISOString()}).eq('owner_id',req.user.id).eq('invoice_id',p.invoiceId);return res.status(502).json({error:`Microsoft Graph weigerde het bericht (${graph.status}). Controleer het register vóór een nieuwe poging.`})}
  const {error:updated}=await supabase.from('mail_dispatch').update({status:'accepted',graph_status:202,updated_at:new Date().toISOString()}).eq('owner_id',req.user.id).eq('invoice_id',p.invoiceId);
  if(updated)return res.status(202).json({status:'accepted',warning:'Graph accepteerde het bericht, maar het register kon niet worden bijgewerkt. Niet opnieuw versturen.'});
  res.status(202).json({status:'accepted',message:'Microsoft Graph heeft het bericht geaccepteerd. Controleer ontvangst in Dexxter.'});
 }catch(e){
  // Network timeout may occur AFTER Graph accepted the send. Never retry automatically.
  await supabase.from('mail_dispatch').update({status:'uncertain',error_message:clampText(e.message,300),updated_at:new Date().toISOString()}).eq('owner_id',req.user.id).eq('invoice_id',p.invoiceId);
  res.status(502).json({error:'Verzendresultaat onzeker. Controleer Outlook Verzonden items en Dexxter voordat je iets opnieuw verstuurt.'});
 }
});
app.use(express.static('public',{extensions:['html']}));
app.use((err,req,res,next)=>res.status(500).json({error:'Interne serverfout.'}));
app.listen(Number(process.env.PORT)||3000,()=>console.log('Semper Viridi server listening'));
