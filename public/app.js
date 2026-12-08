'use strict';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>new Intl.NumberFormat('nl-BE',{style:'currency',currency:'EUR'}).format(Number(n)||0);
const dateString=d=>{let y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),dd=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${dd}`};
const today=()=>dateString(new Date()); const nextDate=(str,n)=>{let d=new Date(`${str}T12:00:00`);d.setDate(d.getDate()+n);return dateString(d)};
const niceDate=s=>s?new Date(`${s}T12:00:00`).toLocaleDateString('nl-BE',{day:'numeric',month:'short',year:'numeric'}):'—';
const weekdays=['zo','ma','di','wo','do','vr','za'];
const uid=()=>globalThis.crypto?.randomUUID?.()||('id'+Date.now()+Math.random().toString(36).slice(2));
const initState=()=>({clients:[],jobs:[],events:[],tasks:[],entries:[],articles:[],quotes:[],invoices:[],machines:[],machineLogs:[],settings:{documentCounters:{quotes:{},invoices:{}},hourlyRate:45,internalCost:24,company:'Semper Viridi',vatNumber:'BE1007568296',address:'Molenstraat 80',dexxter:'income.134732d37ccbb2@inbound.dexxter.be'}});
// EXAMPLE DATA: isolated, fictitious records only (prefix example-)
const examplePrefix='example-';
function exampleRecords(){
 const d=n=>nextDate(today(),n);
 return {
 clients:[
  {id:'example-client-1',name:'DEMO — Familie Peeters',email:'peeters@example.com',phone:'0499 00 00 01',vat:'',address:'Voorbeeldstraat 12, 2800 Mechelen'},
  {id:'example-client-2',name:'DEMO — Kantoor Groen',email:'groen@example.com',phone:'0499 00 00 02',vat:'BE0123456789',address:'Demolaan 8, 2000 Antwerpen'},
  {id:'example-client-3',name:'DEMO — Mevrouw Janssens',email:'janssens@example.com',phone:'0499 00 00 03',vat:'',address:'Tuinpad 4, 2840 Rumst'}
 ],
 jobs:[
  {id:'example-job-1',title:'DEMO — Tuinonderhoud Peeters',clientId:'example-client-1',address:'Voorbeeldstraat 12, Mechelen',budget:950,status:'Bezig',parts:[{id:'example-part-1',name:'Bestrating terras',status:'Voorbereiden',notes:'Ondergrond controleren; hoeveelheden ter plaatse bevestigen.',packing:[{id:'example-part-item-1',title:'Trilplaat',done:true},{id:'example-part-item-2',title:'Waterpas of laser',done:false},{id:'example-part-item-3',title:'Kruiwagen',done:false}]}]},
  {id:'example-job-2',title:'DEMO — Borderaanleg Kantoor Groen',clientId:'example-client-2',address:'Demolaan 8, Antwerpen',budget:2400,status:'Gepland',parts:[{id:'example-part-2',name:'Aanplant vasteplantenborder',status:'Voorbereiden',notes:'Beplantingsplan en aantallen controleren.',packing:[{id:'example-part-item-4',title:'Spade en plantschop',done:true},{id:'example-part-item-5',title:'Plantplan',done:false},{id:'example-part-item-6',title:'Potgrond / bodemverbeteraar',done:false},{id:'example-part-item-7',title:'Kruiwagen',done:false}]}]},
  {id:'example-job-3',title:'DEMO — Gazonrenovatie Janssens',clientId:'example-client-3',address:'Tuinpad 4, Rumst',budget:1250,status:'Gepland'}
 ],
 events:[
  {id:'example-event-1',title:'DEMO — Plaatsbezoek nieuwe border',date:d(0),start:'10:00',end:'11:00',clientId:'example-client-2',jobId:'example-job-2',note:'Opmeten en beplanting bespreken',location:'Demolaan 8, Antwerpen',packing:[{id:'example-pack-1',title:'Meetlint',done:false},{id:'example-pack-2',title:'Notitieboek',done:true},{id:'example-pack-3',title:'Bodemstaalzakjes',done:false}]},
  {id:'example-event-2',title:'DEMO — Onderhoud tuin Peeters',date:d(1),start:'08:00',end:'12:00',clientId:'example-client-1',jobId:'example-job-1',note:'Haag en borders onderhouden. Toegang via zijpoort.',packing:[{id:'example-pack-4',title:'Haagschaar',done:false},{id:'example-pack-5',title:'Bladblazer',done:false},{id:'example-pack-6',title:'Afvalzakken',done:true}]},
  {id:'example-event-3',title:'DEMO — Gazon beoordelen',date:d(2),start:'14:30',end:'15:15',clientId:'example-client-3',jobId:'example-job-3',note:'Bodem en mosvorming bekijken'},
  {id:'example-event-4',title:'DEMO — Materiaal ophalen',date:d(4),start:'09:00',end:'09:30',clientId:'',jobId:'',note:'Snelle afspraak zonder klant'}
 ],
 tasks:[
  {id:'example-task-1',title:'DEMO — Offerte border versturen',date:d(1),clientId:'example-client-2',note:'Plantenlijst controleren',done:false,priority:'hoog',owner:'Simon',jobId:'example-job-2',stages:[{id:'example-stage-1',title:'Inmeting en klantwensen',date:d(-2),done:true,note:'Opmeting is gebeurd'},{id:'example-stage-2',title:'Plantenlijst en kostprijs',date:d(0),done:false,note:''},{id:'example-stage-3',title:'Offerte opstellen',date:d(1),done:false,note:''},{id:'example-stage-4',title:'Offerte versturen',date:d(1),done:false,note:''}]},
  {id:'example-task-2',title:'DEMO — Bestelling potgrond plaatsen',date:d(3),clientId:'',note:'Eigen bedrijf',done:false,priority:'normaal',owner:'Simon',stages:[{id:'example-stage-5',title:'Voorraad controleren',date:d(1),done:false,note:''},{id:'example-stage-6',title:'Prijzen vergelijken',date:d(2),done:false,note:''},{id:'example-stage-7',title:'Bestelling plaatsen',date:d(3),done:false,note:''}]},
  {id:'example-task-3',title:'DEMO — Foto’s tuinonderhoud doorsturen',date:d(-1),clientId:'example-client-1',note:'Openstaande deadline',done:false,priority:'dringend',owner:'Simon',jobId:'example-job-1',stages:[{id:'example-stage-8',title:'Foto’s selecteren',date:d(-2),done:true,note:''},{id:'example-stage-9',title:'Bericht aan klant sturen',date:d(-1),done:false,note:''}]}
 ],
 articles:[
  {id:'example-article-1',name:'DEMO — Tuinonderhoud',kind:'arbeid',unit:'uur',price:45,cost:24},
  {id:'example-article-2',name:'DEMO — Groenafval afvoeren',kind:'materiaal',unit:'m³',price:35,cost:12},
  {id:'example-article-3',name:'DEMO — Salvia nemorosa P9',kind:'plant',unit:'stuk',price:1.75,cost:0.85},
  {id:'example-article-4',name:'DEMO — Potgrond 40L',kind:'materiaal',unit:'zak',price:9.5,cost:5.25},
  {id:'example-article-5',name:'DEMO — Gazon doorzaaien',kind:'arbeid',unit:'uur',price:45,cost:24},
  {id:'example-article-6',name:'DEMO — Zak cement 25 kg',kind:'materiaal',unit:'zak',price:0,cost:6.50,billableDefault:false},
  {id:'example-article-7',name:'DEMO — Plaatsen bestrating per m²',kind:'arbeid',unit:'m²',price:42,cost:0,billableDefault:true}
 ],
 entries:[
  {id:'example-entry-1',jobId:'example-job-1',date:d(-2),kind:'arbeid',articleId:'example-article-1',title:'DEMO — Tuinonderhoud',qty:5,price:45,cost:24,invoiced:false},
  {id:'example-entry-2',jobId:'example-job-1',date:d(-2),kind:'materiaal',articleId:'example-article-2',title:'DEMO — Groenafval afvoeren',qty:2,price:35,cost:12,invoiced:false},
  {id:'example-entry-3',jobId:'example-job-2',partId:'example-part-2',date:d(-1),kind:'plant',articleId:'example-article-3',title:'DEMO — Salvia nemorosa P9',qty:36,price:1.75,cost:0.85,invoiced:false},
  {id:'example-entry-4',jobId:'example-job-2',partId:'example-part-2',date:d(-1),kind:'materiaal',articleId:'example-article-4',title:'DEMO — Potgrond 40L',qty:4,price:9.5,cost:5.25,invoiced:false},
  {id:'example-entry-5',jobId:'example-job-3',date:d(-1),kind:'arbeid',articleId:'example-article-5',title:'DEMO — Gazon doorzaaien',qty:3,price:45,cost:24,invoiced:false},
  {id:'example-entry-6',jobId:'example-job-1',partId:'example-part-1',date:d(-1),kind:'materiaal',articleId:'example-article-6',title:'DEMO — Zak cement 25 kg (intern)',qty:8,price:0,cost:6.5,includeOnInvoice:false,invoiced:false}
 ],
 quotes:[{id:'example-quote-1',number:'DEMO-OFF-001',clientId:'example-client-2',title:'DEMO — Aanleg vasteplantenborder',date:d(0),lines:[{title:'Planten Salvia P9',qty:36,price:1.75},{title:'Aanleg en bodemverbetering',qty:8,price:45}],status:'concept',total:423}],
 invoices:[{id:'example-invoice-1',number:'DEMO-CONCEPT-001',clientId:'example-client-3',date:d(0),entryIds:[],total:0,status:'concept'}],
 machines:[
  {id:'example-machine-1',name:'DEMO — Compacttractor',type:'Tractor'},
  {id:'example-machine-2',name:'DEMO — Haagschaar',type:'Tuingereedschap'},
  {id:'example-machine-3',name:'DEMO — Holmac plantmachine',type:'Boomkwekerij'}
 ],
 machineLogs:[]
 };
}
function countExamples(){return Object.keys(exampleRecords()).reduce((n,k)=>n+(state[k]||[]).filter(x=>String(x.id).startsWith(examplePrefix)).length,0)}
async function loadExamples(){if(mode!=='demo'){notice('Voorbeelden kunnen alleen in de lokale demomodus worden geladen.',true);return}
 const data=exampleRecords();let added=0;
 const ok=await commit(s=>{for(const [key,items] of Object.entries(data)){if(!Array.isArray(s[key]))s[key]=[];const known=new Set(s[key].map(x=>x.id));for(const item of items){if(!known.has(item.id)){s[key].push(item);added++}}}});
 if(ok)notice(added?added+' fictieve voorbeeldrecords toegevoegd.':'De voorbeeldgegevens staan al in je app.');
}
async function clearExamples(){if(mode!=='demo')return notice('Dit kan alleen in de demomodus.',true);
 if(!confirm('Alleen DEMO-voorbeelden verwijderen? Je eigen klanten, werven en artikelen blijven staan.'))return;
 const ok=await commit(s=>{for(const key of Object.keys(exampleRecords()))s[key]=(s[key]||[]).filter(x=>!String(x.id).startsWith(examplePrefix))});
 if(ok)notice('Alle fictieve voorbeelden verwijderd. Eigen gegevens behouden.');
}

let hoursMonth=today().slice(0,7),hoursWorkerKey=null;
let state=initState(),revision=0,mode='demo',page='dashboard',view='week',cursor=today(),token='',refreshToken='',tokenExpiresAt=0,refreshInFlight=null,config={},saving=false,toastTimer,dialog=null,openWorkJob=null,taskFilter='open';
// Session is only kept in memory: closing the tab requires a new login. No password is stored.
function clearSession(){token='';refreshToken='';tokenExpiresAt=0;resetNurserySession()}
function acceptSession(session){
 if(!session?.access_token||!session?.refresh_token)throw Error('Supabase gaf geen volledige sessie terug.');
 token=session.access_token;refreshToken=session.refresh_token;
 tokenExpiresAt=Date.now()+Math.max(30,Number(session.expires_in)||3600)*1000;
}
async function ensureSession(force=false){
 if(!token||!refreshToken)return;
 if(!force&&Date.now()<tokenExpiresAt-90000)return;
 if(refreshInFlight)return refreshInFlight;
 refreshInFlight=(async()=>{
  const r=await fetch(`${config.supabaseUrl}/auth/v1/token?grant_type=refresh_token`,{
   method:'POST',headers:{apikey:config.supabaseAnonKey,'Content-Type':'application/json'},
   body:JSON.stringify({refresh_token:refreshToken}),cache:'no-store'
  });
  const body=await r.json().catch(()=>({}));
  if(!r.ok){clearSession();throw Error('Je sessie is verlopen. Meld je opnieuw aan om verder te werken.');}
  acceptSession(body);
 })();
 try{return await refreshInFlight}finally{refreshInFlight=null}
}
const api=async(path,options={})=>{
 if(token)await ensureSession();
 const send=()=>fetch(path,{...options,cache:'no-store',headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{}) ,...(options.headers||{})}});
 let r=await send();
 if(r.status===401&&refreshToken){await ensureSession(true);r=await send()}
 const data=await r.json().catch(()=>({}));
 if(!r.ok)throw Error(data.error||`Serverfout ${r.status}`);
 return data;
};
function notice(message,bad=false){const el=$('#toast');el.textContent=message;el.style.background=bad?'#9e4034':'#153b2d';el.classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.add('hidden'),4200)}
function setSync(message,bad=false){$('#syncState').textContent=message;$('#syncState').style.color=bad?'#aa4135':'#68796e'}
async function start(){try{config=await api('/api/config');$('#connectionInfo').textContent=config.cloudReady?'Online database beschikbaar. Meld je aan met je eigen app-account.':'De online database is nog niet geconfigureerd. Demomodus is wel beschikbaar.';if(!config.cloudReady)$('#loginFields').classList.add('hidden')}catch(e){$('#connectionInfo').textContent='Je bekijkt een lokale versie. Online aanmelden is pas mogelijk na hosting.';$('#loginFields').classList.add('hidden')}}
async function login(){
 const button=$('#loginBtn');if(button.disabled)return;
 try{
  const e=$('#loginEmail').value.trim(),p=$('#loginPassword').value;
  if(!e||!p)throw Error('Vul e-mailadres en wachtwoord in.');
  button.disabled=true;button.textContent='Aanmelden…';
  const r=await fetch(`${config.supabaseUrl}/auth/v1/token?grant_type=password`,{
   method:'POST',headers:{apikey:config.supabaseAnonKey,'Content-Type':'application/json'},
   body:JSON.stringify({email:e,password:p}),cache:'no-store'
  });
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw Error('Aanmelden mislukt. Controleer je app-account en e-mailadres.');
  acceptSession(j);mode='online';await loadRemote();$('#loginPassword').value='';showApp();notice('Aangemeld. Online opslag actief.');
 }catch(e){clearSession();notice(e.message,true)}
 finally{button.disabled=false;button.textContent='Aanmelden bij online app'}
}
async function loadRemote(){const data=await api('/api/state');state={...initState(),...data.state,articles:data.state?.articles||[],settings:{...initState().settings,...(data.state?.settings||{})}};revision=data.revision}
function demo(){mode='demo';clearSession();try{const saved=JSON.parse(localStorage.getItem('sv_v3_demo')||'null');state={...initState(),...(saved||{}),articles:saved?.articles||[]}}catch(e){state=initState();notice('Lokale gegevens konden niet gelezen worden.',true)}showApp()}
function showApp(){$('#login').classList.add('hidden');$('#app').classList.remove('hidden');$('#modeIndicator').textContent=mode==='online'?'● Online opslag actief':'● Lokale demomodus';page='dashboard';render()}
async function commit(change){if(saving){notice('Vorige wijziging wordt nog opgeslagen. Probeer opnieuw.',true);return false}const backup=structuredClone(state);try{const previousCounters=documentCounters(state);change(state);state.settings??={};state.settings.documentCounters=mergeDocumentCounters(previousCounters,documentCounters(state));saving=true;setSync('● Opslaan…');if(mode==='online'){const result=await api('/api/state',{method:'PUT',body:JSON.stringify({state,revision})});revision=result.revision;setSync('● Online opgeslagen')}else{localStorage.setItem('sv_v3_demo',JSON.stringify(state));setSync('● Alleen lokaal opgeslagen')}render();return true}catch(e){state=backup;setSync('● Opslaan mislukt',true);notice(e.message,true);render();return false}finally{saving=false}}
const clientName=id=>state.clients.find(x=>x.id===id)?.name||'—';const jobName=id=>state.jobs.find(x=>x.id===id)?.title||'—';
// Older demos used 'arbeid/materiaal/plant', newer forms use 'hours/materials/plants'.
const canonicalKind=k=>({arbeid:'hours',materiaal:'materials',plant:'plants',hours:'hours',materials:'materials',plants:'plants',machine:'machine'})[k]||'materials';
const isBillable=e=>e?.includeOnInvoice!==false; // old workbon records remain billable
// A draft may be corrected. Only proposals already offered to Dexxter stay protected.
const entryInvoice=(s,id)=>(s.invoices||[]).find(i=>Array.isArray(i.entryIds)&&i.entryIds.includes(id));
function entryLockReason(s,e){
 const invoice=entryInvoice(s,e.id);
 if(invoice && invoice.status!=='concept')return `Deze regel is gekoppeld aan ${invoice.number}, dat al naar Dexxter is aangeboden. Corrigeer dit via je facturatieproces; de oorspronkelijke registratie blijft behouden.`;
 if(e.invoiced && !invoice)return 'Deze regel is gemarkeerd als gefactureerd, maar het gekoppelde concept ontbreekt. Controleer de oorspronkelijke factuur voordat je de regel wijzigt.';
 return '';
}
function recalculateConcept(s,invoice){
 if(!invoice||invoice.status!=='concept')return;
 invoice.entryIds=(invoice.entryIds||[]).filter(id=>s.entries.some(e=>e.id===id&&isBillable(e)));
 invoice.total=Math.round(invoice.entryIds.reduce((total,id)=>total+entryTotal(s.entries.find(e=>e.id===id)),0)*100)/100;
}
const entryTotal=e=>isBillable(e)?Math.round((Number(e?.qty||0)*Number(e?.price||0)+Number.EPSILON)*100)/100:0;
const marginPct=(revenue,cost)=>revenue>0?Math.round((revenue-cost)/revenue*1000)/10:null;
const financeSummary=(revenue,cost)=>`<div class="job-finance-summary"><div><small>Te factureren / gefactureerde opbrengst</small><strong>${fmt(revenue)}</strong></div><div><small>Alle directe projectkosten</small><strong>${fmt(cost)}</strong></div><div><small>Projectbijdrage</small><strong class="${revenue-cost<0?'negative':''}">${fmt(revenue-cost)}</strong><small>${revenue?marginPct(revenue,cost)+'% directe marge':'Geen opbrengst geregistreerd'}</small></div></div><p class="small muted">Projectbijdrage is geen nettowinst: algemene kosten, belastingen en niet-geregistreerde kosten ontbreken.</p>`;
const entryCost=e=>{const missing=e?.cost===undefined||e.cost===null||e.cost==='';const c=missing&&canonicalKind(e?.kind)==='hours'?Number(state.settings.internalCost||0):Number(e?.cost||0);return Math.round(Number(e?.qty||0)*c*100)/100};
const entryKindLabel=e=>({hours:'Arbeid',materials:'Materiaal / machine',plants:'Plantgoed',machine:'Machinegebruik'})[canonicalKind(e.kind)];
const partName=(jobId,partId)=>state.jobs.find(j=>j.id===jobId)?.parts?.find(p=>p.id===partId)?.name||'Algemeen';

const options=(items,placeholder='Kies...',selected='')=>`<option value="">${esc(placeholder)}</option>`+items.map(x=>`<option value="${esc(x.id)}" ${x.id===selected?'selected':''}>${esc(x.name||x.title)}</option>`).join('');
const partOptions=(jobId,selected='')=>`<option value="">Algemeen / geen werfdeel</option>`+(state.jobs.find(j=>j.id===jobId)?.parts||[]).map(p=>`<option value="${esc(p.id)}" ${p.id===selected?'selected':''}>${esc(p.name)}</option>`).join('');
const field=(label,id,type='text',value='',extra='')=>`<label>${label}<input id="${id}" type="${type}" value="${esc(value)}" ${extra}></label>`;
const select=(label,id,opts)=>`<label>${label}<select id="${id}">${opts}</select></label>`;
const val=id=>$('#'+id)?.value.trim()||'';const num=id=>Number($('#'+id)?.value)||0;
function closeMobileMenu(){document.body.classList.remove('mobile-menu-open');document.getElementById('mobileMore')?.setAttribute('aria-expanded','false')}
function toggleMobileMenu(){const open=document.body.classList.toggle('mobile-menu-open');document.getElementById('mobileMore')?.setAttribute('aria-expanded',String(open))}
function syncMobileNav(){const primary=new Set(['dashboard','calendar','jobs','entries']);document.querySelectorAll('.mobile-nav-btn[data-page]').forEach(btn=>{const active=btn.dataset.page===page;btn.classList.toggle('active',active);if(active)btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current')});document.getElementById('mobileMore')?.classList.toggle('active',!primary.has(page))}
// Finance is derived from the saved work orders and document records, not from estimated cash receipts.
let financeMonth=today().slice(0,7),financeView='month',financeProjectOrder='revenue';
const financeMonths=['Jan','Feb','Mrt','Apr','Mei','Jun','Jul','Aug','Sep','Okt','Nov','Dec'];
const financeUnits={garden:'Tuinwerken',nursery:'Kwekerij',unassigned:'Nog niet ingedeeld'};
const financeKinds={hours:'Arbeid',machine:'Machinegebruik',materials:'Materialen / overige',plants:'Plantgoed'};
const financeCash=n=>Number.isFinite(Number(n))?Number(n):0;
const financeRound=n=>Math.round((n+Number.EPSILON)*100)/100;
const financePct=n=>Number.isFinite(n)?new Intl.NumberFormat('nl-BE',{maximumFractionDigits:1}).format(n)+'%':'—';
const financeQty=n=>new Intl.NumberFormat('nl-BE',{maximumFractionDigits:2}).format(n);
const financeValidDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(new Date(d+'T12:00:00').getTime())&&dateString(new Date(d+'T12:00:00'))===d;
function financeShiftMonth(month,offset){
 const d=new Date(month+'-01T12:00:00');d.setMonth(d.getMonth()+offset);return dateString(d).slice(0,7);
}
function financePeriod(month=financeMonth,view=financeView){
 const year=month.slice(0,4),prefix=view==='year'?year:month,previous=view==='year'?String(Number(year)-1):financeShiftMonth(month,-1);
 return {year,prefix,previous,label:view==='year'?year:new Intl.DateTimeFormat('nl-BE',{month:'long',year:'numeric'}).format(new Date(month+'-01T12:00:00'))};
}
function financeInvoiceIndex(s){
 const byEntry=new Map();
 for(const invoice of s.invoices||[])for(const id of invoice.entryIds||[]){if(!byEntry.has(id)||byEntry.get(id).status==='concept')byEntry.set(id,invoice);}
 return byEntry;
}
function financeEntryStatus(e,byEntry){
 if(!isBillable(e))return 'internal';
 const invoice=byEntry.get(e.id);
 if(invoice)return invoice.status==='concept'?'draft':invoice.status==='accepted'?'submitted':invoice.status==='final'?'final':'other';
 return e.invoiced?'other':'open';
}
function financeEmpty(){
 return {revenue:0,cost:0,contribution:0,margin:null,open:0,draft:0,submitted:0,final:0,other:0,hours:0,billableHours:0,count:0};
}
function financeAdd(a,e,index){
 const revenue=financeCash(entryTotal(e)),cost=financeCash(entryCost(e)),status=financeEntryStatus(e,index);
 a.revenue+=revenue;a.cost+=cost;a.count++;
 if(status!=='internal')a[status]+=revenue;
 if(canonicalKind(e.kind)==='hours'){a.hours+=financeCash(e.qty);if(isBillable(e))a.billableHours+=financeCash(e.qty);}
 return a;
}
function financeFinish(a){
 for(const k of ['revenue','cost','open','draft','submitted','final','other'])a[k]=financeRound(a[k]);
 a.contribution=financeRound(a.revenue-a.cost);a.margin=a.revenue>0?a.contribution/a.revenue*100:null;
 return a;
}
function financeSum(rows,index){return financeFinish(rows.reduce((a,e)=>financeAdd(a,e,index),financeEmpty()));}
function financeGrouped(rows,index,key,label){
 const groups=new Map();
 for(const e of rows){const k=key(e);if(!groups.has(k))groups.set(k,{key:k,label:label(e),...financeEmpty()});financeAdd(groups.get(k),e,index);}
 return [...groups.values()].map(financeFinish);
}
function financeBusinessUnit(job){return job?.businessUnit==='garden'||job?.businessUnit==='nursery'?job.businessUnit:'unassigned';}
function financeEntryUnit(entry,job){return Object.hasOwn(financeUnits,entry?.businessUnit)?entry.businessUnit:financeBusinessUnit(job);}
function financeEntryUnitOptions(entry,job){
 const selected=Object.hasOwn(financeUnits,entry?.businessUnit)?entry.businessUnit:'';
 return '<option value="" '+(!selected?'selected':'')+'>Standaard werf ('+esc(financeUnits[financeBusinessUnit(job)])+')</option>'+Object.entries(financeUnits).map(([k,label])=>`<option value="${k}" ${selected===k?'selected':''}>${esc(label)}</option>`).join('');
}
function financeJobUnitLabel(rows,job){const units=[...new Set(rows.map(e=>financeEntryUnit(e,job)))];return units.length>1?'Gemengd':financeUnits[units[0]||financeBusinessUnit(job)];}
function financeLineUnitControl(id,entry,job){return `<label>Bedrijfstak (intern)<select id="${id}">${financeEntryUnitOptions(entry,job)}</select></label>`;}
function financeLineUnitModal(entry,job){return `<div class="finance-unit-row"><div><strong>${esc(entry.title||'Werkbonregel')}</strong><small class="muted">${esc(entry.date||'Geen datum')} · ${esc(entryKindLabel(entry))} · ${fmt(entryTotal(entry))} omzet / ${fmt(entryCost(entry))} kost</small></div><label>Bedrijfstak<select class="finance-line-unit" data-entry-id="${esc(entry.id)}">${financeEntryUnitOptions(entry,job)}</select></label></div>`;}
function financeClassificationValue(value){return Object.hasOwn(financeUnits,value)?value:'';}
function financeData(s,month=financeMonth,view=financeView){
 const p=financePeriod(month,view),index=financeInvoiceIndex(s),jobsById=new Map((s.jobs||[]).map(j=>[j.id,j])),machinesById=new Map((s.machines||[]).map(m=>[m.id,m]));
 const all=(s.entries||[]).filter(e=>financeValidDate(e.date)),rows=all.filter(e=>e.date.startsWith(p.prefix)),previousRows=all.filter(e=>e.date.startsWith(p.previous)),yearRows=all.filter(e=>e.date.startsWith(p.year));
 const total=financeSum(rows,index),previous=financeSum(previousRows,index),yearTotal=financeSum(yearRows,index);
 const byKind=financeGrouped(rows,index,e=>canonicalKind(e.kind),e=>financeKinds[canonicalKind(e.kind)]||'Overige');
 const byUnit=financeGrouped(rows,index,e=>financeEntryUnit(e,jobsById.get(e.jobId)),e=>financeUnits[financeEntryUnit(e,jobsById.get(e.jobId))]);
 const byJob=financeGrouped(rows,index,e=>e.jobId||'',e=>jobsById.get(e.jobId)?.title||'Zonder gekoppelde werf').map(g=>({...g,job:jobsById.get(g.key),unitLabel:financeJobUnitLabel(rows.filter(e=>(e.jobId||'')===g.key),jobsById.get(g.key))}));
 const byWorker=financeGrouped(rows.filter(e=>canonicalKind(e.kind)==='hours'),index,e=>String(e.worker||'').trim().toLocaleLowerCase('nl-BE'),e=>String(e.worker||'').trim()||'Niet toegewezen');
 const machineRows=rows.filter(e=>canonicalKind(e.kind)==='machine');
 const byMachine=financeGrouped(machineRows,index,e=>(e.machineId?'id:'+e.machineId:'title:'+String(e.title||''))+'|'+(e.machineUnit==='km'?'km':'u'),e=>machinesById.get(e.machineId)?.name||e.title||'Onbekende machine');
 const machineQty=new Map();for(const e of machineRows){const k=(e.machineId?'id:'+e.machineId:'title:'+String(e.title||''))+'|'+(e.machineUnit==='km'?'km':'u');machineQty.set(k,(machineQty.get(k)||0)+financeCash(e.qty));}
 for(const g of byMachine){g.quantity=machineQty.get(g.key)||0;g.unit=g.key.endsWith('|km')?'km':'u';}
 const monthly=financeMonths.map((label,i)=>{const prefix=p.year+'-'+String(i+1).padStart(2,'0');return {label,prefix,...financeSum(yearRows.filter(e=>e.date.startsWith(prefix)),index)};});
 const qTotals={draft:{count:0,total:0},sent:{count:0,total:0},accepted:{count:0,total:0}};
 const openQuotes={count:0,total:0};
 for(const q of s.quotes||[]){const status=q.status||'concept',value=financeCash(quoteTotal(q));if(status==='concept'||status==='sent'){openQuotes.count++;openQuotes.total+=value;}
  if(!financeValidDate(q.date)||!q.date.startsWith(p.prefix))continue;
  const bucket=status==='concept'?qTotals.draft:status==='sent'?qTotals.sent:status==='accepted'?qTotals.accepted:null;if(bucket){bucket.count++;bucket.total+=value;}
 }
 const proposalTotals={draft:{count:0,total:0},submitted:{count:0,total:0},other:{count:0,total:0}};
 for(const i of s.invoices||[]){if(!financeValidDate(i.date)||!i.date.startsWith(p.prefix))continue;const bucket=i.status==='concept'?proposalTotals.draft:i.status==='accepted'?proposalTotals.submitted:proposalTotals.other;bucket.count++;bucket.total+=financeCash(i.total);}
 const warnings={missingDate:(s.entries||[]).length-all.length,missingCost:rows.filter(e=>e.cost===undefined||e.cost===null||e.cost==='').length,unassigned:rows.filter(e=>financeEntryUnit(e,jobsById.get(e.jobId))==='unassigned').length,missingJob:rows.filter(e=>!jobsById.has(e.jobId)).length,unknownInvoice:rows.filter(e=>isBillable(e)&&e.invoiced&&!index.has(e.id)).length};
 return {p,index,rows,total,previous,yearTotal,byKind,byUnit,byJob,byWorker,byMachine,monthly,qTotals,openQuotes,proposalTotals,warnings,allOpen:financeSum(all,index).open};
}
function financeChange(value,previous,positiveGood=true){
 if(!previous)return '<span class="fin-muted">Geen vergelijkingsbasis</span>';
 const delta=financeRound(value-previous),rate=(delta/Math.abs(previous))*100,good=positiveGood?delta>=0:delta<=0;
 return `<span class="${delta===0?'fin-muted':good?'fin-positive':'fin-negative'}">${delta>0?'+':''}${financePct(rate)} t.o.v. vorige periode</span>`;
}
function financeMetric(label,value,sub='',cls=''){
 return `<div class="fin-metric ${cls}"><span class="fin-label">${esc(label)}</span><strong>${esc(value)}</strong><small>${sub}</small></div>`;
}
function financeTable(headers,rows,empty='Geen registraties in deze periode.'){
 return `<div class="fin-table-wrap"><table class="fin-table"><thead><tr>${headers.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.join(''):`<tr><td colspan="${headers.length}" class="fin-muted">${esc(empty)}</td></tr>`}</tbody></table></div>`;
}
function financeResultClass(value){return value<0?'fin-negative':value>0?'fin-positive':'';}
function financeMoneyCell(n,cls=''){return `<td class="fin-number ${cls}">${fmt(n)}</td>`;}
function financeTarget(year){const raw=state.settings?.financeAnnualTargets?.[year],n=Number(raw);return Number.isFinite(n)&&n>0?n:0;}
function financeBar(value,max,cls){return `<span class="fin-bar-track"><span class="fin-bar-fill ${cls}" style="width:${max>0?Math.max(0,Math.min(100,value/max*100)):0}%"></span></span>`;}
function financial(){
 const d=financeData(state),{p,total,previous,yearTotal}=d,viewYear=financeView==='year',target=financeTarget(p.year),targetPct=target?yearTotal.revenue/target*100:0;
 const activeMonth=financeMonth.slice(0,7),currentPeriod=financeView==='year'?today().slice(0,4):today().slice(0,7),isCurrent=p.prefix===currentPeriod;
 const periodLabel=esc(p.label),max=Math.max(0,...d.monthly.map(m=>Math.max(m.revenue,m.cost)));
 const years=[...new Set([Number(today().slice(0,4))-1,Number(today().slice(0,4)),Number(today().slice(0,4))+1,Number(p.year),...((state.entries||[]).concat(state.quotes||[],state.invoices||[])).filter(e=>financeValidDate(e.date)).map(e=>Number(e.date.slice(0,4)))])].sort((a,b)=>b-a);
 const sortedJobs=[...d.byJob].sort((a,b)=>financeProjectOrder==='contribution'?b.contribution-a.contribution:financeProjectOrder==='loss'?a.contribution-b.contribution:b.revenue-a.revenue);
 const sortRevenue=groups=>[...groups].sort((a,b)=>b.revenue-a.revenue);
 const projectRows=sortedJobs.map(g=>`<tr><td><strong>${esc(g.label)}</strong><small>${esc(g.job?clientName(g.job.clientId):'Geen werf')}</small></td><td>${esc(g.unitLabel)}</td>${financeMoneyCell(g.revenue)}${financeMoneyCell(g.cost)}${financeMoneyCell(g.contribution,financeResultClass(g.contribution))}<td class="fin-number">${financePct(g.margin)}</td>${financeMoneyCell(g.open)}<td>${g.job?`<div class="toolbar"><button class="secondary tiny" data-action="finance-open-job" data-id="${esc(g.key)}">Werf</button><button class="ghost tiny" data-action="finance-unit" data-id="${esc(g.key)}">Regels indelen</button></div>`:'—'}</td></tr>`);
 const workerRows=sortRevenue(d.byWorker).map(g=>`<tr><td><strong>${esc(g.label)}</strong></td><td class="fin-number">${financeQty(g.hours)} u</td><td class="fin-number">${financeQty(g.billableHours)} u</td>${financeMoneyCell(g.revenue)}${financeMoneyCell(g.cost)}${financeMoneyCell(g.contribution,financeResultClass(g.contribution))}</tr>`);
 const machineRows=sortRevenue(d.byMachine).map(g=>`<tr><td><strong>${esc(g.label)}</strong></td><td class="fin-number">${financeQty(g.quantity)} ${g.unit}</td>${financeMoneyCell(g.revenue)}${financeMoneyCell(g.cost)}${financeMoneyCell(g.contribution,financeResultClass(g.contribution))}</tr>`);
 const segmentRows=Object.entries(financeUnits).map(([key,label])=>{const g=d.byUnit.find(x=>x.key===key)||financeEmpty();return `<tr><td><strong>${esc(label)}</strong></td>${financeMoneyCell(g.revenue)}${financeMoneyCell(g.cost)}${financeMoneyCell(g.contribution,financeResultClass(g.contribution))}<td class="fin-number">${total.revenue>0?financePct(g.revenue/total.revenue*100):'—'}</td></tr>`;});
 const maxCost=Math.max(0,...d.byKind.map(g=>g.cost));
 const warnings=[];if(d.warnings.missingDate)warnings.push(d.warnings.missingDate+' werkbonregels zonder geldige datum (niet in periodecijfers)');
 if(d.warnings.missingCost)warnings.push(d.warnings.missingCost+' regels zonder expliciete kostprijs (arbeid gebruikt het standaardtarief; overige kosten kunnen ontbreken)');
 if(d.warnings.unassigned)warnings.push(d.warnings.unassigned+' regels nog niet aan een bedrijfstak gekoppeld');
 if(d.warnings.missingJob)warnings.push(d.warnings.missingJob+' regels zonder gekoppelde werf');
 if(d.warnings.unknownInvoice)warnings.push(d.warnings.unknownInvoice+' regels met facturatiemarkering maar zonder gekoppeld voorstel');
 return `<div class="fin-dashboard">
  <section class="card fin-header"><div><span class="eyebrow">SEMPER VIRIDI · BEDRIJFSBEHEER</span><h2>Financieel dashboard</h2><p class="small muted">Van geregistreerd werk naar resultaat. Alle bedragen excl. btw.</p></div><button class="secondary" data-action="finance-export">Exporteer werkbonnen (CSV)</button>
  <div class="fin-filter"><div class="fin-tabs"><button class="${!viewYear?'primary':'secondary'}" data-action="finance-view" data-view="month" aria-pressed="${!viewYear}">Per maand</button><button class="${viewYear?'primary':'secondary'}" data-action="finance-view" data-view="year" aria-pressed="${viewYear}">Per jaar</button></div><div class="fin-period"><button class="secondary" data-action="finance-prev" aria-label="Vorige periode">‹</button>${viewYear?`<label class="fin-period-label">Jaar<select id="financePeriodYear">${years.map(y=>`<option value="${y}" ${String(y)===p.year?'selected':''}>${y}</option>`).join('')}</select></label>`:`<label class="fin-period-label">Maand<input type="month" id="financePeriodMonth" value="${esc(activeMonth)}"></label>`}<button class="secondary" data-action="finance-next" aria-label="Volgende periode">›</button><button class="ghost" data-action="finance-current">Vandaag</button></div></div></section>
  <div class="fin-heading"><h3>Resultaat · ${periodLabel}</h3><span class="small muted">${total.count} werkbonregels${isCurrent?' · lopende periode':''}</span></div>
  <div class="fin-kpis">
   ${financeMetric('Geregistreerde omzet',fmt(total.revenue),financeChange(total.revenue,previous.revenue),'fin-kpi-main')}
   ${financeMetric('Directe projectkosten',fmt(total.cost),financeChange(total.cost,previous.cost,false))}
   ${financeMetric('Projectbijdrage',fmt(total.contribution),financeChange(total.contribution,previous.contribution),'fin-kpi-result '+financeResultClass(total.contribution))}
   ${financeMetric('Directe marge',financePct(total.margin),'Bijdrage ÷ omzet')}
   ${financeMetric('Nog niet in factuurvoorstel',fmt(total.open),'Factureerbare werkbonnen')}
   ${financeMetric('Arbeidsuren',financeQty(total.hours)+' u',financeQty(total.billableHours)+' u factureerbaar')}
  </div>
  <p class="fin-foot">Projectbijdrage is geen nettowinst: algemene bedrijfskosten, belastingen en niet-geregistreerde kosten zijn niet automatisch opgenomen. Vergelijking met de volledige vorige ${viewYear?'jaarperiode':'maand'}${isCurrent?'; de lopende periode kan nog onvolledig zijn':''}.</p>
  <div class="fin-split"><section class="card fin-section"><div class="fin-section-head"><div><h3>Omzet & directe kosten</h3><p class="small muted">Alle maanden van ${esc(p.year)} · klik op een maand voor details.</p></div><span class="fin-legend"><span class="fin-dot fin-revenue"></span> Omzet <span class="fin-dot fin-cost"></span> Kosten</span></div><div class="fin-trend">${d.monthly.map(m=>`<button class="fin-trend-row ${!viewYear&&m.prefix===activeMonth?'fin-selected':''}" data-action="finance-month" data-month="${esc(m.prefix)}" aria-label="${esc(m.label+' '+p.year+', omzet '+fmt(m.revenue)+', kosten '+fmt(m.cost))}"><span class="fin-month">${m.label}</span><span class="fin-bar-pair">${financeBar(m.revenue,max,'fin-revenue')}${financeBar(m.cost,max,'fin-cost')}</span><span class="fin-trend-values"><strong>${fmt(m.revenue)}</strong><small>${fmt(m.cost)}</small></span></button>`).join('')}</div><div class="fin-year-total"><span>Geregistreerd in ${esc(p.year)}</span><strong>${fmt(yearTotal.revenue)}</strong></div></section>
  <div class="fin-side"><section class="card fin-section"><div class="fin-section-head"><h3>Jaaromzetdoel · ${esc(p.year)}</h3><button class="ghost tiny" data-action="finance-goal">Instellen</button></div>${target?`<strong class="fin-big">${financePct(targetPct)}</strong><p>${fmt(yearTotal.revenue)} / ${fmt(target)}</p>${financeBar(yearTotal.revenue,target,'fin-revenue')}<p class="small muted">${yearTotal.revenue>=target?'Doel bereikt!':fmt(target-yearTotal.revenue)+' resterend tot je doel'}</p>`:'<p class="small muted">Stel zelf je omzetdoel per jaar in om de voortgang te volgen.</p>'}</section>
  <section class="card fin-section"><h3>Directe kosten per categorie</h3><p class="small muted">${periodLabel}</p>${Object.entries(financeKinds).map(([key,label])=>{const g=d.byKind.find(x=>x.key===key)||financeEmpty();return `<div class="fin-cost-item"><div><span>${label}</span><strong>${fmt(g.cost)}</strong></div>${financeBar(g.cost,maxCost,'fin-cost')}</div>`}).join('')}<p class="small muted">Oud machinegebruik dat als materiaal is geregistreerd, staat nog bij materialen.</p></section></div></div>
  <section class="card fin-section"><div class="fin-section-head"><div><h3>Facturatie & offertes</h3><p class="small muted">Documentdatum binnen ${periodLabel}; werkbonstatus op dit moment.</p></div></div><div class="fin-doc-grid"><div><h4>Werkbonnen · huidige status</h4><div class="fin-doc-row"><span>Nog geen voorstel</span><strong>${fmt(total.open)}</strong></div><div class="fin-doc-row"><span>In concept</span><strong>${fmt(total.draft)}</strong></div><div class="fin-doc-row"><span>Aangeboden aan Dexxter</span><strong>${fmt(total.submitted)}</strong></div>${total.final||total.other?`<div class="fin-doc-row"><span>Overige / definitieve markering</span><strong>${fmt(total.final+total.other)}</strong></div>`:''}<div class="fin-doc-row fin-doc-total"><span>Nog geen voorstel · alle gedateerde werkbonnen</span><strong>${fmt(d.allOpen)}</strong></div><button class="secondary tiny" data-page="entries">Naar werkbonnen</button></div><div><h4>Factuurvoorstellen · documentdatum</h4>${[['Concept',d.proposalTotals.draft],['Aangeboden aan Dexxter',d.proposalTotals.submitted],['Overige status',d.proposalTotals.other]].map(([label,g])=>`<div class="fin-doc-row"><span>${label} <small>(${g.count})</small></span><strong>${fmt(g.total)}</strong></div>`).join('')}<button class="secondary tiny" data-page="invoices">Naar facturatie</button></div><div><h4>Offertes · documentdatum</h4>${[['Concept',d.qTotals.draft],['Verzonden',d.qTotals.sent],['Aanvaard',d.qTotals.accepted]].map(([label,g])=>`<div class="fin-doc-row"><span>${label} <small>(${g.count})</small></span><strong>${fmt(g.total)}</strong></div>`).join('')}<div class="fin-doc-row fin-doc-total"><span>Open offertes · alle periodes (${d.openQuotes.count})</span><strong>${fmt(d.openQuotes.total)}</strong></div><button class="secondary tiny" data-page="quotes">Naar offertes</button></div></div><p class="fin-foot">Offertes en factuurvoorstellen zijn geen extra omzet boven op de werkbonnen. Definitief gefactureerde en betaalde bedragen worden niet automatisch opgehaald uit Dexxter.</p></section>
  <section class="card fin-section"><div class="fin-section-head"><div><h3>Omzet per bedrijfstak</h3><p class="small muted">Tuinwerken tegenover kwekerij, per werkbonregel. Eén werf of factuur kan beide bevatten. Gebruik Regels indelen hieronder om bestaande regels te classificeren.</p></div></div>${financeTable(['Bedrijfstak','Omzet','Kosten','Bijdrage','Aandeel omzet'],segmentRows)}</section>
  <section class="card fin-section"><div class="fin-section-head"><div><h3>Resultaat per werf</h3><p class="small muted">Geregistreerde prestaties binnen de gekozen periode.</p></div><label class="fin-sort">Sorteren<select id="financeProjectOrder"><option value="revenue" ${financeProjectOrder==='revenue'?'selected':''}>Hoogste omzet</option><option value="contribution" ${financeProjectOrder==='contribution'?'selected':''}>Hoogste bijdrage</option><option value="loss" ${financeProjectOrder==='loss'?'selected':''}>Laagste bijdrage</option></select></label></div>${financeTable(['Werf / klant','Bedrijfstak','Omzet','Kosten','Bijdrage','Marge','Nog geen voorstel','Acties'],projectRows)}</section>
  <div class="fin-detail-grid"><section class="card fin-section"><h3>Arbeid per medewerker</h3><p class="small muted">Alleen geregistreerde arbeidsregels. Machinegebruik telt niet als arbeidsuren.</p>${financeTable(['Medewerker','Uren','Factureerbaar','Omzet','Kosten','Bijdrage'],workerRows)}</section><section class="card fin-section"><h3>Resultaat per machine</h3><p class="small muted">Opgeslagen tarieven op de werkbon, per uur of km. Zonder afzonderlijke arbeidsuren.</p>${financeTable(['Machine','Gebruik','Omzet','Kosten','Bijdrage'],machineRows,'Nog geen machinegebruik geregistreerd.')}</section></div>
  ${warnings.length?`<section class="card fin-section fin-data-warning"><h3>Controle van je cijfers</h3><ul>${warnings.map(w=>`<li>${esc(w)}</li>`).join('')}</ul><p class="small muted">Werk ontbrekende gegevens bij voor een betrouwbaarder financieel overzicht.</p></section>`:'<section class="card fin-section"><h3>Controle van je cijfers</h3><p class="small muted">Geen ontbrekende datums, kostprijzen of bedrijfstakken gevonden voor de bovenstaande controles.</p></section>'}
 </div>`;
}
function financeExport(){
 const d=financeData(state),status={internal:'Alleen intern',open:'Nog geen voorstel',draft:'In concept',submitted:'Aangeboden aan Dexxter',final:'Definitieve markering',other:'Overige status'};
 const textCell=v=>{let t=String(v??'');if(/^\s*[=+\-@]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"';};
 const numberCell=v=>String(financeCash(v)).replace('.',',');
 const head=['Datum','Werf','Klant','Bedrijfstak','Type','Omschrijving','Medewerker','Aantal','Eenheid','Omzet excl. btw','Directe kost','Projectbijdrage','Facturatiestatus'].map(textCell).join(';');
 const lines=d.rows.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(e=>{const job=state.jobs.find(j=>j.id===e.jobId),kind=canonicalKind(e.kind),revenue=financeCash(entryTotal(e)),cost=financeCash(entryCost(e));return [e.date,job?.title||'',job?clientName(job.clientId):'',financeUnits[financeEntryUnit(e,job)],financeKinds[kind]||kind,e.title,e.worker].map(textCell).concat([numberCell(e.qty),textCell(kind==='hours'?'u':kind==='machine'?(e.machineUnit==='km'?'km':'u'):''),numberCell(revenue),numberCell(cost),numberCell(financeRound(revenue-cost)),textCell(status[financeEntryStatus(e,d.index)])]).join(';');});
 const blob=new Blob(['\uFEFF'+[head,...lines].join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='semper-viridi-financieel-'+d.p.prefix+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notice('Werkbongegevens van deze periode geëxporteerd.');
}
async function financeAction(name,btn){
 if(name==='finance-view'){financeView=btn.dataset.view==='year'?'year':'month';render();return;}
 if(name==='finance-prev'||name==='finance-next'){financeMonth=financeShiftMonth(financeMonth,(name==='finance-prev'?-1:1)*(financeView==='year'?12:1));render();return;}
 if(name==='finance-current'){financeMonth=today().slice(0,7);render();return;}
 if(name==='finance-month'){if(/^\d{4}-(0[1-9]|1[0-2])$/.test(btn.dataset.month||'')){financeMonth=btn.dataset.month;financeView='month';render();}return;}
 if(name==='finance-export'){financeExport();return;}
 if(name==='finance-open-job'){if(!state.jobs.some(j=>j.id===btn.dataset.id))return notice('Werf niet gevonden.',true);selectedJobId=btn.dataset.id;jobTab='finance';page='jobs';render();return;}
 if(name==='finance-goal'){const year=financePeriod().year;openModal('Jaaromzetdoel · '+year,`<input type="hidden" id="financeGoalYear" value="${esc(year)}">${field('Omzetdoel excl. btw (€)','financeGoalValue','number',financeTarget(year)||'','min="0" step="1"')}<p class="small muted">Een leeg veld of 0 verwijdert alleen het doel. De werkelijke cijfers blijven ongewijzigd.</p>${saveBtn('finance-save-goal')}`);return;}
 if(name==='finance-save-goal'){const year=val('financeGoalYear'),raw=val('financeGoalValue'),n=raw===''?0:Number(raw);if(!/^\d{4}$/.test(year)||!Number.isFinite(n)||n<0||n>1e12)return notice('Vul een geldig omzetdoel in.',true);
  const ok=await commit(s=>{s.settings.financeAnnualTargets??={};if(n===0)delete s.settings.financeAnnualTargets[year];else s.settings.financeAnnualTargets[year]=financeRound(n);});if(ok){closeModal();notice('Jaaromzetdoel opgeslagen.');}return;}
 if(name==='finance-unit'){
  const job=state.jobs.find(j=>j.id===btn.dataset.id);if(!job)return notice('Werf niet gevonden.',true);
  const rows=financeData(state).rows.filter(e=>e.jobId===job.id).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  openModal('Regels indelen · '+job.title,`<input type="hidden" id="financeJobId" value="${esc(job.id)}"><label>Standaard bedrijfstak van de werf<select id="financeJobUnit">${Object.entries(financeUnits).map(([k,l])=>`<option value="${k}" ${financeBusinessUnit(job)===k?'selected':''}>${esc(l)}</option>`).join('')}</select></label><p class="small muted">De standaard geldt voor regels zonder eigen keuze. Duid eigen plantgoed bijvoorbeeld aan als Kwekerij en aanleguren, aangekochte planten en materialen als Tuinwerken. De factuur blijft één geheel, met dezelfde bedragen.</p><h3>Werkbonregels · ${esc(financePeriod().label)}</h3><div class="finance-unit-list">${rows.map(e=>financeLineUnitModal(e,job)).join('')||'<p class="small muted">Geen werkbonregels in deze periode.</p>'}</div>${saveBtn('finance-save-unit')}`);
  $('#financeJobUnit').addEventListener('change',()=>{const selected=val('financeJobUnit');for(const el of document.querySelectorAll('.finance-line-unit'))if(el.options.length)el.options[0].textContent='Standaard werf ('+financeUnits[selected]+')';});
  return;
 }
 if(name==='finance-save-unit'){
  const id=val('financeJobId'),unit=val('financeJobUnit'),changes=[...document.querySelectorAll('.finance-line-unit')].map(el=>({id:el.dataset.entryId,unit:financeClassificationValue(el.value)}));
  if(!Object.hasOwn(financeUnits,unit))return notice('Kies een geldige bedrijfstak.',true);
  const ok=await commit(s=>{const j=s.jobs.find(x=>x.id===id);if(!j)throw Error('Werf niet gevonden.');j.businessUnit=unit;for(const change of changes){const e=s.entries.find(x=>x.id===change.id&&x.jobId===id);if(!e)throw Error('Werkbonregel niet gevonden.');e.businessUnit=change.unit;}});
  if(ok){closeModal();notice('Bedrijfstakken opgeslagen. Facturen zijn ongewijzigd.');}return;
 }
 if(name==='finance-entry-unit'){
  const entry=state.entries.find(e=>e.id===btn.dataset.id);if(!entry)return notice('Werkbonregel niet gevonden.',true);
  const job=state.jobs.find(j=>j.id===entry.jobId);
  openModal('Bedrijfstak · '+(entry.title||'Werkbonregel'),`<input id="financeEntryId" type="hidden" value="${esc(entry.id)}">${financeLineUnitControl('financeEntryUnit',entry,job)}<p class="small muted">Dit is uitsluitend voor het intern financieel dashboard. Het wijzigt geen factuur, prijs of hoeveelheid, ook niet bij aangeboden facturen.</p>${saveBtn('finance-save-entry-unit')}`);return;
 }
 if(name==='finance-save-entry-unit'){
  const id=val('financeEntryId'),unit=financeClassificationValue(val('financeEntryUnit'));
  const ok=await commit(s=>{const e=s.entries.find(x=>x.id===id);if(!e)throw Error('Werkbonregel niet gevonden.');e.businessUnit=unit;});
  if(ok){closeModal();notice('Bedrijfstak opgeslagen.');}return;
 }
}
document.addEventListener('change',e=>{
 const el=e.target;
 if(el?.id==='financePeriodMonth'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(el.value)){financeMonth=el.value;render();}
 if(el?.id==='financePeriodYear'&&/^\d{4}$/.test(el.value)){financeMonth=el.value+financeMonth.slice(4);render();}
 if(el?.id==='financeProjectOrder'&&['revenue','contribution','loss'].includes(el.value)){financeProjectOrder=el.value;render();}
});

// User-supplied plant plan (design, not a measured treatment surface or actual inventory).
const nurseryBeds=[
 ['Elaeagnus',372],['Elaeagnus',372],['Elaeagnus',372],['Elaeagnus',4],
 ['Taxus',372],['Taxus',372],['Taxus',369],['Taxus',287],
 ['Phillyrea',360],['Phillyrea',360],['Choisya',360],[['Choisya',140],['Viburnum',180]],
 ['Osmanthus',369],['Osmanthus',369],['Osmanthus',369],['Osmanthus',13],
 ['Ilex crenata Convexa',360],['Ilex crenata Convexa',360],['Ilex crenata Green Hedge',360],['Ilex crenata Green Hedge',360],
 ['Ilex crenata Glory Gem',280],['Ilex crenata Stokes',280],['Reserve',0],['Reserve',0],
 ['Ilex aquifolium',280],['Ilex meserveae Blue Princess',270],['Ilex meserveae Blue Prince',369],['Ilex meserveae Blue Prince',366],['Ilex meserveae Blue Prince',235],
 ['Ilex meserveae Blue Maid',366],['Ilex meserveae Blue Maid',354],['Ilex meserveae Heckenfee',366],['Ilex meserveae Heckenfee',354],['Ilex meserveae Heckenstar',360],['Ilex meserveae Heckenstar',360],['Reserve',0],
 ['Prunus Rotundifolia',369],['Prunus Rotundifolia',363],['Prunus Rotundifolia',357],['Prunus Rotundifolia',351],
 ['Prunus lusitanica',345],['Prunus lusitanica',339],['Prunus lusitanica',324],[['Prunus lusitanica',192],['Prunus Caucasica',46]],['Prunus Caucasica',234],['Prunus Novita',180],['Photinia',189],['Photinia',91]
].map((row,i)=>({bed:i+1,crops:Array.isArray(row[0])?row:[row]}));
const nurseryCropGroups=(()=>{
 const map=new Map();for(const b of nurseryBeds)for(const [name,count] of b.crops){if(!count)continue;const row=map.get(name)||{name,count:0,beds:[]};row.count+=count;row.beds.push(b.bed);map.set(name,row);}return [...map.values()];
})();
const nurseryPlanCount=nurseryCropGroups.reduce((sum,c)=>sum+c.count,0);
const nurseryMonthNames=['Januari','Februari','Maart','April','Mei','Juni','Juli','Augustus','September','Oktober','November','December'];
// These are conditional seasonal checklists, not fixed treatment recommendations.
const nurserySeason=[
 {focus:'Wintercontrole en voorbereiding',checks:['Controleer drainage-uitlaten, stilstaand water en wortelzones na regen.','Loop de bedden na op vorstschade en losgekomen planten; werk niet op verzadigde bodem.','Controleer de voorraad bindmateriaal en het materiaal voor snoei en onkruidbeheersing.'],buy:['Controleer reserveonderdelen van de spuit en mechanische wiedapparatuur.','Plan bodemonderzoek en laat de spuitapparatuur indien nodig controleren.'],next:'Voorbereiden voor vroege onkruidopkomst en voorjaarsgroei.'},
 {focus:'Startklaar voor het voorjaar',checks:['Breng overwinterend onkruid en nieuwe kiemplanten per bed in kaart.','Controleer jonge aanplant op wateroverlast, wortelschade of vorststress.','Plan bodemonderzoek en onderhoud van irrigatie en machines voordat de groei begint.'],buy:['Voorzie passende schoffel-/wiedmaterialen, reserveonderdelen, meetmateriaal en beschermingsmiddelen.','Laat een eventuele chemische optie enkel na gewas- en onkruididentificatie toetsen op actuele toelating.'],next:'Vanaf maart regelmatig onkruid controleren; plan indien nodig mechanische of plaatselijke aanpak.'},
 {focus:'Onkruid en groeistart',checks:['Inspecteer alle bedden wekelijks op kiemend onkruid; noteer soort, druk en groeistadium.','Kies waar bodem en wortels het toelaten voor vroege mechanische bestrijding of handmatig wieden.','Controleer bodemvocht, stikstofbehoefte op basis van analyse en groeiactiviteit van iedere gewasgroep.','Bekijk gevoeligheid van jonge aanplant en gemengde bedden 12 en 44 voordat een behandeling overwogen wordt.'],buy:['Plan slijtdelen voor schoffel/wiedeg, eventuele afscherming en reserve-doppen.','Bij onvoldoende niet-chemische beheersing: laat een passend toegelaten middel per gewas en doel verifiëren en bereken de werkelijke behoefte hieronder.'],next:'April: groei versnelt; controleer onkruiddruk, vorstverwachting, bodemvocht en plaagsignalen.'},
 {focus:'Groei, onkruid en vorst',checks:['Controleer jong schot en weersverwachting op late nachtvorst.','Herhaal onkruidmonitoring; werk niet door natte bedden.','Controleer zieke of afwijkende planten apart en noteer aantasting.'],buy:['Controleer irrigatieonderdelen, vochtmeetmateriaal en schoffel/slijtdelen.','Plan eventuele bemesting op basis van bodem- en gewasanalyse.'],next:'Mei: intensieve groei en toenemende vraag naar water; prioriteit aan monitoring.'},
 {focus:'Waterbehoefte en gewasmonitoring',checks:['Meet vocht op verschillende plekken, vooral droge zijde en wortelzone.','Inspecteer jong blad op vraatschade, verkleuring en schimmelverschijnselen.','Beheers onkruid vóór zaadvorming; voorkom wortelschade.'],buy:['Controleer leidingen, filters, pompen en reservekoppelingen.','Voorzie scoutingmateriaal en gereedschap voor mechanische onkruidbeheersing.'],next:'Juni: watermanagement en uniforme groei; bepaal snoeitiming per soort.'},
 {focus:'Zomergroei en snoeiplanning',checks:['Controleer droogtestress per gewasgroep, niet alleen oppervlakkig bodemvocht.','Volg gewasontwikkeling, plagen en natuurlijke vijanden.','Beoordeel welke gewassen vormsnoei of opkweeksturing aankunnen; vermijd stressperiodes.'],buy:['Controleer snoeigereedschap, irrigatiecapaciteit en mechanische wiedmaterialen.','Koop geen gewasbeschermingsmiddel zonder vastgestelde noodzaak en toelating.'],next:'Juli: hitte, uitdroging en opvolging van nieuwe onkruidopkomst.'},
 {focus:'Hitte- en droogtestress',checks:['Monitor waterbehoefte, bodemvocht en drainage; pas irrigatie aan op metingen.','Inspecteer op spinmijten, bladschade en andere afwijkingen; stel diagnose vóór behandeling.','Vermijd zware bewerkingen bij extreme hitte of gestreste planten.'],buy:['Voorzie pomp- en filteronderdelen, meetapparatuur en herstelmateriaal.'],next:'Augustus: volg afrijping, watergift en onkruid dat zaad vormt.'},
 {focus:'Uniformiteit en voorbereiding herfst',checks:['Beoordeel groei, kwaliteit, uitval en watergift per bed.','Voorkom zaadzetting van probleemonkruiden.','Bekijk geplande leveringen, teeltrotatie en vrije bedden.'],buy:['Controleer voorraad voor najaarsaanplant, labels en transportmateriaal.','Plan bodemonderzoek voor percelen waar een volgende aanplant voorzien is.'],next:'September: najaarsaanplant en drainage voorbereiden.'},
 {focus:'Voorbereiding najaarsaanplant',checks:['Controleer plantkwaliteit en vrijgekomen ruimte; leg werkelijk geplante aantallen vast.','Meet bodemconditie en volg afwatering na neerslag.','Maak mechanische onkruidbeheersing klaar voor najaarsopkomst.'],buy:['Plan plantgoed, labels, aanplantmateriaal en gereedschap.','Controleer afwatering, reservekoppelingen en benodigdheden voor bodemonderzoek.'],next:'Oktober: aanplant alleen bij geschikte bodemcondities.'},
 {focus:'Aanplant en waterbeheer',checks:['Controleer bodemstructuur en waterverzadiging voordat je plant.','Inspecteer nieuw geplante gewassen op correcte plantdiepte, wortelcontact en uitval.','Controleer op najaarskiemers en leg waarnemingen vast.'],buy:['Plan plantgoed, bind- en labelmateriaal en mechanisch onderhoud.','Controleer drainage-uitlaten en herstelmateriaal.'],next:'November: wateroverlast, aanplantkwaliteit en wintervoorbereiding.'},
 {focus:'Aanplant en winterklaar',checks:['Beoordeel vochtige zone extra op wateroverlast en wortelstress.','Controleer jonge planten, plantdiepte en windschade.','Werk niet op een natte, verdichtingsgevoelige bodem.'],buy:['Voorzie labels, aanplant- en herstelmateriaal; controleer drainage.'],next:'December: wintercontrole, voorraad en planning voor het voorjaar.'},
 {focus:'Winter: drainage en voorjaarsplanning',checks:['Controleer de vochtige zijde, afvoer en plassen na regen; noteer bedden met afwijkingen.','Controleer jonge aanplant op loskomen, wind- en vorstschade.','Inventariseer uitval, vrije plaatsen en onkruidsoorten; plan voorjaar op basis van waarnemingen.'],buy:['Inventariseer mechanische wiedapparatuur, slijtdelen, filters, doppen en beschermingsmiddelen.','Plan bodemonderzoek, controle van spuitapparatuur en toekomstige toelatingscontrole; koop geen middelen op voorhand zonder aangetoonde noodzaak.'],next:'Januari/februari: bodem- en machinevoorbereiding; maart: vroege controle van onkruid.'}
];

let nurserySeasonMonth=today().slice(0,7),nurseryCrop='',nurserySprayDraft={};
const nurserySprayFields=['product','registration','target','area','dose','unit','stock','label','checked'];
function nurserySeasonPeriod(){const [year,month]=nurserySeasonMonth.split('-').map(Number);return {year,month:month-1,label:nurseryMonthNames[month-1]+' '+year};}
function nurserySeasonShift(n){const p=nurserySeasonPeriod(),date=new Date(p.year,p.month+n,1,12);nurserySeasonMonth=dateString(date).slice(0,7);}
function nurseryPlanText(){
 return 'Ontwerp plantplan Semper Viridi: 48 bedden, 14.100 geplande planten, 2.757 vrije plaatsen; bedden 1,80 m, werkbreedte 18 m, spuitpaden 3,60 m, kopakker 6 m per uiteinde; onderzijde droog, bovenzijde vochtiger. Geen gemeten behandeloppervlakte. '+nurseryCropGroups.map(c=>c.name+' '+c.count+' (bed '+c.beds.join(', ')+')').join('; ')+'. Gemengde bedden 12 en 44.';
}
function nurseryCropText(){const c=nurseryCropGroups.find(c=>c.name===nurseryCrop);return c?c.name+' · bed '+c.beds.join(', ')+' · '+c.count+' geplande planten':'Alle gewasgroepen';}
function nurserySprayData(){
 const d=nurserySprayDraft,area=Number(d.area),dose=Number(d.dose),stock=d.stock===''||d.stock==null?0:Number(d.stock),unit=d.unit==='kg'?'kg':'L';
 const url=nurserySafeUrl(d.label||'');
 const official=!!url&&/(^|\.)(fytoweb\.be|phytoweb\.be|health\.belgium\.be|belgium\.be)$/.test(new URL(url).hostname);
 const ready=!!(d.product?.trim()&&d.registration?.trim()&&d.target?.trim()&&nurseryCrop&&official&&d.checked&&d.stock!==''&&d.stock!=null&&d.area!==''&&d.dose!==''&&Number.isFinite(area)&&area>0&&Number.isFinite(dose)&&dose>0&&Number.isFinite(stock)&&stock>=0);
 if(!ready)return null;
 const need=area/10000*dose;
 if(!Number.isFinite(need)||need<=0)return null;
 return {product:d.product.trim(),registration:d.registration.trim(),target:d.target.trim(),crop:nurseryCrop,area,dose,stock,unit,label:url,need,shortage:Math.max(0,need-stock)};
}
const nurseryPrecision=n=>new Intl.NumberFormat('nl-BE',{maximumFractionDigits:4,minimumFractionDigits:0}).format(n);
function nurserySprayResultHtml(){
 const x=nurserySprayData();
 if(!x)return '<p class="small muted">Vul een specifiek gewas, middel, toelatingsnummer, doel, werkelijk behandelde m², etiketdosering, voorraad (ook 0) en officiële Belgische bron in. Bevestig de controles om de berekening te tonen.</p>';
 return `<div class="nursery-spray-results"><div><span>Benodigd voor deze geplande behandeling</span><strong>${nurseryPrecision(x.need)} ${x.unit}</strong></div><div><span>Nog te voorzien (na voorraad)</span><strong>${nurseryPrecision(x.shortage)} ${x.unit}</strong></div></div><p class="small muted">${nurseryPrecision(x.area)} m² ÷ 10.000 × ${nurseryPrecision(x.dose)} ${x.unit}/ha. Hoeveelheid is een rekenresultaat van jouw gecontroleerde etiketdosering, geen toepassingsadvies of bestelling. Verifieer opnieuw vóór gebruik.</p>`;
}
function nurserySprayField(label,key,type='text',extra=''){
 return `<label>${label}<input id="nurserySpray-${key}" type="${type}" value="${esc(nurserySprayDraft[key]??'')}" ${extra}></label>`;
}
function nurserySeasonUi(enabled){
 const p=nurserySeasonPeriod(),season=nurserySeason[p.month],selected=nurseryCropGroups.find(c=>c.name===nurseryCrop);
 const mixed=selected?.beds.some(n=>n===12||n===44);
 const plans=(state.settings?.nurseryPreparations||[]).filter(x=>x.month===nurserySeasonMonth);
 return `<section class="card nursery-season"><div class="section-head"><div><div class="eyebrow">SEIZOENSPLANNER</div><h3>${esc(season.focus)}</h3><p class="small muted">${esc(p.label)} · algemene aandachtspunten, afstemmen op waarnemingen en weer.</p></div><div class="toolbar nursery-month-controls"><button class="secondary" data-action="nursery-season-prev" aria-label="Vorige maand">‹</button><input id="nurserySeasonMonth" aria-label="Kies maand" type="month" value="${esc(nurserySeasonMonth)}"><button class="secondary" data-action="nursery-season-next" aria-label="Volgende maand">›</button><button class="ghost" data-action="nursery-season-current">Deze maand</button></div></div>
 <div class="nursery-season-grid"><div><h4>Deze maand controleren</h4><ul>${season.checks.map(v=>`<li>${esc(v)}</li>`).join('')}</ul></div><div><h4>Voorraad en voorbereiding</h4><ul>${season.buy.map(v=>`<li>${esc(v)}</li>`).join('')}</ul></div></div><div class="notice"><strong>Vooruitblik:</strong> ${esc(season.next)}</div><button class="primary" data-action="nursery-month-advice" ${enabled?'':'disabled'}>Vraag actueel AI-maandadvies</button><p class="small muted">Deze knop verstuurt het getoonde plantplan en de gekozen periode naar OpenAI, met webonderzoek. De basisplanner blijft ook zonder AI beschikbaar.</p></section>
 <section class="card nursery-plan"><div class="section-head"><div><h3>Mijn plantplan vollegrond</h3><p class="small muted">Ontwerp volgens jouw aangeleverde plan; aantallen zijn geplande planten, niet een actuele voorraadtelling.</p></div></div><div class="nursery-plan-metrics"><div><strong>48</strong><small>Bedden</small></div><div><strong>14.100</strong><small>Planten</small></div><div><strong>2.757</strong><small>Vrije plaatsen</small></div></div><p class="small muted">Bedden 1,80 m · werkbreedte 18 m · spuitpaden 3,60 m · boven vochtiger, onder droger. Bedlengtes/behandelde m² zijn niet afgeleid uit de afbeelding.</p>
 <label>Bekijk gewasgroep<select id="nurseryCrop"><option value="">Alle gewasgroepen / kies om te berekenen</option>${nurseryCropGroups.map(c=>`<option value="${esc(c.name)}" ${c.name===nurseryCrop?'selected':''}>${esc(c.name)} · ${c.count} planten</option>`).join('')}</select></label>${selected?`<div class="notice">${esc(nurseryCropText())}${mixed?' · Let op: gemengd bed; behandel gewassen alleen als de toelating dit dekt.':''}</div>`:''}
 <details><summary>Alle gewasgroepen en bednummers</summary><div class="table-wrap"><table><thead><tr><th>Gewas</th><th>Bedden</th><th>Planten</th></tr></thead><tbody>${nurseryCropGroups.map(c=>`<tr><td>${esc(c.name)}</td><td>${c.beds.join(', ')}</td><td>${nurseryPrecision(c.count)}</td></tr>`).join('')}</tbody></table></div></details></section>
 <section class="card nursery-spray"><h3>Gewasbescherming voorbereiden</h3><p>Begin met scouting en niet-chemische opties. Laat bij onvoldoende beheersing een middel voor het juiste gewas, doel en teeltwijze controleren. Geen standaardspuitschema of automatisch middelen kopen.</p><div class="toolbar"><a class="secondary nursery-link" href="https://fytoweb.be/nl/gewasbeschermingsmiddelen/toelatingen-van-gewasbeschermingsmiddelen-raadplegen" target="_blank" rel="noopener noreferrer">Toelatingen raadplegen (Fytoweb) ↗</a><button class="secondary" data-action="nursery-product-advice" ${enabled?'':'disabled'}>Zoek met AI naar passende opties</button></div><p class="small muted">Kies hierboven het gewas en vul hieronder het vastgestelde onkruid, de plaag of ziekte in. AI zoekt actuele toelatingen, maar kan geen toelating garanderen. Gebruik alleen een door jou gecontroleerde officiële toelatingsakte.</p>
 <div class="form-grid">${nurserySprayField('Vastgesteld doel / probleem','target','text','maxlength="200"')}${nurserySprayField('Middel (volledige productnaam)','product','text','maxlength="160"')}${nurserySprayField('Belgisch toelatingsnummer','registration','text','maxlength="80"')}${nurserySprayField('Werkelijk behandelde oppervlakte (m²)','area','number','min="0.01" step="any" inputmode="decimal"')}${nurserySprayField('Gecontroleerde etiketdosering per ha','dose','number','min="0.0001" step="any" inputmode="decimal"')}<label>Dosiseenheid<select id="nurserySpray-unit"><option value="L" ${nurserySprayDraft.unit!=='kg'?'selected':''}>L/ha</option><option value="kg" ${nurserySprayDraft.unit==='kg'?'selected':''}>kg/ha</option></select></label>${nurserySprayField('Beschikbare voorraad (zelfde eenheid)','stock','number','min="0" step="any" inputmode="decimal"')}${nurserySprayField('Link naar officiële toelatingsakte','label','url','maxlength="2048" placeholder="https://…"')}<label class="full nursery-option"><input id="nurserySpray-checked" type="checkbox" ${nurserySprayDraft.checked?'checked':''}> Ik heb de actuele Belgische toelating, gewas/teeltwijze, doel, juiste hectaregrondslag, dosering, toepassingsvoorwaarden, bufferzone, driftreductie en geldige fytolicentie gecontroleerd.</label></div>
 <p class="small muted">Alleen voor etiketten met dosering per hectare van de gemeten behandelde oppervlakte. Niet gebruiken voor doseringen per 100 L, per plant, kroonhoogte, bladwandoppervlak of andere grondslag.</p><div id="nurserySprayResult">${nurserySprayResultHtml()}</div><button class="secondary" data-action="nursery-save-preparation">Bewaar als voorbereiding</button><p class="small muted">Geen spuitregistratie: de behandeling is nog niet uitgevoerd.</p>
 <h4>Voorbereidingen · ${esc(p.label)}</h4>${plans.length?`<div class="nursery-prep-list">${plans.map(x=>`<div class="nursery-prep-row"><div><strong>${esc(x.product)} · ${esc(x.registration)}</strong><small>${esc(x.crop)} · ${esc(x.target)} · ${nurseryPrecision(x.area)} m²</small><small>Benodigd ${nurseryPrecision(x.need)} ${esc(x.unit)} · nog te voorzien ${nurseryPrecision(x.shortage)} ${esc(x.unit)}</small></div><button class="ghost tiny" data-action="nursery-remove-preparation" data-id="${esc(x.id)}">Verwijder</button></div>`).join('')}</div>`:'<p class="small muted">Nog geen voorbereidingen bewaard.</p>'}</section>`;
}
async function nurserySeasonAction(name,btn){
 if(name==='nursery-season-prev'||name==='nursery-season-next'){nurserySeasonShift(name==='nursery-season-prev'?-1:1);nurserySprayDraft.checked=false;render();return;}
 if(name==='nursery-season-current'){nurserySeasonMonth=today().slice(0,7);nurserySprayDraft.checked=false;render();return;}
 if(name==='nursery-month-advice'||name==='nursery-product-advice'){
  if(!nurseryAvailable()||nurseryBusy)return;
  if(name==='nursery-product-advice'&&(!nurseryCrop||!nurserySprayDraft.target?.trim()))return notice('Kies een gewas en vul het waargenomen probleem in.',true);
  const p=nurserySeasonPeriod();
  const question=name==='nursery-month-advice'?
   'Maak actueel, preventief maandadvies voor '+p.label+' én de volgende 4 weken. Geef concrete waarnemingen, volgorde en timing, mechanische/sanitaire opties, voorraad en voorbereidingen, gesplitst waar gewassen verschillen. Geen automatische chemische kalenderbehandeling. Als een middel relevant kan zijn, controleer de officiële Belgische toelating voor exact gewas, doel en teeltwijze en vermeld bron/registratienummer, anders zeg dat verificatie ontbreekt.':
   'Zoek actuele Belgische opties voor '+nurseryCropText()+' met vastgesteld probleem: '+nurserySprayDraft.target.trim()+'. Geplande periode: '+p.label+'. Start met niet-chemische opties. Noem alleen concrete gewasbeschermingsmiddelen waarvan de officiële actuele toelatingsakte exact dit gewas, doel, teeltwijze en toepassingsmethode ondersteunt; citeer de akte, datum, toelatingsnummer en beperkingen. Zonder officiële verificatie geen middel of dosering adviseren. Behandel gemengde bedden afzonderlijk. Vraag de werkelijk te behandelen m² en bevestigde etiketgrondslag voordat hoeveelheden worden berekend.';
  nurseryDraft=question+'\n\n'+nurseryPlanText();nurserySearch=true;await nurseryAction('nursery-send',btn);if(page==='nursery')$('#nurseryThread')?.scrollIntoView?.({block:'start',behavior:'smooth'});return;
 }
 if(name==='nursery-save-preparation'){
  const data=nurserySprayData();if(!data)return notice('Vul de gegevens aan en bevestig de toelatingscontrole.',true);
  const month=nurserySeasonMonth,id=uid();
  const ok=await commit(s=>{s.settings.nurseryPreparations??=[];s.settings.nurseryPreparations.push({...data,id,month,checkedDate:today()});});
  if(ok){notice('Voorbereiding bewaard.');nurserySprayDraft={};render();}return;
 }
 if(name==='nursery-remove-preparation'){
  if(!confirm('Deze voorbereiding verwijderen?'))return;
  const ok=await commit(s=>{s.settings.nurseryPreparations=(s.settings.nurseryPreparations||[]).filter(x=>x.id!==btn.dataset.id);});
  if(ok)notice('Voorbereiding verwijderd.');return;
 }
}
document.addEventListener('change',e=>{
 const id=e.target.id;
 if(id==='nurserySeasonMonth'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(e.target.value)){nurserySeasonMonth=e.target.value;nurserySprayDraft.checked=false;render();}
 if(id==='nurseryCrop'){nurseryCrop=e.target.value;nurserySprayDraft.checked=false;render();}
});
document.addEventListener('input',e=>{
 const id=e.target.id;if(!id?.startsWith('nurserySpray-'))return;const key=id.slice(13);if(!nurserySprayFields.includes(key))return;
 nurserySprayDraft[key]=key==='checked'?e.target.checked:e.target.value;
 if(['product','registration','target','area','dose','unit','label'].includes(key)){nurserySprayDraft.checked=false;const check=$('#nurserySpray-checked');if(check)check.checked=false;}
 const result=$('#nurserySprayResult');if(result)result.innerHTML=nurserySprayResultHtml();
});

// Curated knowledge bank: exported files are parsed only in the browser.
// Only manually saved notes are persisted, and only selected notes are sent to the AI.
const nurseryKnowledgeMaxNotes=60,nurseryKnowledgeMaxNote=9000,nurseryKnowledgeMaxContext=10000;
let nurseryKnowledgeSelected=new Set(),nurseryImportItems=[],nurseryImportQuery='',nurseryImportError='',nurseryImportBusy=false,nurseryImportGeneration=0;
function resetNurseryKnowledge(){nurseryImportGeneration++;nurseryKnowledgeSelected.clear();nurseryImportItems=[];nurseryImportQuery='';nurseryImportError='';nurseryImportBusy=false;}
function nurseryKnowledgeNotes(){return Array.isArray(state.settings?.nurseryKnowledge)?state.settings.nurseryKnowledge:[];}
function nurseryKnowledgeContext(){
 const notes=nurseryKnowledgeNotes().filter(n=>nurseryKnowledgeSelected.has(n.id));
 const text=notes.map(n=>'['+n.title+' | '+(n.category||'Algemeen')+' | '+(n.date||'Datum niet ingevuld')+']\n'+n.text).join('\n\n---\n\n');
 return {text,count:notes.length,tooLong:text.length>nurseryKnowledgeMaxContext};
}
function nurseryKnowledgeUi(){
 const notes=nurseryKnowledgeNotes(),ctx=nurseryKnowledgeContext();
 return `<section class="card nursery-knowledge"><div class="section-head"><div><h3>Mijn kennisbank</h3><p class="small muted">Bewaar eerdere adviezen, waarnemingen en geselecteerde ChatGPT-gesprekken. Online opgeslagen notities zijn beschikbaar op pc en gsm.</p></div><div class="toolbar"><button class="secondary" data-action="nursery-knowledge-new">+ Kennisnotitie</button><button class="secondary" data-action="nursery-knowledge-import">ChatGPT importeren</button></div></div><div class="nursery-knowledge-info"><strong>${notes.length} bewaarde notities · ${ctx.count} geselecteerd</strong><span class="small muted">${ctx.text.length.toLocaleString('nl-BE')} / ${nurseryKnowledgeMaxContext.toLocaleString('nl-BE')} tekens voor de volgende AI-vraag. Alleen aangevinkte notities worden meegestuurd; selectie blijft tijdens deze sessie.</span>${ctx.tooLong?'<p class="warning-box small">Te veel tekst geselecteerd. Vink minder notities aan of kort ze in voordat je een vraag verstuurt.</p>':''}</div>
 ${notes.length?`<div class="nursery-knowledge-list">${notes.map(n=>`<div class="nursery-knowledge-row"><label class="nursery-knowledge-select"><input type="checkbox" class="nursery-knowledge-checkbox" data-id="${esc(n.id)}" ${nurseryKnowledgeSelected.has(n.id)?'checked':''} ${nurseryBusy?'disabled':''}><span><strong>${esc(n.title)}</strong><small>${esc(n.category||'Algemeen')} · ${esc(n.date||'Geen datum')} · ${n.text.length.toLocaleString('nl-BE')} tekens</small></span></label><div class="toolbar"><button class="ghost tiny" data-action="nursery-knowledge-edit" data-id="${esc(n.id)}">Bekijk / wijzig</button><button class="danger tiny" data-action="nursery-knowledge-delete" data-id="${esc(n.id)}">Verwijder</button></div></div>`).join('')}</div>`:'<p class="small muted">Nog geen kennisnotities. Begin met een gesprek over bijvoorbeeld plantplan, waterbeheer of onkruidbeheersing.</p>'}
 <p class="small muted">Geen automatische synchronisatie met ChatGPT. Oude adviezen kunnen verouderd zijn; controleer actuele toelatingen en omstandigheden opnieuw.</p></section>`;
}
function nurseryKnowledgeEditor(note={}){
 openModal(note.id?'Kennisnotitie wijzigen':'Nieuwe kennisnotitie',`<input id="knowledgeNoteId" type="hidden" value="${esc(note.id||'')}"><input id="knowledgeSourceId" type="hidden" value="${esc(note.sourceId||'')}"><input id="knowledgeSourceLabel" type="hidden" value="${esc(note.source||'Eigen notitie')}"><div class="form-grid">${field('Titel *','knowledgeTitle','text',note.title||'','maxlength="150"')}${field('Categorie','knowledgeCategory','text',note.category||'Teeltadvies','maxlength="80"')}${field('Datum bron of gesprek','knowledgeDate','date',note.date||today())}</div><label>Inhoud (max. 9.000 tekens)<textarea id="knowledgeText" maxlength="9000" rows="12" placeholder="Bewaar alleen feiten, afspraken en advies dat relevant is voor de kwekerij…">${esc(note.text||'')}</textarea></label>${note.truncated?'<p class="warning-box small">Dit gesprek was langer dan 9.000 tekens. Een ingekort fragment is ingevuld. Controleer en vat samen vóór opslaan.</p>':''}<p class="small muted">Bron: ${esc(note.source||'Eigen notitie')}. Controleer gevoelige gegevens en verouderde adviezen. Opslaan bewaart de notitie in je app, maar stuurt ze nog niet naar OpenAI.</p>${saveBtn('nursery-knowledge-save')}`);
}
function nurseryExportDate(value){const n=Number(value);if(!Number.isFinite(n)||n<=0)return '';try{return new Date(n<1e12?n*1000:n).toISOString().slice(0,10)}catch{return '';}}
function nurseryReadExport(data){
 const rows=Array.isArray(data)?data:Array.isArray(data?.conversations)?data.conversations:[];
 // Only select actual conversation objects. Never include account/metadata files.
 return rows.filter(x=>x&&typeof x==='object'&&(x.mapping&&typeof x.mapping==='object'||Array.isArray(x.messages))).slice(0,20000).map((entry,index)=>({key:String(entry.id||entry.conversation_id||'export-'+index).slice(0,150),title:String(entry.title||'Gesprek zonder titel').slice(0,150),date:nurseryExportDate(entry.create_time||entry.update_time),entry}));
}
function nurseryHistoryText(item){
 const raw=item.entry;let messages=[];
 if(raw.mapping&&typeof raw.mapping==='object'){
  const map=raw.mapping,visited=new Set();let id=raw.current_node;
  // Follow the chosen branch, so regenerated answers do not appear in duplicate.
  if(typeof id==='string'&&map[id]){
   while(id&&map[id]&&!visited.has(id)&&visited.size<10000){visited.add(id);const node=map[id];if(node.message)messages.push(node.message);id=node.parent;}
   messages.reverse();
  }else messages=Object.values(map).map(n=>n?.message).filter(Boolean).sort((a,b)=>(a.create_time||0)-(b.create_time||0));
 }else if(Array.isArray(raw.messages))messages=raw.messages;
 const pieces=[];
 for(const m of messages){
  const role=m.author?.role||m.role;if(role!=='user'&&role!=='assistant')continue;
  const content=m.content;
  const parts=Array.isArray(content?.parts)?content.parts:typeof content==='string'?[content]:typeof content?.text==='string'?[content.text]:[];
  const text=parts.filter(p=>typeof p==='string').join('\n').trim();
  if(text)pieces.push((role==='user'?'Simon / gebruiker':'AI')+': '+text);
 }
 return pieces.join('\n\n');
}
function nurseryNoteExcerpt(text){return text.length<=nurseryKnowledgeMaxNote?{text,truncated:false}:{text:text.slice(0,2900)+'\n\n[Een middendeel van het gesprek is weggelaten; controleer en vat samen.]\n\n'+text.slice(-5950),truncated:true};}
function nurseryImportList(){
 if(nurseryImportBusy)return '<p class="small muted" role="status">Export wordt lokaal gelezen…</p>';
 if(nurseryImportError)return `<p class="warning-box small" role="alert">${esc(nurseryImportError)}</p>`;
 if(!nurseryImportItems.length)return '<p class="small muted">Selecteer het conversations-JSON-bestand uit je uitgepakte ChatGPT-export.</p>';
 const q=nurseryImportQuery.toLocaleLowerCase('nl-BE').trim(),found=nurseryImportItems.filter(x=>!q||x.title.toLocaleLowerCase('nl-BE').includes(q));
 return `<p class="small muted">${found.length} gesprekken gevonden · maximaal 40 tegelijk weergegeven. Zoek op titel.</p><div class="nursery-import-list">${found.slice(0,40).map(x=>{const index=nurseryImportItems.indexOf(x),existing=nurseryKnowledgeNotes().some(n=>n.sourceId==='chatgpt:'+x.key);return `<div class="nursery-import-row"><div><strong>${esc(x.title)}</strong><small>${esc(x.date||'Geen datum')}${existing?' · al geïmporteerd':''}</small></div><button class="secondary tiny" data-action="nursery-knowledge-pick" data-index="${index}" ${existing?'disabled':''}>Selecteer</button></div>`}).join('')}</div>`;
}
function nurseryImportModal(){
 openModal('ChatGPT-gesprekken selecteren',`<p>Download je ChatGPT-export, pak de ZIP uit en selecteer het JSON-bestand met gesprekken. De volledige export blijft op dit apparaat; alleen een door jou bekeken en opgeslagen notitie wordt in de bedrijfsdatabase bewaard.</p><p><a href="https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data" target="_blank" rel="noopener noreferrer">ChatGPT-export aanvragen ↗</a></p><label>Gesprekkenbestand (JSON, maximaal 40 MB)<input type="file" id="nurseryImportFile" accept=".json,application/json"></label><label>Zoek een gesprek<input id="nurseryImportQuery" type="search" value="${esc(nurseryImportQuery)}" placeholder="Bijv. drainage, plantafstand, onkruid"></label><div id="nurseryImportResults">${nurseryImportList()}</div><div class="toolbar"><button class="ghost" data-action="nursery-knowledge-forget-export">Exporteerbestand uit geheugen wissen</button><button class="secondary" data-action="close-modal">Sluiten</button></div>`);
}
async function nurseryImportFile(file){
 if(!file)return;
 if(file.size>40*1024*1024){nurseryImportGeneration++;nurseryImportBusy=false;nurseryImportItems=[];nurseryImportError='Dit bestand is groter dan 40 MB. Importeer een kleiner gesprekkenbestand of plak een geselecteerd gesprek als notitie.';$('#nurseryImportResults').innerHTML=nurseryImportList();return;}
 const epoch=nurseryEpoch,generation=++nurseryImportGeneration; nurseryImportBusy=true;nurseryImportItems=[];nurseryImportError='';$('#nurseryImportResults').innerHTML=nurseryImportList();
 try{const parsed=JSON.parse(await file.text());if(epoch!==nurseryEpoch||generation!==nurseryImportGeneration)return;nurseryImportItems=nurseryReadExport(parsed);if(!nurseryImportItems.length)nurseryImportError='Geen herkenbare gesprekken gevonden. Kies het gesprekken-JSON-bestand, niet een accountbestand of de ZIP.';}
 catch{if(epoch===nurseryEpoch&&generation===nurseryImportGeneration)nurseryImportError='Dit bestand kon niet als gesprekken-JSON worden gelezen.';}
 finally{if(epoch===nurseryEpoch&&generation===nurseryImportGeneration){nurseryImportBusy=false;const el=$('#nurseryImportResults');if(el)el.innerHTML=nurseryImportList();}}
}
async function nurseryKnowledgeAction(name,btn){
 if(name==='nursery-knowledge-new'){nurseryKnowledgeEditor();return;}
 if(name==='nursery-knowledge-import'){nurseryImportModal();return;}
 if(name==='nursery-knowledge-forget-export'){nurseryImportGeneration++;nurseryImportBusy=false;nurseryImportItems=[];nurseryImportQuery='';nurseryImportError='';nurseryImportModal();return;}
 if(name==='nursery-knowledge-pick'){
  const item=nurseryImportItems[Number(btn.dataset.index)];if(!item)return;
  const sourceId='chatgpt:'+item.key;
  if(nurseryKnowledgeNotes().some(n=>n.sourceId===sourceId))return notice('Dit gesprek staat al in je kennisbank.',true);
  const excerpt=nurseryNoteExcerpt(nurseryHistoryText(item));if(!excerpt.text)return notice('Geen tekst gevonden in dit gesprek.',true);
  nurseryKnowledgeEditor({title:item.title,date:item.date,sourceId,source:'ChatGPT-export',...excerpt});return;
 }
 if(name==='nursery-knowledge-save-chat'){
  if(!nurseryMessages.length||nurseryBusy)return;
  const excerpt=nurseryNoteExcerpt(nurseryMessages.map(m=>(m.role==='user'?'Gebruiker':'AI')+': '+m.text).join('\n\n'));
  nurseryKnowledgeEditor({title:(nurseryMessages.find(m=>m.role==='user')?.text||'AI-gesprek').slice(0,150),source:'Kwekerij-assistent',...excerpt});return;
 }
 if(name==='nursery-knowledge-edit'){const note=nurseryKnowledgeNotes().find(n=>n.id===btn.dataset.id);if(note)nurseryKnowledgeEditor(note);return;}
 if(name==='nursery-knowledge-delete'){
  if(!confirm('Deze kennisnotitie definitief uit je app verwijderen?'))return;
  const id=btn.dataset.id,ok=await commit(s=>{s.settings.nurseryKnowledge=(s.settings.nurseryKnowledge||[]).filter(n=>n.id!==id)});
  if(ok){nurseryKnowledgeSelected.delete(id);notice('Kennisnotitie verwijderd.');render();}return;
 }
 if(name==='nursery-knowledge-save'){
  const id=val('knowledgeNoteId')||uid(),title=val('knowledgeTitle'),text=val('knowledgeText'),date=val('knowledgeDate'),category=val('knowledgeCategory'),sourceId=val('knowledgeSourceId'),source=val('knowledgeSourceLabel')||'Eigen notitie';
  if(!title||!text||title.length>150||text.length>nurseryKnowledgeMaxNote)return notice('Vul titel en inhoud in (max. 9.000 tekens).',true);
  if(date&&!financeValidDate(date))return notice('Kies een geldige brondatum.',true);
  const exists=nurseryKnowledgeNotes().some(n=>n.id===id);
  if(!exists&&nurseryKnowledgeNotes().length>=nurseryKnowledgeMaxNotes)return notice('Maximaal 60 kennisnotities. Kort de kennisbank in.',true);
  if(sourceId&&nurseryKnowledgeNotes().some(n=>n.sourceId===sourceId&&n.id!==id))return notice('Dit gesprek is al geïmporteerd.',true);
  const note={id,title,text,date,category:category.slice(0,80),sourceId:sourceId.slice(0,180),source:source.slice(0,80),updated:today()};
  const ok=await commit(s=>{s.settings.nurseryKnowledge??=[];const at=s.settings.nurseryKnowledge.findIndex(n=>n.id===id);if(at>=0)s.settings.nurseryKnowledge[at]=note;else s.settings.nurseryKnowledge.push(note);});
  if(ok){closeModal();notice('Kennisnotitie bewaard. Selecteer ze als je die wilt meenemen in een AI-vraag.');}return;
 }
}
document.addEventListener('change',e=>{
 if(e.target.id==='nurseryImportFile')nurseryImportFile(e.target.files?.[0]);
 if(e.target.classList?.contains('nursery-knowledge-checkbox')){const id=e.target.dataset.id;if(e.target.checked)nurseryKnowledgeSelected.add(id);else nurseryKnowledgeSelected.delete(id);render();}
});
document.addEventListener('input',e=>{if(e.target.id==='nurseryImportQuery'){nurseryImportQuery=e.target.value;const el=$('#nurseryImportResults');if(el)el.innerHTML=nurseryImportList();}});

// The chat is session-only. The optional profile and explicit knowledge notes can be saved.
let nurseryMessages=[],nurseryDraft='',nurseryProfileDraft=null,nurseryIncludeProfile=true,nurserySearch=false,nurseryBusy=false,nurseryError='',nurseryEpoch=0;
function resetNurserySession(){nurseryEpoch++;nurseryMessages=[];nurseryDraft='';nurseryProfileDraft=null;nurseryIncludeProfile=true;nurserySearch=false;nurseryBusy=false;nurseryError='';nurserySeasonMonth=today().slice(0,7);nurseryCrop='';nurserySprayDraft={};resetNurseryKnowledge();}
function nurseryProfile(){return nurseryProfileDraft??String(state.settings?.nurseryProfile??nurseryPlanText());}
function nurseryAvailable(){return mode==='online'&&config.nurseryAiReady===true&&!!token;}
function nurserySafeUrl(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';}catch{return '';}}
function nurseryAnswerHtml(m){
 const text=String(m.text||''),annotations=(Array.isArray(m.citations)?m.citations:[]).filter(c=>nurserySafeUrl(c.url));
 const indexed=annotations.filter(c=>Number.isInteger(c.start)&&Number.isInteger(c.end)&&c.start>=0&&c.end<=text.length&&c.end>c.start).sort((a,b)=>a.start-b.start);
 let output='',cursor=0;
 for(const c of indexed){if(c.start<cursor)continue;output+=esc(text.slice(cursor,c.start))+'<a href="'+esc(nurserySafeUrl(c.url))+'" target="_blank" rel="noopener noreferrer">'+esc(text.slice(c.start,c.end))+'</a>';cursor=c.end;}
 output+=esc(text.slice(cursor));
 const sources=[...new Map(annotations.map(c=>[c.url,c])).values()];
 return '<div class="nursery-answer-text">'+output+'</div>'+(sources.length?'<div class="nursery-sources"><strong>Bronnen</strong>'+sources.map(c=>'<a href="'+esc(nurserySafeUrl(c.url))+'" target="_blank" rel="noopener noreferrer">'+esc(c.title||c.url)+'</a>').join('')+'</div>':'')+(m.truncated?'<p class="small muted">Het antwoord is afgebroken. Vraag gerust om het vervolg.</p>':'');
}
function nursery(){
 const enabled=nurseryAvailable(),profile=nurseryProfile();
 const prompts=['Maak een teeltplanning voor mijn haagplanten.','Welke controles doe ik bij natte grond en wortelproblemen?','Help me een irrigatie- en drainageplan opstellen.','Welke werkzaamheden zijn deze maand prioritair?'];
 return `<div class="nursery-layout"><section class="card nursery-hero"><div><div class="eyebrow">SEMPER VIRIDI · BOOMKWEKERIJ</div><h2>Boomkwekerij</h2><p class="muted small">Maandadvies, voorraadvoorbereiding, plantplan en AI-teeltassistent.</p></div><span class="pill ${enabled?'':'amber'}">${enabled?'AI beschikbaar':'Nog niet geactiveerd'}</span></section>
 ${!enabled?`<section class="card nursery-config"><h3>Assistent activeren</h3><p>${mode==='demo'?'Meld je aan in je echte online app. In de demoversie worden geen AI-vragen verzonden.':'Voeg in Render een OpenAI API-sleutel toe als OPENAI_API_KEY en zet ENABLE_NURSERY_AI op true. De sleutel blijft uitsluitend op de server.'}</p><p class="small muted">De OpenAI API heeft aparte kosten van je ChatGPT-abonnement. Deze schermen werken ook zonder sleutel, maar er worden dan geen AI-antwoorden gegenereerd.</p></section>`:''}
 ${nurserySeasonUi(enabled)}
 ${nurseryKnowledgeUi()}
 <section class="card nursery-profile"><h3>Mijn teeltprofiel</h3><p class="small muted">Vul bijvoorbeeld plantsoorten, percelen, grondtype, plantafstanden, irrigatie en machines in. Alleen deze tekst wordt meegestuurd wanneer jij dat aanvinkt.</p><label>Teeltgegevens<textarea id="nurseryProfile" maxlength="2500" rows="5" placeholder="Bijv. zandleem, 1,8 m bedden, haagplanten in vollegrond; peilgestuurde drainage…">${esc(profile)}</textarea></label><div class="toolbar"><button class="secondary" data-action="nursery-save-profile" ${saving||nurseryBusy?'disabled':''}>Profiel bewaren</button><label class="nursery-option"><input id="nurseryIncludeProfile" type="checkbox" ${nurseryIncludeProfile?'checked':''} ${nurseryBusy?'disabled':''}> Profiel meenemen</label></div></section>
 <section class="card nursery-chat"><div class="section-head"><div><h3>Gesprek</h3><p class="small muted">Dit AI-gesprek is tijdelijk totdat je het als kennisnotitie bewaart. Je teeltprofiel en voorbereidingen blijven beschikbaar.</p></div><div class="toolbar"><button class="secondary tiny" data-action="nursery-knowledge-save-chat" ${nurseryBusy||!nurseryMessages.length?'disabled':''}>Bewaar gesprek</button><button class="ghost tiny" data-action="nursery-clear" ${nurseryBusy?'disabled':''}>Nieuw gesprek</button></div></div><div class="nursery-thread" id="nurseryThread" role="log" aria-live="polite">${nurseryMessages.length?nurseryMessages.map(m=>`<article class="nursery-message ${m.role==='user'?'nursery-user':'nursery-assistant'}"><strong>${m.role==='user'?'Jij':'Kwekerij-assistent'}</strong>${m.role==='user'?'<div class="nursery-answer-text">'+esc(m.text)+'</div>':nurseryAnswerHtml(m)}</article>`).join(''):'<p class="small muted">Waar wil je vandaag mee aan de slag?</p>'}${nurseryBusy?'<div class="nursery-message nursery-assistant" role="status">Bezig met je vraag…</div>':''}</div>
 ${!nurseryMessages.length?`<div class="nursery-prompts">${prompts.map((q,i)=>`<button class="secondary" data-action="nursery-prompt" data-question="${esc(q)}">${esc(q)}</button>`).join('')}</div>`:''}
 ${nurseryError?`<p class="warning-box small" role="alert">${esc(nurseryError)}</p>`:''}
 <label>Je vraag<textarea id="nurseryQuestion" maxlength="4500" rows="4" placeholder="Stel je vraag over de boomkwekerij…" ${nurseryBusy?'disabled':''}>${esc(nurseryDraft)}</textarea></label>
 <div class="nursery-send"><label class="nursery-option"><input id="nurserySearch" type="checkbox" ${nurserySearch?'checked':''} ${nurseryBusy?'disabled':''}> Actuele bronnen zoeken</label><button class="primary" data-action="nursery-send" ${!enabled||nurseryBusy?'disabled':''}>${nurseryBusy?'Even geduld…':'Vraag versturen'}</button></div>
 <p class="small muted">Je vraag, recente chatberichten, gekozen kennisnotities en (indien aangevinkt) je teeltprofiel gaan naar OpenAI. Deel geen wachtwoorden, klantgegevens of andere gevoelige informatie. AI kan fouten maken; verifieer officiële toelatingen en veiligheidsadvies.</p></section></div>`;
}
function nurseryRecentMessages(){
 const list=nurseryMessages.slice(-12).map(m=>({role:m.role,text:m.text.slice(0,4500)}));
 while(list[0]?.role==='assistant')list.shift();
 let size=list.reduce((n,m)=>n+m.text.length,0);
 while(list.length>1&&size>21000){size-=list.shift().text.length;while(list[0]?.role==='assistant')size-=list.shift().text.length;}
 return list;
}
async function nurseryAction(name,btn){
 if(name.startsWith('nursery-knowledge-'))return nurseryKnowledgeAction(name,btn);
 if(name.startsWith('nursery-season-')||['nursery-month-advice','nursery-product-advice','nursery-save-preparation','nursery-remove-preparation'].includes(name))return nurserySeasonAction(name,btn);
 if(name==='nursery-prompt'){nurseryDraft=btn.dataset.question||'';nurseryError='';render();$('#nurseryQuestion')?.focus();return;}
 if(name==='nursery-clear'){if(nurseryBusy)return;if(nurseryMessages.length&&!confirm('Dit tijdelijke gesprek wissen?'))return;nurseryMessages=[];nurseryDraft='';nurseryError='';render();return;}
 if(name==='nursery-save-profile'){
  const profile=nurseryProfile().slice(0,2500);
  const ok=await commit(s=>{s.settings.nurseryProfile=profile;});
  if(ok){nurseryProfileDraft=null;notice('Teeltprofiel opgeslagen.');if(page==='nursery')render();}return;
 }
 if(name==='nursery-send'){
  if(!nurseryAvailable()||nurseryBusy)return;
  const question=nurseryDraft.trim();if(!question)return notice('Typ eerst je vraag.',true);
  const knowledge=nurseryKnowledgeContext();if(knowledge.tooLong)return notice('Te veel kennis geselecteerd. Vink minder notities aan of kort ze in.',true);
  const generation=nurseryEpoch;
  nurseryBusy=true;nurseryError='';nurseryMessages.push({role:'user',text:question});nurseryDraft='';
  const body={messages:nurseryRecentMessages(),profile:nurseryIncludeProfile?nurseryProfile().slice(0,2500):'',search:nurserySearch,...(knowledge.text?{knowledge:knowledge.text}:{})};
  if(page==='nursery')render();
  try{
   const answer=await api('/api/nursery/chat',{method:'POST',body:JSON.stringify(body)});
   if(nurseryEpoch!==generation)return;
   if(typeof answer.text!=='string'||!answer.text.trim())throw Error('Geen antwoord ontvangen.');
   nurseryMessages.push({role:'assistant',text:answer.text,citations:answer.citations||[],truncated:answer.truncated});nurseryMessages=nurseryMessages.slice(-20);
  }catch(e){if(nurseryEpoch===generation){nurseryMessages.pop();nurseryDraft=question;nurseryError=e.message||'Verbinding mislukt.';}}
  finally{if(nurseryEpoch===generation){nurseryBusy=false;if(page==='nursery'){render();const thread=$('#nurseryThread');if(thread)thread.scrollTop=thread.scrollHeight;}}}
 }
}
document.addEventListener('input',e=>{if(e.target.id==='nurseryQuestion')nurseryDraft=e.target.value;if(e.target.id==='nurseryProfile')nurseryProfileDraft=e.target.value;if(e.target.id==='nurseryIncludeProfile')nurseryIncludeProfile=e.target.checked;if(e.target.id==='nurserySearch')nurserySearch=e.target.checked;});

function nav(){let links=[['dashboard','▦','Overzicht'],['calendar','▤','Agenda'],['tasks','✓','Taken & deadlines'],['clients','◈','Klanten'],['jobs','▧','Werven'],['entries','◷','Werkbonnen'],['hours','◴','Gepresteerde uren'],['articles','▤','Artikelen & prijzen'],['quotes','≡','Offertes'],['invoices','€','Facturatie'],['financial','▥','Financieel dashboard'],['nursery','✳','Boomkwekerij'],['machines','⚙','Machines'],['portal','↗','Klantenportaal'],['settings','⚙','Instellingen']];$('#nav').innerHTML=links.map(([id,ico,name])=>`<button class="nav-btn ${page===id?'active':''}" data-page="${id}"><span>${ico}</span>${name}</button>`).join('');$('#pageTitle').textContent=links.find(x=>x[0]===page)?.[2]||'Overzicht';$('#crumb').textContent='SEMPER VIRIDI / '+(mode==='online'?'ONLINE':'DEMO');syncMobileNav()}
const card=(inner)=>`<section class="card">${inner}</section>`;
function render(){try{nav();$('#content').innerHTML=({dashboard,calendar,tasks,clients,jobs,entries,hours,articles,quotes,invoices,financial,nursery,machines,portal,settings})[page]()}catch(error){console.error('Scherm kon niet worden geladen:',error);$('#content').innerHTML=`<section class="card"><h2>Dit onderdeel kon niet geladen worden</h2><p>${esc(error?.message||'Onbekende fout')}</p><button class="secondary" data-page="dashboard">Terug naar overzicht</button></section>`;notice('Er is een fout opgetreden bij het laden van dit onderdeel.',true)}}
const dateRows=(start,n)=>Array.from({length:n},(_,i)=>nextDate(start,i));
function agendaNames(values){
 const list=Array.isArray(values)?values:[];
 return [...new Map(list.map(cleanEmployeeName).filter(n=>n&&employeeKey(n)!=='ikzelf').map(n=>[employeeKey(n),n])).values()];
}
function agendaEventTeam(event){return agendaNames(event?.plannedEmployees);}
function agendaDayTeam(date){const plans=state.settings?.agendaDayTeams;return agendaNames(plans?.[date]);}
function agendaDayParticipants(date){return agendaNames([...agendaDayTeam(date),...state.events.filter(e=>e.date===date).flatMap(agendaEventTeam)]);}
function agendaTeamChecklist(id,selected=[]){
 const current=knownTeamMembers(),chosen=agendaNames(selected),names=agendaNames([...current,...chosen]),set=new Set(chosen.map(employeeKey)),active=new Set(current.map(employeeKey));
 return `<fieldset id="${id}" class="agenda-team-checklist"><legend>Geplande medewerkers</legend>${names.length?names.map(name=>`<label class="agenda-person"><input type="checkbox" value="${esc(name)}" ${set.has(employeeKey(name))?'checked':''}><span>${esc(name)}${active.has(employeeKey(name))?'':' <small class="muted">(niet meer in de lijst)</small>'}</span></label>`).join(''):'<p class="small muted">Nog geen medewerkers opgeslagen. Voeg namen toe bij Gepresteerde uren → Medewerkers.</p>'}</fieldset>`;
}
function agendaSelectedTeam(id){return agendaNames([...document.querySelectorAll('#'+id+' input[type="checkbox"]:checked')].map(el=>el.value));}
function agendaTeamLabel(names){return names.length?`<span class="agenda-team-label" title="${esc(names.join(', '))}">Team: ${esc(names.join(', '))}</span>`:'';}
function agendaDayButton(date){
 const people=agendaDayParticipants(date),label=people.length?people.join(', '):'+ Team';
 return `<button type="button" class="agenda-day-team ${people.length?'has-team':''}" data-action="agenda-day-team" data-date="${esc(date)}" title="${esc(people.length?'Gepland: '+people.join(', '):'Medewerkers plannen')}" aria-label="${esc('Team plannen op '+niceDate(date)+(people.length?': '+people.join(', '):''))}">${people.length?'<span class="agenda-team-count">'+people.length+'</span> ':''}<span>${esc(label)}</span></button>`;
}
function openAgendaDayTeam(date){
 if(!financeValidDate(date))return notice('Ongeldige datum.',true);
 const assigned=agendaNames(state.events.filter(e=>e.date===date).flatMap(agendaEventTeam));
 openModal('Medewerkers · '+niceDate(date),`<input type="hidden" id="agendaTeamDate" value="${esc(date)}"><p class="small muted">Duid aan wie deze dag meewerkt, ook zonder aparte afspraak. Je kunt daarnaast per afspraak medewerkers plannen.</p>${agendaTeamChecklist('agendaDayChecklist',agendaDayTeam(date))}${assigned.length?`<div class="notice"><strong>Ook ingepland bij afspraken:</strong> ${esc(assigned.join(', '))}. Pas die namen aan bij de afspraak zelf.</div>`:''}<p class="small muted">Dit is alleen de planning; er worden geen gewerkte uren of kosten geregistreerd.</p>${saveBtn('agenda-save-day-team')}`);
}
function itemEvents(date){return [...state.events.filter(e=>e.date===date).map(e=>({...e,kind:'event'})),...state.tasks.filter(t=>t.date===date&&!t.done).map(t=>({...t,kind:'deadline'}))].sort((a,b)=>(a.start||'99').localeCompare(b.start||'99'))}
function eventChip(e){let cl=e.kind==='deadline'?'deadline':e.jobId?'job':'';const job=e.jobId?state.jobs.find(j=>j.id===e.jobId):null,werf=prepTotals(job),checklist=e.packing||[],ready=checklist.filter(x=>x.done).length+werf.done,total=checklist.length+werf.total;return `<button type="button" class="event-chip ${cl}" ${e.kind==='deadline'?`data-action="open-task"`:`data-action="open-event"`} data-id="${esc(e.id)}" title="Open ${esc(e.title)}">${e.start?esc(e.start)+' · ':''}${esc(e.title)}${total?` <span class="packing-count">🎒 ${ready}/${total}</span>`:''}${e.kind!=='deadline'?agendaTeamLabel(agendaEventTeam(e)):''}</button>`}
function dashboard(){
 const active=state.tasks.filter(t=>!t.done).sort((a,b)=>a.date.localeCompare(b.date)||({dringend:0,hoog:1,normaal:2,laag:3}[a.priority||'normaal']-({dringend:0,hoog:1,normaal:2,laag:3}[b.priority||'normaal'])));
 const late=active.filter(t=>t.date<today()).length,dueToday=active.filter(t=>t.date===today()).length;
 const deadlines=active.slice(0,7).map(t=>{
  const progress=taskProgress(t),isLate=t.date<today(),isToday=t.date===today();
  const status=isLate?'Te laat':isToday?'Vandaag':niceDate(t.date);
  return `<button type="button" class="home-deadline ${isLate?'late':isToday?'today-due':''}" data-action="open-task" data-id="${esc(t.id)}">
    <span class="home-deadline-date ${isLate?'late':isToday?'today-due':''}">${esc(status)}</span>
    <span class="home-deadline-body"><strong>${esc(t.title)}</strong><small>${esc(t.jobId?jobName(t.jobId):t.clientId?clientName(t.clientId):'Eigen bedrijf')} · ${progress.done}/${progress.total} fases</small></span><span class="home-deadline-arrow" aria-hidden="true">›</span>
  </button>`;
 }).join('');
 const days=dateRows(today(),3);
 const schedule=days.map(d=>{
  const items=itemEvents(d);
  return `<div class="home-schedule-day"><div class="home-schedule-title"><div><strong>${d===today()?'Vandaag':d===nextDate(today(),1)?'Morgen':niceDate(d)}</strong>${agendaTeamLabel(agendaDayParticipants(d))}</div><button class="ghost tiny" data-action="quick" data-date="${esc(d)}">+ Afspraak</button></div>
  ${items.length?items.slice(0,5).map(e=>`<div class="home-schedule-line"><button type="button" class="home-schedule-event" data-action="${e.kind==='deadline'?'open-task':'open-event'}" data-id="${esc(e.id)}"><span>${esc(e.start||(e.kind==='deadline'?'!':'–'))}</span><strong>${esc(e.title)}${e.kind!=='deadline'?agendaTeamLabel(agendaEventTeam(e)):''}</strong></button>${e.kind!=='deadline'&&e.jobId&&state.jobs.some(j=>j.id===e.jobId)?`<button type="button" class="secondary tiny home-prepare-btn" data-action="job-prep" data-id="${esc(e.jobId)}" data-event="${esc(e.id)}">🎒 Meenemen</button>`:''}</div>`).join(''):'<p class="small muted home-no-events">Geen afspraken of deadlines</p>'}
  ${items.length>5?`<button class="secondary tiny" data-page="calendar">Nog ${items.length-5} bekijken</button>`:''}
  </div>`;
 }).join('');
 const hoursToday=state.entries.filter(e=>e.date===today()&&canonicalKind(e.kind)==='hours'&&e.worker).reduce((sum,e)=>sum+(Number(e.qty)||0),0);
 return `${mode==='demo'?`<section class="card demo-banner" style="border-left:4px solid #347956"><strong>Oefenomgeving</strong><span class="demo-description"> · Fictieve klanten, werven en werkbonnen. Gebruik Instellingen om oefengegevens te laden.</span><span class="demo-mobile-help">Alleen fictieve gegevens</span><button class="secondary tiny" data-action="load-examples">Laad voorbeelden</button></section>`:''}

 <div class="home-layout">
   <section class="card home-deadlines"><div class="section-head"><div><h2>Deadlines</h2><p class="small muted">${late?`${late} te laat · `:''}${dueToday?`${dueToday} vandaag · `:''}${active.length} open</p></div><button class="secondary tiny" data-page="tasks">Bekijk alles</button></div>
   ${active.length?`<div class="home-deadline-list">${deadlines}</div>`:'<div class="home-empty-success">✓ Geen open deadlines. Alles is bijgewerkt.</div>'}
   <div class="home-panel-foot"><button class="ghost tiny" data-action="task">+ Deadline toevoegen</button></div>
   </section>
   <div class="home-aside"><section class="card home-schedule"><div class="section-head"><h2>Planning</h2><button class="secondary tiny" data-page="calendar">Agenda</button></div>${schedule}</section>
   <section class="card home-hours"><div><h3>Vandaag geregistreerd</h3><div class="home-hours-total">${hoursToday.toLocaleString('nl-BE',{maximumFractionDigits:2})} <small>persoonsuren</small></div></div><button class="secondary" data-page="hours">Uren per medewerker</button></section>
   </div>
 </div>`;
}
function hoursMonthlyData(month){
 const peopleMap=new Map();
 for(const entry of state.entries||[]){
  if(canonicalKind(entry.kind)!=='hours'||typeof entry.date!=='string'||entry.date.slice(0,7)!==month)continue;
  const quantity=Number(entry.qty);
  if(!Number.isFinite(quantity)||quantity<=0)continue;
  const original=String(entry.worker||'').trim().replace(/\s+/g,' ')||'Niet toegewezen';
  const name=original.toLocaleLowerCase('nl-BE')==='ikzelf'?'Oude uren (nog toe te wijzen)':original;
  const key=name.toLocaleLowerCase('nl-BE');
  if(!peopleMap.has(key))peopleMap.set(key,{key,name,total:0,internalCostTotal:0,entries:[]});
  const person=peopleMap.get(key);
  person.total+=quantity;
  person.internalCostTotal+=quantity*(Number.isFinite(Number(entry.cost))&&Number(entry.cost)>=0?Number(entry.cost):0);
  person.entries.push(entry);
 }
 const people=[...peopleMap.values()].map(person=>{
  const jobs=new Map(),days=new Set();
  for(const entry of person.entries){
   days.add(entry.date);
   const job=state.jobs.find(j=>j.id===entry.jobId);
   const jobKey=job?.id|| (entry.jobId?'ontbreekt:'+entry.jobId:'niet-gekoppeld');
   if(!jobs.has(jobKey))jobs.set(jobKey,{
    id:job?.id||'',title:job?.title|| (entry.jobId?'Werf niet meer gevonden':'Niet gekoppeld aan een werf'),
    address:job?.address||'',total:0,internalCostTotal:0,entries:[]
   });
   const group=jobs.get(jobKey);
   group.total+=Number(entry.qty);
   group.internalCostTotal+=Number(entry.qty)*(Number.isFinite(Number(entry.cost))&&Number(entry.cost)>=0?Number(entry.cost):0);
   group.entries.push(entry);
  }
  return {...person,days:days.size,jobs:[...jobs.values()].map(job=>({
   ...job,entries:job.entries.sort((a,b)=>b.date.localeCompare(a.date)||String(a.id).localeCompare(String(b.id)))
  })).sort((a,b)=>b.total-a.total||a.title.localeCompare(b.title,'nl'))};
 }).sort((a,b)=>b.total-a.total||a.name.localeCompare(b.name,'nl'));
 return {people,total:people.reduce((sum,p)=>sum+p.total,0),registrations:people.reduce((sum,p)=>sum+p.entries.length,0)};
}

function hoursMonthShift(month,step){
 const date=new Date(month+'-01T12:00:00');
 if(!Number.isFinite(date.getTime())||!Number.isInteger(step))return today().slice(0,7);
 date.setMonth(date.getMonth()+step);
 return dateString(date).slice(0,7);
}

function hours(){
 const data=hoursMonthlyData(hoursMonth);
 const hoursFmt=n=>Number(n).toLocaleString('nl-BE',{minimumFractionDigits:0,maximumFractionDigits:2});
 const monthLabel=new Date(hoursMonth+'-01T12:00:00').toLocaleDateString('nl-BE',{month:'long',year:'numeric'});
 return `<div class="section-head hours-heading"><div><h2>Gepresteerde uren</h2><p class="small muted">Maandtotaal per medewerker. Tik op iemand om de werven en werkdagen te zien.</p></div><div class="toolbar hours-heading-actions"><button class="secondary" data-action="team-manage">Medewerkers beheren</button><button class="primary" data-action="day-close">+ Dag afsluiten</button></div></div>
 <div class="hours-month-toolbar">
  <div class="hours-month-navigation">
   <button type="button" class="secondary" data-action="hours-month-nav" data-shift="-1" aria-label="Vorige maand">‹</button>
   <strong>${esc(monthLabel)}</strong>
   <button type="button" class="secondary" data-action="hours-month-nav" data-shift="1" aria-label="Volgende maand">›</button>
  </div>
  <button type="button" class="ghost tiny" data-action="hours-current-month">Deze maand</button>
 </div>
 <section class="card hours-month-card">
  <div class="hours-month-summary">
   <div><span class="small muted">Totaal ${esc(monthLabel)}</span><strong>${hoursFmt(data.total)} <small>persoonsuren</small></strong></div>
   <div><span class="small muted">Medewerkers</span><strong>${data.people.filter(person=>person.key!=='niet toegewezen').length}</strong></div>
   <div><span class="small muted">Registraties</span><strong>${data.registrations}</strong></div>
  </div>
  <div class="hours-month-persons">
   ${data.people.length?data.people.map(person=>{
    const expanded=person.key===hoursWorkerKey;
    return `<section class="hours-worker-item ${expanded?'is-open':''}">
     <button type="button" class="hours-worker-toggle" data-action="hours-worker" data-worker="${esc(person.key)}" aria-expanded="${expanded}">
      <span class="hours-worker-identity"><strong>${esc(person.name)}</strong><small>${person.days} ${person.days===1?'werkdag':'werkdagen'} · ${person.jobs.length} ${person.jobs.length===1?'werf':'werven'}</small></span>
      <span class="hours-worker-number"><b>${hoursFmt(person.total)} <small>uur</small></b><span aria-hidden="true">${expanded?'⌃':'⌄'}</span></span>
     </button>
     ${expanded?`<div class="hours-worker-details">
      <div class="hours-worker-details-title">Gewerkt in ${esc(monthLabel)} · Interne arbeidskost: ${fmt(person.internalCostTotal)} (geregistreerde tarieven)</div>
      ${person.jobs.map(job=>`<div class="hours-worker-job">
       <div class="hours-worker-job-head"><div class="hours-worker-job-name"><strong>${esc(job.title)}</strong>${job.address?`<small>${esc(job.address)}</small>`:''}</div>
        <div class="hours-worker-job-actions"><b>${hoursFmt(job.total)} u</b><small class="hours-worker-job-cost">${fmt(job.internalCostTotal)} intern</small>${job.id?`<button class="ghost tiny" data-action="hours-open-job" data-id="${esc(job.id)}">Open werf</button>`:''}</div>
       </div>
       <div class="hours-worker-dates">${job.entries.map(entry=>`<div class="hours-worker-date">
         <div><span>${niceDate(entry.date)}</span>${entry.note?`<small>${esc(entry.note)}</small>`:''}</div>
         <div class="hours-worker-date-actions"><b>${hoursFmt(entry.qty)} u</b>${entry.id?`<button class="ghost tiny" data-action="edit-entry" data-id="${esc(entry.id)}">Wijzig</button>`:''}</div>
        </div>`).join('')}</div>
      </div>`).join('')}
     </div>`:''}
    </section>`;
   }).join(''):'<div class="hours-month-empty"><strong>Nog geen gepresteerde uren</strong><p class="small muted">Voor deze maand zijn er nog geen uren geregistreerd. Kies een andere maand of gebruik Dag afsluiten.</p></div>'}
  </div>
  <p class="small muted hours-month-foot">De vermelde interne arbeidskosten gebruiken de kostprijs die bij elke urenregel is opgeslagen. Tariefwijzigingen gelden niet met terugwerkende kracht. Uren uit Dag afsluiten komen niet automatisch op een factuur.</p>
 </section>`;
}

function monday(date){const d=new Date(date+'T12:00:00');d.setDate(d.getDate()-(d.getDay()+6)%7);return dateString(d)}
function calendar(){const start=monday(cursor);const days=dateRows(start,7);const controls=`<div class="calendar-controls"><div class="toolbar"><button class="secondary tiny" data-action="cal-prev">←</button><button class="ghost tiny" data-action="cal-today">Vandaag</button><button class="secondary tiny" data-action="cal-next">→</button><strong>${view==='week'?niceDate(start)+' – '+niceDate(days[6]):new Date(cursor+'T12:00:00').toLocaleDateString('nl-BE',{month:'long',year:'numeric'})}</strong></div><div class="toolbar"><button class="${view==='week'?'primary':'secondary'} tiny" data-action="cal-week">Week</button><button class="${view==='month'?'primary':'secondary'} tiny" data-action="cal-month">Maand</button><button class="primary tiny" data-action="quick">+ Afspraak</button></div></div>`;
let body='';if(view==='week'){body=`<div class="calendar"><div class="cal-head">Uur</div>${days.map(d=>`<div class="cal-head">${weekdays[new Date(d+'T12:00:00').getDay()]}<br>${niceDate(d)}${agendaDayButton(d)}</div>`).join('')}${Array.from({length:15},(_,h)=>{const hour=h+6;return `<div class="cal-time">${String(hour).padStart(2,'0')}:00</div>${days.map(d=>`<div class="cal-cell ${d===today()?'today':''}" data-action="calendar-cell" data-date="${d}" data-time="${String(hour).padStart(2,'0')}:00">${itemEvents(d).filter(e=>e.kind==='deadline'?(hour===6):(Number((e.start||'06').slice(0,2))===hour)).map(eventChip).join('')}</div>`).join('')}`}).join('')}</div>`}else{const first=new Date(cursor+'T12:00:00');first.setDate(1);const gridStart=monday(dateString(first));body=`<div class="month-grid">${['ma','di','wo','do','vr','za','zo'].map(d=>`<div class="cal-head">${d}</div>`).join('')}${Array.from({length:42},(_,i)=>{const d=nextDate(gridStart,i);return `<div class="day-cell ${d.slice(0,7)===cursor.slice(0,7)?'':'outside'} ${d===today()?'today':''}" data-action="calendar-cell" data-date="${d}"><div class="day-number">${Number(d.slice(8))}</div>${agendaDayButton(d)}${itemEvents(d).map(eventChip).join('')}</div>`}).join('')}</div>`}return card(`${controls}${body}<p class="small muted">Klik op een leeg tijdvak of dag voor een afspraak. Tik op + Team (of de namen in de dagkop) om medewerkers te plannen. Taken met deadlines verschijnen in oranje. Weekweergave toont 06:00–21:00.</p>`)}
const taskProgress=t=>{const stages=t.stages||[];return {total:stages.length,done:stages.filter(x=>x.done).length,pct:stages.length?Math.round(stages.filter(x=>x.done).length/stages.length*100):(t.done?100:0)}};
const taskStatus=t=>t.done?'Afgewerkt':t.date<today()?'Achterstallig':t.date===today()?'Vandaag':t.date<=nextDate(today(),3)?'Binnenkort':'Gepland';
const taskPriority=t=>({dringend:'Dringend',hoog:'Hoog',normaal:'Normaal',laag:'Laag'})[t.priority]||'Normaal';
const taskStatusClass=t=>t.done?'':t.date<=today()?'red':t.priority==='dringend'?'red':'amber';
function taskCard(t){const p=taskProgress(t);return `<article class="deadline-card"><div class="section-head"><div><button class="task-title" data-action="open-task" data-id="${esc(t.id)}"><strong class="${t.done?'strike':''}">${esc(t.title)}</strong><span class="small muted">${esc(t.clientId?clientName(t.clientId):'Eigen bedrijf')}${t.jobId?' · '+esc(jobName(t.jobId)):''}</span></button></div><div class="toolbar"><span class="pill ${taskStatusClass(t)}">${taskStatus(t)}</span><span class="pill ${t.priority==='dringend'?'red':t.priority==='hoog'?'amber':''}">${taskPriority(t)}</span></div></div><div class="task-details"><span>📅 ${niceDate(t.date)}</span><span>👤 ${esc(t.owner||'Niet toegewezen')}</span><span>☑ ${p.done}/${p.total} fases</span></div><div class="progress"><span style="width:${p.pct}%"></span></div><div class="toolbar" style="margin-top:11px;justify-content:space-between"><span class="small muted">${p.pct}% voortgang${t.done?' · Afgesloten':''}</span><div class="toolbar"><button class="secondary tiny" data-action="open-task" data-id="${esc(t.id)}">Bekijk fases →</button><button class="ghost tiny" data-action="edit-task" data-id="${esc(t.id)}">Bewerk</button></div></div></article>`}
function openTaskDetail(id){const t=state.tasks.find(x=>x.id===id);if(!t)return notice('Deadline niet gevonden.',true);const p=taskProgress(t);const stages=t.stages||[];openModal('Deadline · '+t.title,`<div class="task-detail"><div class="detail-meta"><strong>📅 Uiterlijk ${niceDate(t.date)}</strong><span>👤 ${esc(t.owner||'Niet toegewezen')} · ${taskPriority(t)} prioriteit</span><span>🏷 ${esc(t.clientId?clientName(t.clientId):'Eigen bedrijf')}${t.jobId?' · '+esc(jobName(t.jobId)):''}</span><span>Status: ${taskStatus(t)}</span></div><div class="toolbar" style="margin-top:12px"><button class="secondary tiny" data-action="edit-task" data-id="${esc(id)}">Gegevens wijzigen</button><button class="${t.done?'secondary':'primary'} tiny" data-action="complete-task" data-id="${esc(id)}">${t.done?'Opnieuw openen':'Deadline afsluiten'}</button><button class="danger tiny" data-action="delete-task" data-id="${esc(id)}">Verwijderen</button></div><div class="detail-block"><div class="section-head"><h3>Fases en mijlpalen</h3><span class="pill">${p.done}/${p.total} afgewerkt</span></div><div class="progress"><span style="width:${p.pct}%"></span></div><p class="small muted">Vink elke fase af zodra ze klaar is. Je kunt bij een fase een afzonderlijke streefdatum en notitie bewaren.</p><div class="stage-list">${stages.length?stages.map((st,i)=>`<div class="stage-row"><label class="stage-main"><input type="checkbox" data-action="toggle-stage" data-id="${esc(id)}" data-item="${esc(st.id)}" ${st.done?'checked':''}><span><strong class="${st.done?'strike':''}">${i+1}. ${esc(st.title)}</strong><span class="small muted">${st.date?'Streefdatum: '+niceDate(st.date):'Geen tussendatum'}${st.doneAt?' · Afgevinkt: '+esc(st.doneAt.slice(0,10)):''}</span>${st.note?`<span class="small muted">${esc(st.note)}</span>`:''}</span></label><div class="toolbar"><button class="ghost tiny" data-action="edit-stage" data-id="${esc(id)}" data-item="${esc(st.id)}">Wijzig</button><button class="danger tiny" data-action="delete-stage" data-id="${esc(id)}" data-item="${esc(st.id)}">×</button></div></div>`).join(''):'<p class="muted small">Nog geen fases. Begin met een eerste stap, zoals opmeten of materiaal bestellen.</p>'}</div><div class="stage-add"><input id="stageNew" placeholder="Nieuwe fase (bijv. offerte goedkeuren)"><button class="primary" data-action="add-stage" data-id="${esc(id)}">+ Fase</button></div><div class="toolbar" style="margin-top:9px"><button class="secondary tiny" data-action="stage-template" data-id="${esc(id)}" data-template="werf">+ Stappenplan tuinaanleg</button><button class="secondary tiny" data-action="stage-template" data-id="${esc(id)}" data-template="offerte">+ Stappenplan offerte</button><button class="secondary tiny" data-action="stage-template" data-id="${esc(id)}" data-template="inkoop">+ Stappenplan bestelling</button></div></div><div class="detail-block"><h3>Notities en afspraken</h3><textarea id="taskNotes" placeholder="Wat moet nog gebeuren, welke voorwaarden heeft de klant, welke opvolging is nodig?">${esc(t.note||'')}</textarea><div class="toolbar" style="margin-top:9px"><button class="secondary tiny" data-action="save-task-notes" data-id="${esc(id)}">Notities opslaan</button></div></div><div class="notice">Een deadline sluit niet automatisch zodra alle fases zijn afgevinkt. Bevestig zelf wanneer de volledige opdracht afgewerkt is.</div></div>`)}
function openStageEditor(id,item){const t=state.tasks.find(x=>x.id===id),st=(t?.stages||[]).find(x=>x.id===item);if(!st)return notice('Fase niet gevonden.',true);openModal('Fase aanpassen',`<input type="hidden" id="stageTaskId" value="${esc(id)}"><input type="hidden" id="stageId" value="${esc(item)}"><div class="form-grid">${field('Omschrijving *','fStageTitle','text',st.title)}${field('Streefdatum','fStageDate','date',st.date||'')}<label class="full">Notitie<textarea id="fStageNote">${esc(st.note||'')}</textarea></label></div>${saveBtn('save-stage')}`)}
function tasks(){const all=state.tasks,open=all.filter(t=>!t.done),late=open.filter(t=>t.date<today()),soon=open.filter(t=>t.date>=today()&&t.date<=nextDate(today(),7)),finished=all.filter(t=>t.done);const filter=taskFilter,shown=all.filter(t=>filter==='alles'||filter==='open'&&!t.done||filter==='laat'&&!t.done&&t.date<today()||filter==='week'&&!t.done&&t.date>=today()&&t.date<=nextDate(today(),7)||filter==='klaar'&&t.done).sort((a,b)=>Number(a.done)-Number(b.done)||a.date.localeCompare(b.date)||({dringend:0,hoog:1,normaal:2,laag:3}[a.priority||'normaal']-({dringend:0,hoog:1,normaal:2,laag:3}[b.priority||'normaal'])));return `<div class="section-head"><div><h2>Deadlines en projecten opvolgen</h2><p class="small muted">Van eerste klantcontact tot uitvoering en oplevering. Open een deadline om fases af te vinken.</p></div><button class="primary" data-action="task">+ Nieuwe deadline</button></div><div class="grid four">${[['Open',open.length],['Achterstallig',late.length],['Komende 7 dagen',soon.length],['Afgewerkt',finished.length]].map(([label,n])=>card(`<div class="metric"><span class="small">${label}</span><b>${n}</b></div>`)).join('')}</div><div style="height:18px"></div><div class="toolbar" style="margin-bottom:14px">${[['open','Open'],['laat','Te laat'],['week','Deze week'],['klaar','Afgewerkt'],['alles','Alles']].map(([key,title])=>`<button class="${filter===key?'primary':'secondary'} tiny" data-action="task-filter" data-filter="${key}">${title}</button>`).join('')}</div>${shown.length?`<div class="grid two">${shown.map(taskCard).join('')}</div>`:card('<div class="empty">Geen deadlines in deze weergave. Maak een deadline met één of meerdere fases.</div>')}`}


let selectedClientId=null,clientTab='details',clientSearch='',clientTypeFilter='all';
function clientRegion(c){return [c.postalCode,c.city].filter(Boolean).join(' ')||''}
function clientCategory(c){return c.type==='company'?'Zakelijk':'Particulier'}
function customerAddress(c){return [c.street&&[c.street,c.houseNumber,c.boxNumber?('bus '+c.boxNumber):''].filter(Boolean).join(' '),clientRegion(c),c.country].filter(Boolean).join(', ')||c.address||'—'}
function clientWidget(title,contents){return `<section class="client-info-box"><small>${title}</small><div>${contents||'—'}</div></section>`}
function clients(){const sorted=[...state.clients].sort((a,b)=>a.name.localeCompare(b.name,'nl'));const current=state.clients.find(c=>c.id===selectedClientId);const filtered=sorted.filter(c=>(clientTypeFilter==='all'||(clientTypeFilter==='company'?(c.type==='company'||(!c.type&&!!c.vat)):(c.type==='private'||(!c.type&&!c.vat))))&&[c.name,c.email,c.phone,c.vat,c.city,c.address].join(' ').toLowerCase().includes(clientSearch.toLowerCase()));return `<div class="client-layout"><section class="card client-side"><div class="client-side-head"><div class="section-head"><h2>Klanten <span class="small muted">(${state.clients.length})</span></h2><button class="primary tiny" data-action="client">+ Nieuw</button></div><input id="clientSearch" class="client-search" placeholder="Zoek op naam, btw of e-mail…" value="${esc(clientSearch)}" autocomplete="off"><div class="toolbar" style="margin-top:9px"><button class="secondary tiny" data-action="client-filter" data-filter="all">Alle klanten</button><button class="secondary tiny" data-action="client-filter" data-filter="company">Zakelijk</button><button class="secondary tiny" data-action="client-filter" data-filter="private">Particulier</button></div></div><div class="client-list">${filtered.map(c=>`<button class="client-item ${c.id===selectedClientId?'selected':''}" data-action="open-client" data-id="${esc(c.id)}"><span class="client-avatar">${esc(c.name.trim().slice(0,1).toUpperCase())}</span><span style="min-width:0"><strong>${esc(c.name)}</strong><small>${esc(clientCategory(c))} · ${esc(c.city||c.email||'Geen plaats')}</small></span></button>`).join('')||'<div class="client-empty">Geen klanten gevonden.</div>'}</div></section><section class="card client-main">${current?clientDetail(current):`<div class="client-empty"><h2>Kies een klant</h2><p>Selecteer links een klant om de gegevens, werven, afspraken en facturen te bekijken.</p><button class="primary" data-action="client">+ Eerste klant toevoegen</button></div>`}</section></div>`}
function clientDetail(c){let jobs=state.jobs.filter(x=>x.clientId===c.id),events=state.events.filter(x=>x.clientId===c.id),quotes=state.quotes.filter(x=>x.clientId===c.id),invoices=state.invoices.filter(x=>x.clientId===c.id);return `<div class="client-top"><div><div class="eyebrow">KLANTFICHE · ${esc(clientCategory(c))}</div><h2 style="font-size:25px;margin:6px 0">${esc(c.name)}</h2><div class="small muted">${esc(c.contactPerson||c.email||customerAddress(c))}</div></div><div class="client-actions"><button class="primary tiny" data-action="edit-client" data-id="${esc(c.id)}">Bewerken</button><button class="secondary tiny" data-action="client-to-job" data-id="${esc(c.id)}">+ Werf</button></div></div><div class="client-tabs">${[['details','Gegevens'],['jobs','Werven ('+jobs.length+')'],['agenda','Agenda ('+events.length+')'],['finance','Offertes & facturen'],['notes','Notities']].map(([key,l])=>`<button class="secondary tiny ${clientTab===key?'current':''}" data-action="client-tab" data-tab="${key}">${l}</button>`).join('')}</div>${clientTab==='details'?`<div class="client-contact-grid">${clientWidget('E-mail',c.email?`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`:'—')}${clientWidget('Telefoon',c.phone?`<a href="tel:${esc(c.phone.replace(/[^+0-9]/g,''))}">${esc(c.phone)}</a>`:'—')}${clientWidget('Factuuradres',esc(customerAddress(c)))}${clientWidget('Btw-nummer',esc(c.vat||'Niet van toepassing'))}${clientWidget('Contactpersoon',esc(c.contactPerson||'—'))}${clientWidget('Betalingstermijn',esc(c.paymentDays!==undefined&&c.paymentDays!==''?c.paymentDays+' dagen':'Niet ingesteld'))}${clientWidget('Facturatie-e-mail',esc(c.invoiceEmail||c.email||'—'))}${clientWidget('Ondernemingsvorm',esc(clientCategory(c)))}</div><h3 class="client-section-title">Overzicht</h3><div class="grid three">${card(`<div class="metric"><span class="small">Werven</span><b>${jobs.length}</b></div>`)}${card(`<div class="metric"><span class="small">Afspraken</span><b>${events.length}</b></div>`)}${card(`<div class="metric"><span class="small">Factuurconcepten</span><b>${invoices.length}</b></div>`)}</div>`:clientTab==='jobs'?`<div class="section-head"><h3>Werven van deze klant</h3><button class="primary tiny" data-action="client-to-job" data-id="${esc(c.id)}">+ Nieuwe werf</button></div>${jobs.length?jobs.map(j=>`<div class="list-row"><div><strong>${esc(j.title)}</strong><div class="small muted">${esc(j.status||'Gepland')} · ${esc(j.address||'Geen werfadres')}</div></div><button class="secondary tiny" data-action="client-open-job" data-id="${esc(j.id)}">Open →</button></div>`).join(''):'<p class="muted">Er zijn nog geen werven gekoppeld.</p>'}`:clientTab==='agenda'?`<div class="section-head"><h3>Afspraken</h3><button class="primary tiny" data-action="client-to-event" data-id="${esc(c.id)}">+ Afspraak</button></div>${events.length?events.sort((a,b)=>b.date.localeCompare(a.date)).map(e=>`<div class="list-row"><div><strong>${esc(e.title)}</strong><div class="small muted">${niceDate(e.date)} · ${esc(e.start||'')}</div></div><button class="secondary tiny" data-action="open-event" data-id="${esc(e.id)}">Open →</button></div>`).join(''):'<p class="muted">Geen afspraken gekoppeld.</p>'}`:clientTab==='finance'?`<h3>Offertes</h3>${quotes.length?quotes.map(q=>`<div class="list-row quote-client-row"><span>${esc(q.number)} · ${esc(q.title)}</span><div class="toolbar"><strong>${fmt(quoteTotal(q))}</strong>${quoteEditButton(q)}</div></div>`).join(''):'<p class="muted">Geen offertes.</p>'}<h3 style="margin-top:22px">Factuurconcepten</h3>${invoices.length?invoices.map(i=>`<div class="list-row"><span>${esc(i.number)} · ${esc(i.status)}</span><strong>${fmt(i.total)}</strong></div>`).join(''):'<p class="muted">Geen factuurconcepten.</p>'}<p class="small muted">Definitieve verkoopfacturen en Peppol worden in Dexxter beheerd; geen automatische synchronisatie.</p>`:`<h3>Interne klantnotities</h3><p class="small muted">Deze notities zijn alleen voor intern gebruik.</p><textarea id="clientNotes" rows="8" placeholder="Toegang via poort, voorkeuren, afspraken…">${esc(c.notes||'')}</textarea><button class="primary" style="margin-top:12px" data-action="save-client-notes" data-id="${esc(c.id)}">Notities opslaan</button>`}<div class="toolbar" style="margin-top:24px;padding-top:14px;border-top:1px solid var(--border)"><button class="secondary tiny" data-action="portal-link" data-id="${esc(c.id)}">Klantenportaal</button><button class="danger tiny" data-action="delete" data-type="clients" data-id="${esc(c.id)}">Klant verwijderen</button></div>`}

let selectedJobId=null,jobTab='overview',jobSearch='',jobFilter='all';
let selectedSectionId=null;
const baseMaterialPacks=[
 {id:'basis',name:'Basis & veiligheid',items:['EHBO-koffer','Werkhandschoenen','Veiligheidsbril','Gehoorbescherming','Meetlint','Afvalzakken']},
 {id:'bestrating',name:'Bestrating',items:['Trilplaat','Rubberen hamer','Waterpas of laser','Koord en piketten','Straatmakershamer','Haakse slijper + diamantschijf','Kruiwagen','Schop en spade','Rijlat','Kniebescherming']},
 {id:'aanplant',name:'Aanplant',items:['Spade en plantschop','Kruiwagen','Meetlint en plantplan','Snoeischaar','Gieter / waterslang','Potgrond / bodemverbeteraar','Plantsteunen en boombanden','Mulch / schors','Planten volgens bestellijst']},
 {id:'gazon',name:'Gazonaanleg & renovatie',items:['Verticuteermachine','Doorzaaimachine / zaaier','Hark en schop','Gazonzaad','Meststof volgens plan','Wals','Meetlint','Sproeimateriaal']},
 {id:'snoei',name:'Snoei & onderhoud',items:['Haagschaar','Snoeischaar','Takkenschaar','Bladblazer','Hark','Ladder','Groenafvalzakken','Beschermingsmiddelen']},
 {id:'beregening',name:'Beregening',items:['Tyleenslang en koppelingen','Buis- en kniptang','Schep / sleuvenmaker','Magneetkleppen','Sproeiers / druppelslang','PTFE-tape','Drukmeter','Kabel en connectoren','Kabeltester']}
];
function materialPacks(){return [...baseMaterialPacks,...(state.settings?.materialPacks||[])]}
function jobParts(j){return Array.isArray(j.parts)?j.parts:[]}
function prepTotals(job){
 const lists=[...(job?[job.packing||[]]:[]),...(job?.parts||[]).map(part=>part.packing||[])];
 const rows=lists.flat();return {total:rows.length,done:rows.filter(x=>x.done).length};
}

function prepRows(items, jobId, source, partId='', eventId='', place='prep'){
 return items.map(item=>`<div class="packing-row prep-item-row"><label class="packing-check"><input type="checkbox" data-action="prep-toggle" data-id="${esc(jobId)}" data-source="${esc(source)}" data-part="${esc(partId)}" data-item="${esc(item.id)}" data-event="${esc(eventId)}" data-place="${esc(place)}" ${item.done?'checked':''}><span class="${item.done?'strike':''}">${esc(item.title)}</span></label></div>`).join('');
}

function jobPackingUi(job,eventId='',place='prep'){
 if(!job)return '';
 const counts=prepTotals(job);
 const parts=(job.parts||[]).filter(p=>(p.packing||[]).length);
 const data=`data-id="${esc(job.id)}" data-event="${esc(eventId)}" data-place="${esc(place)}"`;
 const general=(job.packing||[]).length?`<div class="prep-group"><h4>Algemeen voor deze werf</h4>${prepRows(job.packing,job.id,'job','',eventId,place)}</div>`:'';
 const partGroups=parts.map(part=>`<div class="prep-group"><h4>${esc(part.name)} <small>(${(part.packing||[]).filter(x=>x.done).length}/${(part.packing||[]).length})</small></h4>${prepRows(part.packing,job.id,'part',part.id,eventId,place)}</div>`).join('');
 const packOptions=materialPacks().map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');
 return `<section class="prep-panel"><div class="section-head"><div><h3>🎒 Meenemen naar de werf</h3><p class="small muted">Vaste uitrusting en materialen per werfdeel</p></div><span class="pill ${counts.total&&counts.done===counts.total?'':'amber'}">${counts.done}/${counts.total} klaar</span></div>
  ${counts.total?`<div class="progress" aria-label="Klaar om te vertrekken"><span style="width:${Math.round(100*counts.done/counts.total)}%"></span></div>${counts.done===counts.total?'<p class="prep-ready">✓ Alles afgevinkt voor vertrek</p>':''}`:'<p class="small muted">Er staat nog niets op de werflijst. Voeg hieronder een standaardpakket of materiaal toe.</p>'}
  <div class="prep-groups">${general}${partGroups}</div>
  <div class="prep-editor"><label>Extra materiaal voor deze werf<input id="prepNewItem" maxlength="120" placeholder="Bijv. 2 kruiwagens of 12 zakken potgrond"></label><button class="secondary" data-action="prep-add" ${data}>+ Toevoegen</button></div>
  <div class="prep-editor"><label>Standaard materiaalpakket<select id="prepPackSelect"><option value="">Kies een pakket…</option>${packOptions}</select></label><button class="secondary" data-action="prep-add-pack" ${data}>+ Pakket</button></div>
  <div class="toolbar prep-bottom-actions"><button class="ghost tiny" data-action="prep-copy" ${data}>Lijst kopiëren</button>${counts.total?`<button class="ghost tiny" data-action="prep-reset" ${data}>Nieuwe laadronde</button>`:''}</div>
  <p class="small muted">De werflijst blijft bewaard voor volgende afspraken. Kies ‘Nieuwe laadronde’ om alles opnieuw uit te vinken. Afvinken registreert geen materiaalverbruik of factuurkosten.</p></section>`;
}

function openJobPrep(jobId,eventId=''){
 const job=state.jobs.find(j=>j.id===jobId);
 if(!job)return notice('Werf niet gevonden.',true);
 const event=eventId?state.events.find(e=>e.id===eventId&&e.jobId===jobId):null;
 const date=event?.date||today();
 const eventPacking=(event?.packing||[]),ready=eventPacking.filter(x=>x.done).length;
 openModal('Vertrek naar de werf',`<div class="prep-workflow">
  <div class="detail-meta"><strong>${esc(job.title)}</strong><span>${esc(clientName(job.clientId))}</span><span>${esc(job.address||event?.location||'Adres niet ingevuld')}</span>${event?`<span>📅 ${niceDate(event.date)}${event.start?' · '+esc(event.start):''} — ${esc(event.title)}</span>`:''}${event&&agendaEventTeam(event).length?`<span>Team: ${esc(agendaEventTeam(event).join(', '))}</span>`:''}</div>
  <div class="prep-shortcuts"><button class="primary" data-action="prep-open-job" data-id="${esc(job.id)}">Open werf</button><button class="secondary" data-action="prep-work-entry" data-id="${esc(job.id)}">+ Werkbon</button><button class="secondary" data-action="prep-day-close" data-id="${esc(job.id)}" data-date="${esc(date)}">Dag afsluiten</button></div>
  ${jobPackingUi(job,event?.id||'','prep')}
  ${event&&eventPacking.length?`<section class="prep-panel"><div class="section-head"><h3>Extra voor deze afspraak</h3><span class="pill">${ready}/${eventPacking.length} klaar</span></div>${eventPacking.map(x=>`<div class="packing-row"><label class="packing-check"><input type="checkbox" data-action="toggle-packing" data-id="${esc(event.id)}" data-item="${esc(x.id)}" data-return="prep" ${x.done?'checked':''}><span class="${x.done?'strike':''}">${esc(x.title)}</span></label></div>`).join('')}</section>`:''}
  ${event?`<button class="secondary wide" data-action="open-event" data-id="${esc(event.id)}">Bekijk afspraak en extra materialen</button>`:''}
  </div>`);
}
function refreshPrepView(btn){
 const jobId=btn.dataset.id,eventId=btn.dataset.event||'',place=btn.dataset.place||'prep';
 if(place==='event'&&eventId)openEventDetail(eventId);else openJobPrep(jobId,eventId);
}
function partProgress(part){const list=part.packing||[];const done=list.filter(x=>x.done).length;return {total:list.length,done,pct:list.length?Math.round(done/list.length*100):0}}
function partUi(j){const parts=jobParts(j), selected=parts.find(p=>p.id===selectedSectionId);
 const summary=prepTotals(j);
 return `<div class="section-head"><div><h3>Werfdelen & meeneemlijsten</h3><p class="small muted">Maak aparte onderdelen voor bestrating, aanplant, beregening … en vink materiaal af wanneer het is ingeladen.</p></div><div class="toolbar"><button class="secondary tiny" data-action="manage-packs">Pakketten beheren</button><button class="secondary tiny" data-action="job-prep" data-id="${esc(j.id)}">🎒 Volledige laadlijst</button><button class="primary tiny" data-action="add-part" data-id="${esc(j.id)}">+ Werfdeel</button></div></div>
 <div class="prep-overview"><strong>${parts.length} werfdelen</strong><span>${summary.done}/${summary.total} materialen meegenomen</span><div class="progress"><span style="width:${summary.total?100*summary.done/summary.total:0}%"></span></div></div>
 ${parts.length?parts.map(p=>{const c=partProgress(p);return `<div class="part-card"><button class="part-heading" data-action="open-part" data-id="${esc(j.id)}" data-item="${esc(p.id)}" aria-expanded="${selected?.id===p.id}"><span><strong>${esc(p.name)}</strong><small>${esc(p.status||'Nog te starten')} · ${c.done}/${c.total} meegenomen</small></span><span>${selected?.id===p.id?'▾':'▸'}</span></button><div class="progress"><span style="width:${c.pct}%"></span></div>${selected?.id===p.id?partDetail(j,p):''}</div>`}).join(''):'<div class="empty">Nog geen werfdelen. Voeg bijvoorbeeld ‘Bestrating’ of ‘Aanplant’ toe.</div>'}`;
}
function partDetail(j,p){
 const progress=partProgress(p),rows=state.entries.filter(e=>e.jobId===j.id&&e.partId===p.id);
 const revenue=rows.reduce((n,e)=>n+entryTotal(e),0),costs=rows.reduce((n,e)=>n+entryCost(e),0);
 return `<div class="part-detail"><div class="form-grid"><label>Naam werfdeel<input id="partName" value="${esc(p.name)}"></label><label>Status<select id="partStatus">${['Nog te starten','Voorbereiden','In uitvoering','Afgewerkt'].map(x=>`<option ${x===(p.status||'Nog te starten')?'selected':''}>${x}</option>`).join('')}</select></label><div class="full"><label>Instructies / afmetingen / bijzonderheden<textarea id="partNotes" rows="3" placeholder="Bijvoorbeeld: 35 m² klinkers en 15 cm stabilisé…">${esc(p.notes||'')}</textarea></label></div></div>
 <div class="toolbar" style="margin:12px 0"><button class="secondary tiny" data-action="save-part" data-id="${esc(j.id)}" data-item="${esc(p.id)}">Wijzigingen opslaan</button><button class="danger tiny" data-action="delete-part" data-id="${esc(j.id)}" data-item="${esc(p.id)}">Werfdeel verwijderen</button></div>
 <div class="section-head"><h3>Materiaal meenemen</h3><span class="pill ${progress.done===progress.total&&progress.total?'':'amber'}">${progress.done}/${progress.total} meegenomen</span></div>
 <p class="small muted">Dit is je laadlijst, geen facturatie. Alleen daadwerkelijk gebruikte materialen komen op de werkbon.</p>
 <div class="part-add-pack"><label>Standaard materiaalpakket<select id="partPackSelect">${materialPacks().map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('')}</select></label><button class="primary" data-action="apply-pack" data-id="${esc(j.id)}" data-item="${esc(p.id)}">+ Pakket</button></div>
 <div class="part-packing">${(p.packing||[]).length?(p.packing||[]).map(x=>`<div class="packing-row"><label class="packing-check"><input type="checkbox" data-action="toggle-part-item" data-id="${esc(j.id)}" data-item="${esc(p.id)}" data-packitem="${esc(x.id)}" ${x.done?'checked':''}><span class="${x.done?'strike':''}">${esc(x.title)}</span></label><button class="ghost tiny" data-action="remove-part-item" data-id="${esc(j.id)}" data-item="${esc(p.id)}" data-packitem="${esc(x.id)}" aria-label="Verwijder ${esc(x.title)}">×</button></div>`).join(''):'<p class="small muted">Nog geen materiaal. Voeg een standaardpakket of losse artikelen toe.</p>'}</div>
 <div class="packing-add"><input id="partNewItem" placeholder="Bijv. 2 kruiwagens of 12 zakken cement"><button class="secondary" data-action="add-part-item" data-id="${esc(j.id)}" data-item="${esc(p.id)}">+ Los materiaal</button></div><div class="toolbar" style="margin-top:12px"><button class="ghost tiny" data-action="reset-part-items" data-id="${esc(j.id)}" data-item="${esc(p.id)}">Alles uitvinken</button><button class="ghost tiny" data-action="copy-part-list" data-id="${esc(j.id)}" data-item="${esc(p.id)}">Meeneemlijst kopiëren</button></div>
 <div class="part-work-entries"><div class="section-head"><div><h3>Werkbonnen · ${esc(p.name)}</h3><p class="small muted">${rows.length} regels · opbrengst ${fmt(revenue)} · directe kosten ${fmt(costs)}</p></div><div class="toolbar"><button class="secondary tiny" data-action="machine-entry" data-id="${esc(j.id)}" data-item="${esc(p.id)}">+ Machinegebruik</button><button class="primary tiny" data-action="part-entry" data-id="${esc(j.id)}" data-item="${esc(p.id)}">+ Werkbonregel</button></div></div>${workRows(rows)}</div></div>`;
}
function partModal(jobId){openModal('Werfdeel toevoegen',`<p class="small muted">Bijvoorbeeld bestrating, aanplant, grondwerken of beregening. Je kunt later materiaalpakketten toevoegen.</p>${field('Naam werfdeel *','newPartName','text','')}${saveBtn('confirm-part')}`);$('#modalBody').dataset.jobId=jobId}
function packsModal(){openModal('Eigen materiaalpakket maken',`<p>De standaardpakketten blijven beschikbaar. Maak daarnaast je eigen herbruikbare pakketten, bijvoorbeeld ‘Onderhoud camionette’.</p>${field('Naam pakket *','packName')}<label>Materialen (één per regel)<textarea id="packItems" rows="9" placeholder="Haagschaar\nBladblazer\nAfvalzakken"></textarea></label>${saveBtn('confirm-pack')}<h3 style="margin-top:20px">Eigen pakketten</h3>${(state.settings?.materialPacks||[]).map(p=>`<div class="list-row"><strong>${esc(p.name)}</strong><button class="danger tiny" data-action="remove-custom-pack" data-id="${esc(p.id)}">Verwijderen</button></div>`).join('')||'<p class="small muted">Nog geen eigen pakketten.</p>'}`)}

function workRows(rows){
 if(!rows.length)return '<p class="muted small">Nog geen werkbonregels. Voeg uren, planten of materialen toe.</p>';
 const byDay=Object.groupBy?Object.groupBy(rows,e=>e.date||'Zonder datum'):rows.reduce((m,e)=>(m[e.date||'Zonder datum']??=[]).push(e),m,{});
 return Object.keys(byDay).sort().reverse().map(day=>{
  const lines=byDay[day].slice().sort((a,b)=>a.title.localeCompare(b.title,'nl'));
  const sum=lines.reduce((t,e)=>t+entryTotal(e),0),cost=lines.reduce((t,e)=>t+entryCost(e),0);
  return `<div class="work-day"><div class="work-day-head"><strong>${day==='Zonder datum'?day:niceDate(day)}</strong><span>${lines.length} ${lines.length===1?'regel':'regels'} · opbrengst ${fmt(sum)} · directe kost ${fmt(cost)}</span></div><div class="table-wrap"><table class="work-table"><thead><tr><th>Omschrijving / werfdeel</th><th>Aantal</th><th>Facturatie</th><th>Verkoop / eenheid</th><th>Kost / eenheid</th><th>Opbrengst</th><th>Directe kost</th><th>Acties</th></tr></thead><tbody>${lines.map(e=>`<tr class="${!isBillable(e)?'cost-only-row':''}"><td><strong>${esc(e.title)}</strong><span class="small muted work-secondary">${esc(e.partId?partName(e.jobId,e.partId):'Algemeen')} · ${entryKindLabel(e)}${e.worker?' · '+esc(e.worker):''}</span><span class="small muted work-secondary">Bedrijfstak: ${esc(financeUnits[financeEntryUnit(e,state.jobs.find(j=>j.id===e.jobId))])}</span></td><td>${esc(e.qty)}${canonicalKind(e.kind)==='machine'?(e.machineUnit==='km'?' km':' u'):''}</td><td><span class="pill ${isBillable(e)?e.invoiced?'amber':'':'cost-only'}">${!isBillable(e)?'Alleen intern':entryInvoice(state,e.id)?.status==='accepted'?'Aangeboden aan Dexxter':e.invoiced?'In concept':'Op factuur'}</span></td><td>${isBillable(e)?fmt(e.price):'—'}</td><td>${fmt(e.cost===undefined||e.cost===null?canonicalKind(e.kind)==='hours'?state.settings.internalCost:0:e.cost)}</td><td><strong>${isBillable(e)?fmt(entryTotal(e)):'—'}</strong></td><td><strong>${fmt(entryCost(e))}</strong></td><td><div class="toolbar"><button class="secondary tiny" data-action="edit-entry" data-id="${esc(e.id)}" title="${esc(entryLockReason(state,e)||'Wijzig de registratie; conceptbedragen worden automatisch aangepast')}">Wijzigen</button><button class="ghost tiny" data-action="finance-entry-unit" data-id="${esc(e.id)}">Bedrijfstak</button><button class="danger tiny" data-action="delete" data-type="entries" data-id="${esc(e.id)}" title="${esc(entryLockReason(state,e)||'Verwijder de registratie, ook uit een eventueel concept')}">Verwijderen</button></div></td></tr>`).join('')}</tbody></table></div></div>`;
 }).join('');
}
function jobFinance(j){const rows=state.entries.filter(e=>e.jobId===j.id);const revenue=rows.reduce((n,e)=>n+entryTotal(e),0);const costs=rows.reduce((n,e)=>n+entryCost(e),0);return {rows,revenue,costs,contribution:revenue-costs,open:rows.filter(e=>!e.invoiced).reduce((n,e)=>n+entryTotal(e),0)};}
function jobStatusPill(j){return `<span class="pill ${j.status==='Afgerond'?'':j.status==='Bezig'?'amber':''}">${esc(j.status||'Gepland')}</span>`}
function jobs(){const list=state.jobs.filter(j=>(jobFilter==='all'||(j.status||'Gepland')===jobFilter)&&[j.title,clientName(j.clientId),j.address,j.reference].join(' ').toLowerCase().includes(jobSearch.toLowerCase()));const current=state.jobs.find(j=>j.id===selectedJobId);return `<div class="section-head"><div><h2>Wervenbeheer</h2><p class="small muted">Selecteer een werf en open daarna de onderdelen, werkbonnen en planning.</p></div><button class="primary" data-action="job">+ Nieuwe werf</button></div><div class="job-layout"><div class="card job-list"><label>Zoek een werf<input id="jobSearch" value="${esc(jobSearch)}" placeholder="Werf, klant, adres…" autocomplete="off"></label><div class="job-filter-row">${[['all','Alle'],['Gepland','Gepland'],['Bezig','Bezig'],['Afgerond','Afgerond']].map(([key,title])=>`<button class="${jobFilter===key?'primary':'secondary'} tiny" data-action="job-filter" data-filter="${key}">${title}</button>`).join('')}</div>${list.length?list.map(j=>{const f=jobFinance(j);return `<button class="job-item ${selectedJobId===j.id?'selected':''}" data-action="open-job" data-id="${esc(j.id)}"><strong>${esc(j.title)}</strong><span>${esc(clientName(j.clientId))} · ${esc(j.category||'Algemene werken')}</span><span>${jobStatusPill(j)} <small>${fmt(f.revenue)} geregistreerd</small></span></button>`}).join(''):'<p class="muted small">Geen werven gevonden.</p>'}</div><div class="job-main">${current?jobDetail(current):`<section class="card job-empty"><h2>Selecteer een werf</h2><p class="muted">Klik links op een werf om de gegevens, planning, werkbonnen en financiën te bekijken.</p><button class="primary" data-action="job">+ Nieuwe werf</button></section>`}</div></div>`}
function jobDetail(j){const f=jobFinance(j),events=state.events.filter(e=>e.jobId===j.id).sort((a,b)=>a.date.localeCompare(b.date)),tasks=state.tasks.filter(t=>t.jobId===j.id),quotes=state.quotes.filter(q=>q.sourceJobId===j.id||q.id===j.sourceQuoteId),invoices=state.invoices.filter(i=>i.entryIds?.some(id=>f.rows.some(e=>e.id===id))),days=[...new Set(f.rows.map(e=>e.date))].length;const tabs=[['overview','Overzicht'],['parts','Werfdelen & materiaal'],['planning','Planning'],['work','Werkbonnen'],['tasks','Deadlines'],['finance','Financiën'],['notes','Notities']];let content='';if(jobTab==='overview')content=`<div class="grid three">${card(`<div class="metric"><span class="small">Geregistreerde opbrengst</span><b>${fmt(f.revenue)}</b></div>`)}${card(`<div class="metric"><span class="small">Projectbijdrage</span><b>${fmt(f.contribution)}</b></div>`)}${card(`<div class="metric"><span class="small">Nog te factureren</span><b>${fmt(f.open)}</b></div>`)}</div><div class="job-info-grid"><div><h3>Werfgegevens</h3><p><strong>Klant:</strong> ${esc(clientName(j.clientId))}</p><p><strong>Adres:</strong> ${esc(j.address||'Niet ingevuld')}</p><p><strong>Soort werk:</strong> ${esc(j.category||'Niet ingesteld')}</p><p><strong>Start:</strong> ${niceDate(j.startDate)}</p><p><strong>Voorziene einddatum:</strong> ${niceDate(j.endDate)}</p><p><strong>Verantwoordelijke:</strong> ${esc(j.owner||'Niet ingesteld')}</p><p><strong>Referentie:</strong> ${esc(j.reference||'—')}</p></div><div><h3>Stand van zaken</h3><p><strong>${events.length}</strong> afspraken · <strong>${tasks.filter(t=>!t.done).length}</strong> open deadlines · <strong>${days}</strong> geregistreerde werkdagen · <strong>${jobParts(j).length}</strong> werfdelen · <strong>${prepTotals(j).done}/${prepTotals(j).total}</strong> materialen ingeladen</p><p><strong>Voorzien budget:</strong> ${fmt(j.budget)}</p><p><strong>Interne directe kosten:</strong> ${fmt(f.costs)}</p><p class="small muted">Bijdrage is exclusief algemene kosten, belastingen en afschrijvingen.</p></div></div>`;
else if(jobTab==='parts')content=partUi(j);
else if(jobTab==='planning')content=`<div class="section-head"><h3>Planning en afspraken</h3><button class="primary tiny" data-action="job-event" data-id="${esc(j.id)}">+ Afspraak</button></div>${events.length?events.map(e=>`<div class="list-row"><div><strong>${esc(e.title)}</strong><span class="small muted">${niceDate(e.date)} ${esc(e.start||'')} · ${esc(e.location||j.address||'')}</span></div><button class="secondary tiny" data-action="open-event" data-id="${esc(e.id)}">Open →</button></div>`).join(''):'<p class="muted">Nog geen afspraken voor deze werf.</p>'}`;
else if(jobTab==='work')content=`<div class="section-head"><div><h3>Werkbonnen voor deze werf</h3><p class="small muted">Elke dag apart. Registreer uren, materialen en planten; koppel ze eventueel aan een werfdeel.</p></div><div class="toolbar"><button class="secondary tiny" data-action="machine-entry" data-id="${esc(j.id)}">+ Machinegebruik</button><button class="primary tiny" data-action="entry" data-id="${esc(j.id)}">+ Werkbonregel</button></div></div>${workRows(f.rows)}${financeSummary(f.revenue,f.costs)}`;
else if(jobTab==='tasks')content=`<div class="section-head"><h3>Deadlines en fases</h3><button class="primary tiny" data-action="job-task" data-id="${esc(j.id)}">+ Deadline</button></div>${tasks.length?tasks.map(t=>`<div class="list-row"><div><strong>${esc(t.title)}</strong><span class="small muted">${niceDate(t.date)} · ${taskProgress(t).done}/${taskProgress(t).total} fases · ${t.done?'Afgewerkt':'Open'}</span><div class="progress" style="width:220px;margin-top:6px"><span style="width:${taskProgress(t).pct}%"></span></div></div><button class="secondary tiny" data-action="open-task" data-id="${esc(t.id)}">Open →</button></div>`).join(''):'<p class="muted">Geen deadlines aan deze werf gekoppeld.</p>'}`;
else if(jobTab==='finance')content=`<div class="grid two">${card(`<h3>Opbrengst en werkelijke directe kosten</h3><p>Te factureren omzet (alleen zichtbare regels): <strong>${fmt(f.revenue)}</strong></p><p>Alle interne kosten, ook niet-factureerbare artikelen: <strong>${fmt(f.costs)}</strong></p><p>Projectbijdrage vóór algemene kosten: <strong>${fmt(f.contribution)}</strong> · ${f.revenue?marginPct(f.revenue,f.costs)+'% directe marge':'geen opbrengst'}</p><p>Factureerbare regels nog niet in concept: <strong>${fmt(f.open)}</strong></p>`)}${card(`<h3>Budgetbewaking</h3><p>Voorzien budget: <strong>${fmt(j.budget)}</strong></p><p>Verschil budget − omzet: <strong>${fmt(Number(j.budget||0)-f.revenue)}</strong></p><p class="small muted">Een budget is geen factuur. Factuurconcepten worden apart in Dexxter verwerkt.</p>`)}</div><h3 style="margin-top:20px">Documenten</h3><p>${quotes.length} gekoppelde offertes · ${invoices.length} factuurconcepten</p><button class="secondary tiny" data-page="invoices">Naar facturatie →</button>`;
else content=`<h3>Interne werfnotities</h3><p class="small muted">Toegang, veiligheid, afspraken met de klant, bijzonderheden of instructies. Niet zichtbaar in het klantenportaal.</p><textarea id="jobNotes" rows="9" placeholder="Bijvoorbeeld: toegang via zijpoort, afvoer achteraan…">${esc(j.notes||'')}</textarea><button class="primary" style="margin-top:10px" data-action="save-job-notes" data-id="${esc(j.id)}">Notities opslaan</button>`;
return `<div class="card"><div class="section-head"><div><div class="eyebrow">WERFDOSSIER</div><h2 style="margin:5px 0">${esc(j.title)}</h2><p class="small muted">${esc(clientName(j.clientId))} · ${esc(j.address||'Geen adres')}</p></div><div class="toolbar">${jobStatusPill(j)}<button class="primary tiny" data-action="job-prep" data-id="${esc(j.id)}">🎒 Meenemen</button><button class="secondary tiny" data-action="prep-day-close" data-id="${esc(j.id)}">Dag afsluiten</button><button class="secondary tiny" data-action="edit-job" data-id="${esc(j.id)}">Bewerken</button><button class="ghost tiny" data-action="open-job-client" data-id="${esc(j.clientId)}">Klant →</button></div></div><div class="job-tabs">${tabs.map(([key,title])=>`<button class="${jobTab===key?'current':''}" data-action="job-tab" data-tab="${key}">${title}</button>`).join('')}</div>${content}<div class="toolbar" style="margin-top:25px;padding-top:12px;border-top:1px solid var(--border)"><button class="danger tiny" data-action="delete" data-type="jobs" data-id="${esc(j.id)}">Werf verwijderen</button></div></div>`}

function articles(){return card(`<div class="section-head"><div><h2>Vaste artikelen en prijzen</h2><p class="small muted">Bewaar materialen, planten en diensten. Deze blijven in je catalogus staan wanneer je ze op een werkbon gebruikt.</p></div><button class="primary" data-action="article">+ Artikel toevoegen</button></div><div class="table-wrap"><table><thead><tr><th>Omschrijving</th><th>Type</th><th>Eenheid</th><th>Verkoop excl. btw</th><th>Inkoop excl. btw</th><th>Standaard</th><th></th></tr></thead><tbody>${state.articles.map(a=>`<tr><td><strong>${esc(a.name)}</strong></td><td>${esc(canonicalKind(a.kind)==='plants'?'Planten':canonicalKind(a.kind)==='hours'?'Arbeid':'Materiaal')}</td><td>${esc(a.unit||'stuk')}</td><td>${fmt(a.price)}</td><td>${fmt(a.cost)}</td><td><span class="pill ${a.billableDefault===false?'cost-only':''}">${a.billableDefault===false?'Alleen intern':'Op factuur'}</span></td><td><button class="secondary tiny" data-action="edit-article" data-id="${a.id}">Bewerken</button> <button class="danger tiny" data-action="delete" data-type="articles" data-id="${a.id}">Verwijder</button></td></tr>`).join('')||'<tr><td colspan="7">Nog geen artikelen toegevoegd.</td></tr>'}</tbody></table></div>`)}
function entries(){
 const groups=state.jobs.map(job=>({job,rows:state.entries.filter(e=>e.jobId===job.id)}));
 const orphan=state.entries.filter(e=>!state.jobs.some(j=>j.id===e.jobId));
 if(orphan.length)groups.push({job:{id:'missing',title:'Zonder gekoppelde werf',clientId:''},rows:orphan});
 return `<div class="section-head"><div><h2>Werkbonnen & nacalculatie</h2><p class="small muted">Kies een werf. Registreer wat je factureert én alle interne kosten van het project. Alleen regels met ‘Op factuur’ gaan naar Dexxter.</p></div><div class="toolbar"><button class="secondary" data-action="show-articles">Artikelen & prijzen</button><button class="secondary" data-action="machine-entry">+ Machinegebruik</button><button class="primary" data-action="entry">+ Werkbonregel</button></div></div>
 ${groups.length?groups.map(({job,rows})=>{
  const revenue=rows.reduce((n,e)=>n+entryTotal(e),0),cost=rows.reduce((n,e)=>n+entryCost(e),0),expanded=openWorkJob===job.id;
  return `<section class="card work-job-card"><button class="work-job-toggle" data-action="toggle-job" data-id="${esc(job.id)}" aria-expanded="${expanded}"><span class="work-chevron">${expanded?'▾':'▸'}</span><span class="work-job-name"><strong>${esc(job.title)}</strong><span class="small muted work-subtitle">${esc(clientName(job.clientId))} · ${rows.length} regels · ${[...new Set(rows.map(e=>e.date))].length} werkdagen</span></span><span class="work-job-summary"><b>${fmt(revenue)}</b><small>${fmt(revenue-cost)} bijdrage</small></span></button>
   ${expanded?`<div class="work-job-body"><div class="toolbar" style="margin-bottom:13px"><button class="secondary tiny" data-action="machine-entry" data-id="${esc(job.id)}" ${job.id==='missing'?'disabled':''}>+ Machinegebruik</button><button class="primary tiny" data-action="entry" data-id="${esc(job.id)}" ${job.id==='missing'?'disabled':''}>+ Regel toevoegen</button><button class="secondary tiny" data-action="open-job-from-work" data-id="${esc(job.id)}" ${job.id==='missing'?'disabled':''}>Open werfdossier</button></div>${workRows(rows)}${financeSummary(revenue,cost)}</div>`:''}</section>`;
 }).join(''):'<section class="card empty"><p>Je hebt nog geen werven. Maak eerst een klant en een werf aan.</p><button class="primary" data-action="job">+ Nieuwe werf</button></section>'}`;
}
function quoteTotal(q){return (q.lines||[]).reduce((sum,l)=>sum+Math.round((Number(l.qty)||0)*(Number(l.price)||0)*100)/100,0)}
// Internal reference numbers: separate annual sequences; never renumber existing documents.
const documentPrefixes={quotes:'OFF',invoices:'CONCEPT'};
function documentYear(date){return /^([1-9]\d{3})-\d{2}-\d{2}$/.exec(String(date||''))?.[1]||''}
function mergeDocumentCounters(...sources){
 const result={quotes:{},invoices:{}};
 for(const source of sources)for(const kind of Object.keys(result)){
  for(const [year,seq] of Object.entries(source?.[kind]||{})){
   if(/^[1-9]\d{3}$/.test(year)&&Number.isSafeInteger(seq)&&seq>=0)result[kind][year]=Math.max(result[kind][year]||0,seq);
  }
 }
 return result;
}
function documentCounters(s){
 const counters=mergeDocumentCounters(s.settings?.documentCounters);
 for(const [kind,prefix] of Object.entries(documentPrefixes))for(const doc of s[kind]||[]){
  const number=String(doc.number||'').trim();
  if(number.startsWith('DEMO-')||String(doc.id||'').startsWith(examplePrefix))continue;
  const modern=new RegExp('^'+prefix+'-([1-9]\\d{3})-(\\d+)$').exec(number);
  const legacy=!modern&&new RegExp('^'+prefix+'-(\\d+)$').exec(number);
  const year=modern?.[1]||(legacy?documentYear(doc.date):'');
  const seq=Number(modern?.[2]??legacy?.[1]);
  if(year&&Number.isSafeInteger(seq)&&seq>=0)counters[kind][year]=Math.max(counters[kind][year]||0,seq);
 }
 return counters;
}
function nextDocumentReference(s,kind,date,allocate=false){
 const year=documentYear(date),prefix=documentPrefixes[kind];
 if(!year||!prefix)return '';
 const counters=documentCounters(s);
 const seq=(counters[kind][year]||0)+1;
 if(!Number.isSafeInteger(seq))throw Error('De nummerreeks is vol.');
 if(allocate){s.settings??={};counters[kind][year]=seq;s.settings.documentCounters=counters;}
 return prefix+'-'+year+'-'+String(seq).padStart(4,'0');
}
function attachNumberPreview(kind){
 const date=$('#fDate'),preview=$('#documentNumberPreview');
 if(!date||!preview)return;
 const refresh=()=>{preview.textContent=nextDocumentReference(state,kind,date.value)||'Kies een datum'};
 date.addEventListener('input',refresh);date.addEventListener('change',refresh);refresh();
}
function numberPreview(kind,date=today()){
 return `<p class="small muted">Volgend nummer bij opslaan: <strong id="documentNumberPreview" aria-live="polite">${esc(nextDocumentReference(state,kind,date)||'Kies een datum')}</strong> · Wordt automatisch toegekend.</p>`;
}
function quoteEditButton(q){
 const draft=q.status==='concept'||!q.status;
 return `<button class="${draft?'primary':'secondary'} tiny" data-action="${draft?'edit-quote':'revise-quote'}" data-id="${esc(q.id)}">${draft?'Bewerken':'Herzien'}</button>`;
}
function quotes(){return card(`<div class="section-head"><div><h2>Offertevoorstellen</h2><p class="small muted">Pas concepten aan. Verzonden en aanvaarde voorstellen kun je als nieuwe conceptversie herzien, zodat de oorspronkelijke offerte bewaard blijft.</p></div><button class="primary" data-action="quote">+ Offerte maken</button></div><div class="table-wrap"><table class="quote-overview-table"><thead><tr><th>Nummer</th><th>Klant</th><th>Beschrijving</th><th>Totaal excl. btw</th><th>Status</th><th>Acties</th></tr></thead><tbody>${state.quotes.map(q=>`<tr>
 <td><strong>${esc(q.number)}</strong>${q.revisionOf?`<small class="quote-revision-note">Herziening van ${esc(state.quotes.find(source=>source.id===q.revisionOf)?.number||'eerdere offerte')}</small>`:''}</td>
 <td>${esc(clientName(q.clientId))}</td><td>${esc(q.title)}</td>
 <td>${fmt(quoteTotal(q))}</td><td><span class="pill ${q.status==='accepted'?'amber':''}">${esc(q.status||'concept')}</span></td>
 <td><div class="toolbar quote-row-actions">${quoteEditButton(q)}
 ${q.status==='accepted'?'<span class="small muted">Aanvaard</span>':`<button class="secondary tiny" data-action="quote-status" data-id="${esc(q.id)}">Status</button>`}
 <button class="secondary tiny" data-action="quote-job" data-id="${esc(q.id)}">→ Werf</button>
 <button class="ghost tiny" data-action="print-quote" data-id="${esc(q.id)}">Afdrukken</button>
 </div></td></tr>`).join('')||'<tr><td colspan="6">Nog geen offertes.</td></tr>'}</tbody></table></div>`)}

function invoices(){return `${card(`<div class="section-head"><div><h2>Concepten voor Dexxter</h2><p class="small muted">Maak concepten uit nog niet gefactureerde werkbonnen. Definitieve uitgifte en Peppol gebeuren in Dexxter.</p></div><button class="primary" data-action="invoice">+ Factuurvoorstel</button></div><div class="table-wrap"><table><thead><tr><th>Referentie</th><th>Klant</th><th>Datum</th><th>Excl. btw</th><th>Status</th><th></th></tr></thead><tbody>${state.invoices.map(i=>`<tr><td>${esc(i.number)}</td><td>${esc(clientName(i.clientId))}</td><td>${niceDate(i.date)}</td><td>${fmt(i.total)}</td><td><span class="pill ${i.status==='accepted'?'amber':''}">${esc(i.status)}</span></td><td><button class="ghost tiny" data-action="print-invoice" data-id="${i.id}">PDF / print</button> <button class="secondary tiny" data-action="send-invoice" data-id="${i.id}">Naar Dexxter</button> ${i.status==='concept'?`<button class="danger tiny" data-action="delete-invoice-draft" data-id="${esc(i.id)}">Concept verwijderen</button>`:''}</td></tr>`).join('')||'<tr><td colspan="6">Nog geen factuurvoorstellen.</td></tr>'}</tbody></table></div>`)}<div style="height:16px"></div><div class="warning-box"><strong>Belangrijk:</strong> een document mailen naar de Dexxter-inbox is nog geen Peppol-verzending. Verifieer in Dexxter de verwerking en factuurnummering. Automatisch mailen werkt pas nadat Microsoft Graph veilig is geconfigureerd.</div>`}

const machineRatePresets=[["Holmac HZ30","Kluitsteker","u",30000,6000,10,100,250,10,3,"diesel","3.000–6.000 u (schatting)"],["New Holland TN90","Tractor","u",20000,8000,10,250,300,6,6,"diesel","6.000–12.000 u totaal (indicatie)"],["New Holland Boomer 30","Compacttractor","u",25000,7500,10,180,250,4,3.5,"diesel","3.500–7.000 u totaal (indicatie)"],["John Deere 1026R","Compacttractor","u",20000,6000,10,140,200,4,3,"diesel","3.500–7.000 u totaal (indicatie)"],["Volkswagen Crafter","Bestelwagen","km",48000,12000,7,25000,1800,0.12,9.5,"diesel","300.000–400.000 km totaal (indicatie)"],["Land Rover Defender","Terreinwagen","km",33000,15000,8,10000,1200,0.2,10.5,"diesel","250.000–350.000 km totaal (schatting)"],["Twintrailer","Aanhanger","km",9000,2000,10,9000,200,0.05,0,"geen","10–20 jaar (geen draaiurenteller)"],["John Deere X350R zitmaaier","Zitmaaier","u",4500,800,8,100,75,3,2.5,"benzine","500–1.500 u (schatting; 300 u garantie ≠ levensduur)"],["John Deere grasmaaier","Loopmaaier (type te bevestigen)","u",2000,300,7,90,30,2,1.2,"benzine","300–800 u (als benzine-loopmaaier)"]].map(x=>({
 name:x[0],type:x[1],unit:x[2],purchasePrice:x[3],residualValue:x[4],
 usefulYears:x[5],annualUse:x[6],fixedAnnual:x[7],maintenanceUnit:x[8],
 fuelUse:x[9],fuelType:x[10],expectedLife:x[11],funding:'purchase',
 annualLease:0,margin:0.30,fuelMode:'include',
 fuelPrice:x[10]==='benzine'?1.70:x[10]==='diesel'?1.50:0,
 assumptions:true,
}));
function machineRate(m){
 const n=x=>Number(x)||0,unit=m.unit==='km'?'km':'u';
 const use=n(m.annualUse),years=n(m.usefulYears),price=n(m.purchasePrice),residual=n(m.residualValue);
 const margin=m.margin===undefined?0.30:n(m.margin);
 const funding=m.funding==='renting'?'renting':'purchase';
 if(use<=0||margin<0||margin>=1||((funding==='purchase')&&(years<=0||price<=0||residual>price||residual<0)))return null;
 const depreciation=funding==='renting'?0:(price-residual)/years;
 const capital=funding==='renting'?0:(price+residual)/2*0.04;
 const lease=funding==='renting'?n(m.annualLease):0;
 const fixed=(depreciation+capital+lease+n(m.fixedAnnual))/use;
 // A towed implement or any machine marked 'geen' must not charge fuel again.
 const fuel=m.fuelType==='geen'?0:n(m.fuelUse)*n(m.fuelPrice)/(unit==='km'?100:1);
 const maintenance=n(m.maintenanceUnit);
 const internalExFuel=fixed+maintenance;
 const internalWithFuel=internalExFuel+fuel;
 const saleExFuel=internalExFuel/(1-margin);
 const saleWithFuel=internalWithFuel/(1-margin);
 // Older records without fuelMode keep the existing inclusive-fuel behaviour.
 const includeFuel=m.fuelMode!=='exclude';
 return {
  unit,depreciation,capital,fixed,fuel,maintenance,
  internalExFuel,internalWithFuel,saleExFuel,saleWithFuel,includeFuel,
  internal:includeFuel?internalWithFuel:internalExFuel,
  sale:includeFuel?saleWithFuel:saleExFuel
 };
}
function rateEuro(n){return fmt(n)}


function machines(){
 const cards=state.machines.map(m=>{
  const rate=machineRate(m),unit=m.unit==='km'?'km':'u';
  return `<section class="card machine-item-card"><div class="section-head"><div><h3>${esc(m.name)}</h3><span class="small muted">${esc(m.type||'Machine')} · Prijs per ${unit==='km'?'kilometer':'draaiuur'}</span></div></div>
  ${rate?`<div class="machine-rate-cards"><div><small>Interne kostprijs</small><strong>${rateEuro(rate.internal)}<span>/${unit}</span></strong></div><div><small>Verkoopprijs excl. btw</small><strong>${rateEuro(rate.sale)}<span>/${unit}</span></strong></div></div>
  <div class="machine-fuel-comparison" aria-label="Kostprijzen met en zonder brandstof">
    <div class="machine-fuel-option ${rate.includeFuel?'is-selected':''}"><strong>Met brandstof</strong><small>Intern: ${rateEuro(rate.internalWithFuel)}/${unit}</small><small>Verkoop: ${rateEuro(rate.saleWithFuel)}/${unit}</small>${rate.includeFuel?'<span class="machine-fuel-selected">Gekozen tarief</span>':''}</div>
    <div class="machine-fuel-option ${!rate.includeFuel?'is-selected':''}"><strong>Zonder brandstof</strong><small>Intern: ${rateEuro(rate.internalExFuel)}/${unit}</small><small>Verkoop: ${rateEuro(rate.saleExFuel)}/${unit}</small>${!rate.includeFuel?'<span class="machine-fuel-selected">Gekozen tarief</span>':''}</div>
  </div><p class="small muted">Geschatte brandstof: ${rateEuro(rate.fuel)}/${unit} · ${esc(m.annualUse)} ${unit}/jaar · zonder bestuurder.</p>`
  :'<p class="small muted">Vul de aankoopwaarde, levensduur en het jaarlijkse gebruik in om de prijs te berekenen.</p>'}
  <div class="toolbar machine-item-actions"><button class="primary tiny" data-action="edit-machine" data-id="${esc(m.id)}">Wijzig prijsberekening</button><button class="danger tiny" data-action="delete-machine" data-id="${esc(m.id)}">Verwijder machine</button></div></section>`;
 });
 return `<div class="section-head"><div><h2>Machinekostprijzen</h2><p class="small muted">Bepaal voor elke machine een tarief per uur of kilometer. Inclusief of exclusief brandstof, zonder bestuurder.</p></div><div class="toolbar"><button class="secondary" data-action="seed-machines">+ Jouw 9 machines laden</button><button class="primary" data-action="machine">+ Machine toevoegen</button></div></div>
 <div class="warning-box small machine-warning">De tarieven zijn schattingen op basis van aankoopwaarde, restwaarde, afschrijving, jaarlijkse inzet, vaste kosten, brandstof en gemiddelde slijtage- of herstellingskosten. Je kunt alle aannames per machine aanpassen.</div>
 <div class="grid two">${cards.join('')||card('<div class="empty">Nog geen machines. Voeg een machine toe of laad je negen machines met voorlopige tarieven.</div>')}</div>`;
}

function portal(){return `${card(`<h2>Klantenportaal</h2><p>Maak per klant een unieke, tijdelijk geldige link. De klant kan daarmee zijn eigen werfstatus, geplande afspraken en gedeelde documentenoverzichten bekijken. Interne marges en de gegevens van andere klanten zijn niet zichtbaar.</p><div class="warning-box">Portaallinks kunnen alleen worden aangemaakt wanneer de online database werkt. Deel links alleen met de bedoelde klant en controleer de informatie voordat je ze doorstuurt.</div><div class="stack" style="margin-top:16px">${state.clients.map(c=>`<div class="list-row"><b>${esc(c.name)}</b><button class="primary tiny" data-action="portal-link" data-id="${c.id}">Maak klantlink (14 dagen)</button></div>`).join('')||'<p class="muted">Voeg eerst een klant toe.</p>'}</div>`)}`}
function settings(){return `${card(`<h2>Oefenen met fictieve gegevens</h2><p class="small muted">Maak voorbeeldklanten, werven, afspraken, deadlines, werkbonnen, artikelen, offertes en machines aan. Alle voorbeelden beginnen met DEMO en zijn niet echt. Je eigen gegevens blijven staan.</p><div class="toolbar"><button class="primary" data-action="load-examples">+ Laad oefengegevens</button><button class="secondary" data-action="clear-examples">Verwijder alleen voorbeelden</button></div><p class="small muted">${countExamples()} voorbeeldrecords aanwezig. Laden en wissen kan alleen in lokale demomodus; voorbeeldfacturen zijn niet bedoeld voor Peppol of verzending.</p>`)}<div style="height:16px"></div>${card(`<h2>Bedrijfsinstellingen</h2><div class="form-grid">${field('Uurtarief excl. btw (€)','settingRate','number',state.settings.hourlyRate,'step="0.01" min="0"')}${field('Interne arbeidskost per uur (€)','settingCost','number',state.settings.internalCost,'step="0.01" min="0"')}${field('Bedrijfsnaam','settingCompany','text',state.settings.company)}${field('Btw-nummer','settingVat','text',state.settings.vatNumber)}${field('Dexxter Inbox (weergave)','settingDexxter','email',state.settings.dexxter)}<div class="full"><button class="primary" data-action="save-settings">Instellingen opslaan</button></div></div>`)}<div style="height:16px"></div>${card(`<h2>Documentnummering · ${documentYear(today())}</h2><div class="form-grid"><div><div class="small muted">Volgende offerte</div><strong>${esc(nextDocumentReference(state,'quotes',today()))}</strong></div><div><div class="small muted">Volgend factuurconcept</div><strong>${esc(nextDocumentReference(state,'invoices',today()))}</strong></div></div><p class="small muted">Aparte automatische jaarreeksen op basis van de documentdatum. Bestaande nummers blijven behouden; eenmaal toegekende nummers worden niet opnieuw gebruikt na verwijderen. De definitieve factuurnummering gebeurt in Dexxter.</p>`)}<div style="height:16px"></div>${card(`<h2>Opslag en back-up</h2><p><strong>Modus:</strong> ${mode==='online'?'Online database met gebruikerslogin':'Lokale demonstratie in deze browser'}</p><p class="small muted">${mode==='online'?'Wijzigingen worden versiegecontroleerd opgeslagen in Supabase. Bij gelijktijdige bewerking moet je eerst vernieuwen.':'Gebruik dit niet als enige opslag van echte bedrijfsgegevens. Voor online toegang moeten Supabase en hosting ingesteld zijn.'}</p><div class="toolbar"><button class="secondary" data-action="backup">Exporteer back-up (JSON)</button><button class="secondary" data-action="import">Importeer back-up</button><button class="ghost" data-action="reload">Ververs gegevens</button><input id="importFile" type="file" accept=".json,application/json" class="hidden"></div>`)}<div style="height:16px"></div>${card(`<h2>Microsoft 365 / Dexxter</h2><p>Afzender: <strong>info@semperviridi.be</strong> · Ontvanger: <strong>${esc(state.settings.dexxter)}</strong></p><p class="small muted">Server gebruikt Microsoft Graph met afzonderlijke tenant-/app-geheimen. Bewaar geen Microsoft-wachtwoorden in deze app.</p><button class="secondary" data-action="dispatches">Bekijk verzendstatus</button><div id="dispatchList" class="small muted"></div>`)}`}
function openModal(title,body){$('#modalTitle').textContent=title;$('#modalBody').innerHTML=body;$('#modalLayer').classList.remove('hidden')}
function closeModal(){$('#modalLayer').classList.add('hidden');$('#modalBody').innerHTML=''}
function cleanEmployeeName(value){
 return String(value??'').trim().replace(/\s+/g,' ');
}
function employeeKey(value){return cleanEmployeeName(value).toLocaleLowerCase('nl-BE')}
function knownTeamMembers(){
 const names=Array.isArray(state.settings?.teamMembers)?state.settings.teamMembers:[];
 return [...new Map(names.map(cleanEmployeeName).filter(name=>name&&employeeKey(name)!=='ikzelf').map(name=>[employeeKey(name),name])).values()]
  .sort((a,b)=>a.localeCompare(b,'nl'));
}
function employeeHasPersonalCost(name){
 const key=employeeKey(name),rate=state.settings?.employeeHourlyCosts?.[key];
 return rate!==undefined&&rate!==null&&rate!==''&&Number.isFinite(Number(rate))&&Number(rate)>=0;
}
function employeeHourlyCost(name){
 if(employeeHasPersonalCost(name))return Number(state.settings.employeeHourlyCosts[employeeKey(name)]);
 const fallback=Number(state.settings?.internalCost);
 return Number.isFinite(fallback)&&fallback>=0?fallback:0;
}
function employeeCostFromInput(raw){
 const value=String(raw??'').trim().replace(',','.');
 if(!value||!/^(?:\d+)(?:\.\d{1,2})?$/.test(value))throw Error('Vul een kostprijs per uur in met maximaal 2 decimalen.');
 const number=Number(value);
 if(!Number.isFinite(number)||number<0||number>10000)throw Error('De uurkostprijs moet tussen € 0 en € 10.000 liggen.');
 return Math.round(number*100)/100;
}
function employeeCostText(name){return fmt(employeeHourlyCost(name))+'/u'}
function teamLegacyHours(){
 return (state.entries||[]).filter(e=>canonicalKind(e.kind)==='hours'&&employeeKey(e.worker)==='ikzelf');
}
function openTeamManager(){
 const team=knownTeamMembers(),legacy=teamLegacyHours();
 openModal('Medewerkers beheren',`<div class="team-manage">
 <p class="small muted">Sla medewerkers op met een eigen <strong>interne kostprijs per uur</strong> voor de werfnacalculatie. Ook je eigen naam voeg je als medewerker toe. Dit is niet automatisch het bedrag dat op de factuur komt.</p>
 <div class="team-add-control">
  <label>Nieuwe medewerker<input id="teamNewName" maxlength="80" autocomplete="off" placeholder="Voor- en achternaam"></label>
  <label>Interne kost/u (€)<input id="teamNewHourlyCost" type="number" step="0.01" min="0" max="10000" inputmode="decimal" value="${esc(state.settings.internalCost??0)}"></label>
  <button class="primary" data-action="team-add">+ Opslaan</button>
 </div>
 <div class="team-list">
  ${team.length?team.map(name=>`<div class="team-list-row">
   <div class="team-list-identity"><strong>${esc(name)}</strong><small>${employeeCostText(name)} ${employeeHasPersonalCost(name)?'':'· standaardtarief'}</small></div>
   <div class="team-list-actions">
    <button class="secondary tiny" data-action="team-edit" data-name="${esc(name)}">Wijzig</button>
    <button class="danger tiny" data-action="team-remove" data-name="${esc(name)}">Verwijder</button>
   </div>
  </div>`).join(''):'<p class="small muted">Nog geen medewerkers opgeslagen. Voeg hierboven je eigen naam en andere medewerkers toe.</p>'}
 </div>
 ${legacy.length?`<div class="team-legacy">
 <strong>Oude uren zonder persoonsnaam</strong>
 <p class="small muted">Er staan nog ${legacy.length} urenregistraties op de vroegere standaardnaam. Kies aan wie deze uren toebehoren; er wordt niets automatisch gewijzigd.</p>
 <div class="team-legacy-controls">
 <label>Deze oude uren toewijzen aan<select id="teamLegacyTarget"><option value="">Kies medewerker…</option>${team.map(name=>`<option value="${esc(name)}">${esc(name)}</option>`).join('')}</select></label>
 <button class="secondary" data-action="team-assign-legacy" ${team.length?'':'disabled'}>Oude uren toewijzen</button>
 </div></div>`:''}
 <p class="small muted">Bij een wijziging van de uurkostprijs blijven bestaande uren en hun reeds geboekte kosten ongewijzigd. Nieuwe dagafsluitingen gebruiken het nieuwe tarief. Verwijderen uit de keuzelijst wist geen oude uren.</p>
 </div>`);
}
function openTeamRename(name){
 const old=knownTeamMembers().find(x=>employeeKey(x)===employeeKey(name));
 if(!old)return notice('Medewerker niet gevonden.',true);
 openModal('Naam medewerker wijzigen',`<div class="team-manage">
 <p class="small muted">Pas de naam en interne kostprijs per uur aan. Een naamswijziging werkt ook door in oude urenregistraties. Een prijswijziging geldt alleen voor nieuwe uren, niet met terugwerkende kracht.</p>
 <input type="hidden" id="teamOldName" value="${esc(old)}">
 <label>Naam medewerker<input id="teamRenameName" maxlength="80" value="${esc(old)}" autocomplete="off"></label>
 <label>Interne kostprijs per uur (€)<input id="teamRenameHourlyCost" type="number" step="0.01" min="0" max="10000" inputmode="decimal" value="${esc(employeeHourlyCost(old))}"></label>
 <div class="toolbar">
 <button class="primary" data-action="team-save-rename">Naam wijzigen</button>
 <button class="secondary" data-action="team-manage">Terug</button>
 </div></div>`);
}

function employeeNameError(value){
 const name=cleanEmployeeName(value);
 if(name.length<2||name.length>80)return 'Vul een naam van 2 tot 80 tekens in.';
 if(employeeKey(name)==='ikzelf')return 'Gebruik de echte naam van de medewerker, niet de oude standaardnaam.';
 if(['niet toegewezen','oude uren (nog toe te wijzen)'].includes(employeeKey(name)))return 'Deze naam is gereserveerd voor oude of niet-toegewezen uren. Kies de echte naam.';
 return '';
}
async function saveNewEmployee(raw,rawCost){
 const name=cleanEmployeeName(raw),error=employeeNameError(name);
 if(error){notice(error,true);return null}
 if(knownTeamMembers().some(n=>employeeKey(n)===employeeKey(name))){
  notice('Deze medewerker is al opgeslagen.',true);return null;
 }
 let cost;
 try{cost=employeeCostFromInput(rawCost)}catch(e){notice(e.message,true);return null}
 const saved=await commit(s=>{
  s.settings.teamMembers??=[];
  if(s.settings.teamMembers.some(n=>employeeKey(n)===employeeKey(name)))throw Error('Medewerker bestaat al.');
  s.settings.teamMembers.push(name);
  s.settings.employeeHourlyCosts??={};
  s.settings.employeeHourlyCosts[employeeKey(name)]=cost;
 });
 return saved?name:null;
}
function entryEmployeeOptions(selected=''){
 const match=knownTeamMembers().find(n=>employeeKey(n)===employeeKey(selected));
 const old=cleanEmployeeName(selected),legacy=old&&!match;
 return `<option value="" ${!old?'selected':''}>Geen medewerker</option>${knownTeamMembers().map(n=>`<option value="${esc(n)}" ${match===n?'selected':''}>${esc(n)}</option>`).join('')}${legacy?`<option value="${esc(old)}" selected>${employeeKey(old)==='ikzelf'?'Oude standaardnaam (toewijzen via Medewerkers beheren)':esc(old)+' (oude registratie)'}</option>`:''}`;
}
function employeeSelectOptions(){
 return `<option value="">Kies medewerker…</option>${knownTeamMembers().map(name=>`<option value="${esc(name)}">${esc(name)}</option>`).join('')}`;
}
function refreshDayEmployeeOptions(selectName=''){
 const items=[...document.querySelectorAll('.day-person-name')];
 let newNameAssigned=false;
 for(const input of items){
  const before=input.value;
  input.innerHTML=employeeSelectOptions();
  const candidate=before||(!newNameAssigned?selectName:'');
  const match=knownTeamMembers().find(n=>employeeKey(n)===employeeKey(candidate));
  if(match)input.value=match;
  if(!before&&match)newNameAssigned=true;
 }
}
function dayPersonRow(name=''){
 const ident=uid();
 const selected=knownTeamMembers().find(n=>employeeKey(n)===employeeKey(name))||'';
 return `<div class="day-person-row" data-row="${esc(ident)}">
 <label>Medewerker<select class="day-person-name" aria-label="Kies medewerker"><option value="">Kies medewerker…</option>${knownTeamMembers().map(n=>`<option value="${esc(n)}" ${n===selected?'selected':''}>${esc(n)}</option>`).join('')}</select><small class="day-person-rate">${selected?employeeCostText(selected):'Kies een medewerker voor zijn uurkost'}</small></label>
 <label>Uren<input class="day-person-hours" inputmode="decimal" type="number" step="0.25" min="0" max="24" placeholder="bv. 7,5" aria-label="Gewerkte uren voor medewerker"></label>
 <button type="button" class="danger tiny day-remove-person" data-action="remove-day-person" title="Verwijder persoon uit deze registratie" aria-label="Verwijder persoon uit deze registratie">×</button></div>`;
}

function updateDayHoursTotal(){
 const el=$('#dayCloseTotal');if(!el)return;
 let totalHours=0,totalCost=0;
 for(const row of document.querySelectorAll('.day-person-row')){
  const name=row.querySelector('.day-person-name')?.value||'';
  const qty=Number(String(row.querySelector('.day-person-hours')?.value||'0').replace(',','.'));
  const valid=Number.isFinite(qty)&&qty>0?qty:0;
  totalHours+=valid;
  const stored=knownTeamMembers().find(n=>employeeKey(n)===employeeKey(name));
  if(stored)totalCost+=valid*employeeHourlyCost(stored);
  const label=row.querySelector('.day-person-rate');
  if(label)label.textContent=stored?'Interne uurkost: '+employeeCostText(stored):'Kies een medewerker voor zijn uurkost';
 }
 el.textContent=totalHours.toLocaleString('nl-BE',{maximumFractionDigits:2})+' persoonsuren';
 const costNode=$('#dayCloseCostTotal');
 if(costNode)costNode.textContent='Interne arbeidskosten: '+fmt(totalCost);
}

function openDayClose(jobId='',workDate=''){
 if(!state.jobs.length){notice('Maak eerst een werf aan voordat je uren registreert.',true);return}
 const jobOptions=options([...state.jobs].sort((a,b)=>a.title.localeCompare(b.title,'nl')),'Selecteer de werf');
 openModal('Dag afsluiten',`<div class="day-close-form"><p class="small muted">Registreer de gepresteerde uren voor één werf. Je kunt later voor een andere werf nog een registratie toevoegen.</p>
 <div class="form-grid">${field('Werkdatum *','dayCloseDate','date',workDate||today())}${select('Werf *','dayCloseJob',jobOptions)}${financeLineUnitControl('dayCloseUnit',null,state.jobs.find(j=>j.id===jobId))}</div>
 <div class="day-people-head"><h3>Wie heeft er gewerkt?</h3><button class="secondary tiny" data-action="add-day-person">+ Medewerker</button></div>
 <div id="dayPersonRows">${dayPersonRow()}</div>
 <div class="day-new-employee">
   <label>Nieuwe medewerker opslaan<input id="dayNewEmployeeName" maxlength="80" autocomplete="off" placeholder="Naam toevoegen aan medewerkerslijst"></label>
   <label>Interne kost/u (€)<input id="dayNewEmployeeHourlyCost" type="number" step="0.01" min="0" max="10000" inputmode="decimal" value="${esc(state.settings.internalCost??0)}"></label>
   <button class="secondary" data-action="day-add-employee">+ Naam opslaan</button>
 </div>
 <p class="small muted">Kies een opgeslagen naam. Nieuwe namen blijven ook voor volgende werkdagen beschikbaar.</p>
 <label>Opmerking (optioneel)<textarea id="dayCloseNote" maxlength="250" rows="2" placeholder="Bijv. snoeiwerken en groenafval"></textarea></label>
 <div class="day-close-summary"><strong id="dayCloseTotal">0 persoonsuren</strong><strong class="day-close-cost" id="dayCloseCostTotal">Interne arbeidskosten: € 0</strong><span>Per medewerker wordt zijn opgeslagen interne uurkost gebruikt. Uren worden niet automatisch gefactureerd.</span></div>
 <button class="primary wide day-save" data-action="save-day-close">✓ Uren opslaan en dag afsluiten</button></div>`);
 if(jobId&&state.jobs.some(j=>j.id===jobId))$('#dayCloseJob').value=jobId;
 $('#dayCloseJob').addEventListener('change',()=>{const el=$('#dayCloseUnit');el.innerHTML=financeEntryUnitOptions({businessUnit:el.value},state.jobs.find(j=>j.id===$('#dayCloseJob').value));});
 updateDayHoursTotal();
}

async function saveDayClose(){
 try{
  const date=val('dayCloseDate'),jobId=val('dayCloseJob'),note=val('dayCloseNote');
  need(/^\d{4}-\d{2}-\d{2}$/.test(date)&&dateString(new Date(date+'T12:00:00'))===date,'Kies een geldige werkdatum.');
  need(state.jobs.some(j=>j.id===jobId),'Kies eerst de werf waarop gewerkt is.');
  const raw=[...document.querySelectorAll('.day-person-row')];
  need(raw.length>0,'Voeg minstens één persoon toe.');
  const people=raw.map(row=>{
   const name=row.querySelector('.day-person-name').value.trim().replace(/\s+/g,' ');
   const input=row.querySelector('.day-person-hours').value.trim().replace(',','.');
   const qty=Number(input);
   need(name.length>=2&&name.length<=80,'Kies voor elke persoon een opgeslagen medewerker.');
   need(knownTeamMembers().some(n=>employeeKey(n)===employeeKey(name)),'Kies een opgeslagen medewerker uit de keuzelijst.');
   need(input!==''&&Number.isFinite(qty)&&qty>0&&qty<=24&&Math.abs(qty*4-Math.round(qty*4))<1e-8,'Vul voor elke persoon geldige uren in, in kwartieren (bijv. 7,5).');
   return {name,qty};
  });
  const distinct=new Set(people.map(p=>p.name.toLocaleLowerCase('nl-BE')));
  need(distinct.size===people.length,'Eenzelfde medewerker staat twee keer in de lijst. Tel de uren bij elkaar op.');
  for(const person of people){
   const existing=state.entries.filter(e=>e.date===date&&e.worker?.toLocaleLowerCase('nl-BE')===person.name.toLocaleLowerCase('nl-BE')&&canonicalKind(e.kind)==='hours').reduce((n,e)=>n+Number(e.qty||0),0);
   need(existing+person.qty<=24,`${person.name}: er staan al ${existing} uren voor deze dag. In totaal mag dit maximaal 24 zijn.`);
  }
  const repeats=people.filter(p=>state.entries.some(e=>e.source==='day-close'&&e.jobId===jobId&&e.date===date&&e.worker?.toLocaleLowerCase('nl-BE')===p.name.toLocaleLowerCase('nl-BE')));
  if(repeats.length&&!confirm('Voor '+repeats.map(x=>x.name).join(', ')+' zijn voor deze werf en datum al uren geregistreerd. Wil je extra uren toevoegen?'))return;
  const batch=uid();
  const saved=await commit(s=>{
   for(const p of people){
    const cost=employeeHourlyCost(p.name);
    s.entries.push({id:uid(),jobId,date,businessUnit:financeClassificationValue(val('dayCloseUnit')),kind:'hours',source:'day-close',dayCloseId:batch,worker:p.name,title:'Gepresteerde uren',qty:p.qty,price:0,cost,includeOnInvoice:false,invoiced:false,note});
   }
  });
  if(saved){hoursMonth=date.slice(0,7);hoursWorkerKey=null;closeModal();if(page==='hours')render();notice(people.length+' medewerkers geregistreerd op '+niceDate(date)+'.');}
 }catch(e){notice(e.message,true)}
}
const saveBtn=name=>`<div class="toolbar" style="margin-top:19px"><button class="primary" data-action="${name}">Opslaan</button><button class="ghost" data-action="close-modal">Annuleren</button></div>`;
function openEventDetail(id){
 const e=state.events.find(x=>x.id===id);if(!e)return notice('Afspraak niet gevonden.',true);
 const packing=e.packing||[],done=packing.filter(x=>x.done).length;
 const client=state.clients.find(x=>x.id===e.clientId),job=state.jobs.find(x=>x.id===e.jobId);
 openModal('Afspraak · '+e.title,`<div class="event-detail"><div class="detail-meta"><strong>📅 ${niceDate(e.date)}</strong><span>🕘 ${esc([e.start,e.end].filter(Boolean).join(' – ')||'Geen uur ingesteld')}</span>${client?`<span>👤 ${esc(client.name)}</span>`:''}${job?`<span>🌿 ${esc(job.title)}</span>`:''}${e.location?`<span>📍 ${esc(e.location)}</span>`:''}<span class="agenda-detail-team"><strong>Geplande medewerkers:</strong> ${esc(agendaEventTeam(e).join(', ')||'Nog niet ingepland')}</span></div><div class="toolbar" style="margin:12px 0"><button class="secondary tiny" data-action="edit-event" data-id="${esc(id)}">Afspraak wijzigen</button>${job?`<button class="primary tiny" data-action="job-prep" data-id="${esc(job.id)}" data-event="${esc(id)}">🎒 Meenemen</button><button class="secondary tiny" data-action="prep-day-close" data-id="${esc(job.id)}" data-date="${esc(e.date)}">Dag afsluiten</button><button class="secondary tiny" data-action="event-to-entry" data-id="${esc(id)}">+ Werkbon</button>`:''}<button class="danger tiny" data-action="delete-event" data-id="${esc(id)}">Verwijderen</button></div><div class="detail-block"><div class="section-head"><h3>Notities</h3></div><label>Bijzonderheden, wat besproken is, toegang, aandachtspunten<textarea id="detailNotes" rows="5" placeholder="Bijvoorbeeld: via zijpoort binnen, klant wil paarse beplanting…">${esc(e.note||'')}</textarea></label><div class="toolbar" style="margin-top:9px"><button class="secondary tiny" data-action="save-event-notes" data-id="${esc(id)}">Notities opslaan</button></div></div>${job?`<div class="detail-block">${jobPackingUi(job,e.id,'event')}</div>`:''}<div class="detail-block"><div class="section-head"><h3>${job?'Extra voor deze afspraak':'Materiaal meenemen'}</h3><span class="pill ${done===packing.length&&packing.length?'':'amber'}">${done}/${packing.length} klaar</span></div><div class="progress" aria-label="Materiaal afgevinkt"><span style="width:${packing.length?100*done/packing.length:0}%"></span></div><div class="packing-list">${packing.length?packing.map(item=>`<div class="packing-row"><label class="packing-check"><input type="checkbox" data-action="toggle-packing" data-id="${esc(id)}" data-item="${esc(item.id)}" ${item.done?'checked':''}><span class="${item.done?'strike':''}">${esc(item.title)}</span></label><button class="ghost tiny" data-action="delete-packing" data-id="${esc(id)}" data-item="${esc(item.id)}" aria-label="Verwijder ${esc(item.title)}">✕</button></div>`).join(''):'<p class="small muted">Nog geen materiaal toegevoegd. Maak je lijst voor vertrek.</p>'}</div><div class="packing-add"><input id="packingNew" placeholder="Bijv. haagschaar, zakken potgrond, ladder…" aria-label="Nieuw materiaal"><button class="primary" data-action="add-packing" data-id="${esc(id)}">+ Toevoegen</button></div><div class="toolbar" style="margin-top:9px"><button class="secondary tiny" data-action="packing-template" data-id="${esc(id)}">+ Basisuitrusting tuinwerk</button></div></div><div class="notice">De meeneemlijst is een checklist voor je afspraak, geen verbruik op de werkbon. Je kunt later de werkelijk gebruikte materialen apart registreren.</div></div>`);
}

let entryEditorOrigin=null;
function makeForm(action,context={}){
 if(action==='quick'){const event=state.events.find(e=>e.id===context.editId);openModal(event?'Afspraak aanpassen':'Snelle afspraak',`<input type="hidden" id="fEventId" value="${esc(event?.id||'')}"><div class="form-grid">${field('Onderwerp *','fTitle','text',event?.title||'','required')}${field('Datum *','fDate','date',event?.date||context.date||today())}${field('Startuur','fStart','time',event?.start||context.time||'09:00')}${field('Einduur','fEnd','time',event?.end||'10:00')}${select('Klant (optioneel)','fClient',options(state.clients,'Geen klant nodig',event?.clientId||''))}${select('Werf (optioneel)','fJob',options(state.jobs,'Geen werf nodig',event?.jobId||''))}${field('Adres / locatie (optioneel)','fLocation','text',event?.location||'')}<div class="full">${agendaTeamChecklist('agendaEventChecklist',agendaEventTeam(event))}<p class="small muted">Selecteer één of meerdere medewerkers voor deze afspraak. Dit is geen urenregistratie.</p></div><label class="full">Notities<textarea id="fNote" placeholder="Aandachtspunten, afspraken met de klant…">${esc(event?.note||'')}</textarea></label></div>${saveBtn('save-event')}`)}
 if(action==='task'){const t=state.tasks.find(x=>x.id===context.editId);openModal(t?'Deadline wijzigen':'Nieuwe deadline',`<input type="hidden" id="fTaskId" value="${esc(t?.id||'')}"><div class="form-grid">${field('Omschrijving *','fTitle','text',t?.title||'')}${field('Uiterste deadline *','fDate','date',t?.date||today())}${select('Klant (optioneel)','fClient',options(state.clients,'Eigen bedrijf',t?.clientId||''))}${select('Werf (optioneel)','fJob',options(state.jobs,'Geen werf',t?.jobId||''))}${field('Verantwoordelijke','fOwner','text',t?.owner||'Simon')}<label>Prioriteit<select id="fPriority"><option value="laag">Laag</option><option value="normaal">Normaal</option><option value="hoog">Hoog</option><option value="dringend">Dringend</option></select></label><label class="full">Notities<textarea id="fNote">${esc(t?.note||'')}</textarea></label></div>${!t?'<p class="small muted">Je kunt na het opslaan fases en tussentijdse deadlines toevoegen of een standaardstappenplan laden.</p>':''}${saveBtn('save-task')}`);$('#fPriority').value=t?.priority||'normaal'}
 if(action==='client'){const c=state.clients.find(x=>x.id===context.id);openModal(c?'Klantfiche bewerken':'Nieuwe klant',`<input type="hidden" id="fClientEditId" value="${esc(c?.id||'')}"><div class="customer-form-section"><h3>Klantgegevens</h3><div class="form-grid"><label>Type klant<select id="fClientType"><option value="private">Particulier</option><option value="company">Onderneming</option></select></label>${field('Naam of bedrijfsnaam *','fName','text',c?.name||'','required')}${field('Contactpersoon','fContact','text',c?.contactPerson||'')}${field('Btw-nummer','fVat','text',c?.vat||'')}</div></div><div class="customer-form-section"><h3>Adres en contact</h3><div class="form-grid">${field('Straat','fStreet','text',c?.street||'')}${field('Huisnummer','fHouse','text',c?.houseNumber||'')}${field('Bus','fBox','text',c?.boxNumber||'')}${field('Postcode','fPostal','text',c?.postalCode||'')}${field('Gemeente','fCity','text',c?.city||'')}${field('Land','fCountry','text',c?.country||'België')}${field('Telefoon','fPhone','tel',c?.phone||'')}${field('E-mailadres','fEmail','email',c?.email||'')}</div>${c?.address&&!c?.street?`<p class="small muted">Bestaand adres: ${esc(c.address)}. Vul eventueel de velden hierboven aan.</p>`:''}</div><div class="customer-form-section"><h3>Facturatie</h3><div class="form-grid">${field('E-mailadres voor facturen','fInvoiceEmail','email',c?.invoiceEmail||'')}${field('Betalingstermijn (dagen)','fPaymentDays','number',c?.paymentDays??30,'min="0" max="365"')}${field('Klantreferentie (optioneel)','fCustomerRef','text',c?.customerRef||'')}</div><p class="small muted">Dit zijn je eigen klantgegevens; er wordt niet automatisch met Dexxter gesynchroniseerd.</p></div>${saveBtn('save-client')}`);$('#fClientType').value=c?.type||(c?.vat?'company':'private');}
 if(action==='job'){const j=state.jobs.find(x=>x.id===context.editId);openModal(j?'Werf bewerken':'Nieuwe werf',`<input type="hidden" id="fJobEditId" value="${esc(j?.id||'')}"><div class="form-grid">${field('Werfnaam *','fTitle','text',j?.title||'')}${select('Klant *','fClient',options(state.clients,'Selecteer klant',j?.clientId||context.clientId||''))}${field('Werfadres','fAddress','text',j?.address||'')}<label>Standaard bedrijfstak<select id="fJobBusinessUnit">${Object.entries(financeUnits).map(([k,l])=>`<option value="${k}" ${financeBusinessUnit(j)===k?'selected':''}>${esc(l)}</option>`).join('')}</select></label><label>Type werk<select id="fCategory">${['Tuinonderhoud','Tuinaanleg','Gazonrenovatie','Snoeiwerk','Boomverzorging','Beregening','Beplanting','Andere'].map(x=>`<option ${j?.category===x?'selected':''}>${x}</option>`).join('')}</select></label>${field('Startdatum','fStartDate','date',j?.startDate||'')}${field('Verwachte einddatum','fEndDate','date',j?.endDate||'')}${field('Budget excl. btw (€)','fBudget','number',j?.budget??0,'min="0" step="0.01"')}${field('Verantwoordelijke','fOwner','text',j?.owner||'')}${field('Werfreferentie','fReference','text',j?.reference||'')}<label>Status<select id="fStatus">${['Gepland','Bezig','On hold','Afgerond'].map(x=>`<option ${j?.status===x?'selected':''}>${x}</option>`).join('')}</select></label></div>${saveBtn('save-job')}`)}
 if(action==='entry'){
  entryEditorOrigin=page==='jobs'?{jobId:context.id||selectedJobId,tab:jobTab,partId:context.partId||selectedSectionId}:null;
  const edited=state.entries.find(e=>e.id===context.editId),jobId=edited?.jobId||context.id||'',partId=edited?.partId||context.partId||'',kind=canonicalKind(edited?.kind||context.kind||'hours');
  const machineId=edited?.machineId||'',machineOptions=[...state.machines].sort((a,b)=>String(a.name).localeCompare(String(b.name),'nl')).map(m=>({...m,name:m.name+' ('+(m.unit==='km'?'km':'u')+')'}));
  if(machineId&&!machineOptions.some(m=>m.id===machineId))machineOptions.push({id:machineId,name:'Eerder geregistreerde machine'});
  openModal(edited?'Werkbonregel bewerken':'Werkbonregel registreren',`<div class="form-grid">${select('Werf *','fJob',options(state.jobs,'Kies werf',jobId))}${select('Werfdeel (optioneel)','fPart',partOptions(jobId,partId))}${field('Datum *','fDate','date',edited?.date||today())}${financeLineUnitControl('fBusinessUnit',edited,state.jobs.find(j=>j.id===jobId))}${select('Soort registratie','fKind','<option value="hours">Werkuren</option><option value="machine">Machinegebruik (uren of km)</option><option value="materials">Materiaal / overige kosten</option><option value="plants">Plantgoed</option>')}${select('Machine *','fMachine',options(machineOptions,'Kies machine',machineId))}<input type="hidden" id="fMachineWorkUnit" value="${esc(edited?.machineUnit||'u')}">${select('Artikel uit prijslijst','fArticle',options(state.articles.map(a=>({...a,title:a.name})),'Eigen omschrijving',edited?.articleId||''))}${field('Omschrijving *','fTitle','text',edited?.title||'')}${field('Aantal / uren / km *','fQty','number',edited?.qty??1,'min="0.01" step="0.01"')}${field('Verkoopprijs per eenheid (€)','fPrice','number',edited?.price??(kind==='hours'?state.settings.hourlyRate:kind==='machine'?'':0),'min="0" step="0.01"')}${field('Directe kost per eenheid (€)','fCost','number',edited?.cost??(kind==='hours'?state.settings.internalCost:kind==='machine'?'':0),'min="0" step="0.01"')}${select('Medewerker (optioneel)','fWorker',entryEmployeeOptions(edited?.worker||''))}<label class="full billing-control">Komt deze regel op de factuur?<select id="fBilling"><option value="invoice">Ja — aan klant aanrekenen</option><option value="internal">Nee — alleen interne projectkost</option></select></label></div><div class="billing-preview" id="billingPreview" role="status" aria-live="polite"></div><input type="hidden" id="fEditId" value="${esc(edited?.id||'')}"><p class="small muted">Verkoop- en kostprijzen zijn excl. btw. Een interne kost telt mee in de nacalculatie maar verschijnt nooit in het factuurvoorstel. Regels in een conceptfactuur kun je nog wijzigen of verwijderen; het factuurbedrag wordt automatisch aangepast. Na aanbieding aan Dexxter blijft de regel beschermd.</p>${saveBtn('save-entry')}<div class="notice">Machineprijzen komen uit je machinekostprijsberekening, volgens het gekozen brandstoftarief. Prijzen op bestaande werkbonnen blijven behouden.</div>`);
  $('#fKind').value=kind;
  $('#fBilling').value=isBillable(edited)?'invoice':'internal';
  let previousKind=kind;
  const toggleMachineFields=()=>{const machine=$('#fKind').value==='machine';$('#fMachine').closest('label').classList.toggle('hidden',!machine);$('#fArticle').closest('label').classList.toggle('hidden',machine);$('#fMachine').disabled=!machine;$('#fArticle').disabled=machine;};
  toggleMachineFields();
  const refreshBilling=()=>{const invoiced=$('#fBilling').value==='invoice',q=Number($('#fQty').value)||0,sale=Number($('#fPrice').value)||0,cost=Number($('#fCost').value)||0,unitCost=cost;$('#billingPreview').innerHTML=`<div><small>Opbrengst voor project</small><strong>${fmt(invoiced?q*sale:0)}</strong></div><div><small>Directe projectkost</small><strong>${fmt(q*unitCost)}</strong></div><div><small>Voorlopige bijdrage</small><strong>${fmt((invoiced?q*sale:0)-q*unitCost)}</strong></div><p class="small">${invoiced?'Deze regel verschijnt op je factuurvoorstel.':'Deze regel blijft uitsluitend intern en wordt nooit op de factuur gezet.'}</p>`;};
  ['fBilling','fQty','fPrice','fCost','fKind'].forEach(id=>$('#'+id).addEventListener('input',refreshBilling));
  refreshBilling();
  $('#fJob').addEventListener('change',()=>{$('#fPart').innerHTML=partOptions($('#fJob').value);const el=$('#fBusinessUnit'),selected=el.value;el.innerHTML=financeEntryUnitOptions({businessUnit:selected},state.jobs.find(j=>j.id===$('#fJob').value));});
  $('#fArticle').addEventListener('change',()=>{const a=state.articles.find(x=>x.id===$('#fArticle').value);if(!a)return;$('#fKind').value=canonicalKind(a.kind)==='machine'?'materials':canonicalKind(a.kind);previousKind=$('#fKind').value;$('#fMachine').value='';toggleMachineFields();$('#fTitle').value=a.name;$('#fPrice').value=a.price;$('#fCost').value=a.cost;$('#fBilling').value=a.billableDefault===false?'internal':'invoice';refreshBilling();});
  $('#fMachine').addEventListener('change',()=>{const m=state.machines.find(x=>x.id===$('#fMachine').value);$('#fArticle').value='';$('#fTitle').value=m?.name||'';const rate=m?machineRate(m):null;$('#fMachineWorkUnit').value=rate?.unit||(m?.unit==='km'?'km':'u');$('#fPrice').value=rate?Math.round(rate.sale*100)/100:m?.hourlyRate??'';$('#fCost').value=rate?Math.round(rate.internal*100)/100:m?.hourlyCost??'';refreshBilling();});
  $('#fWorker').addEventListener('change',()=>{
   // For new hour entries, suggest the saved per-person cost.
   // Existing entries retain the historical cost until explicitly changed.
   if(!edited&&$('#fKind').value==='hours'){
    const worker=knownTeamMembers().find(n=>employeeKey(n)===employeeKey($('#fWorker').value));
    if(worker)$('#fCost').value=employeeHourlyCost(worker);
   }
   refreshBilling();
  });
  $('#fKind').addEventListener('change',()=>{const next=$('#fKind').value;
   if(next==='machine'&&previousKind!=='machine'){$('#fArticle').value='';$('#fMachine').value='';$('#fTitle').value='';$('#fPrice').value='';$('#fCost').value='';}
   else if(next!=='machine'&&previousKind==='machine'){$('#fMachine').value='';$('#fTitle').value='';$('#fPrice').value=next==='hours'?state.settings.hourlyRate:0;$('#fCost').value=next==='hours'?employeeHourlyCost($('#fWorker').value):0;}
   else if(next==='hours'&&Number($('#fCost').value)===0)$('#fCost').value=employeeHourlyCost($('#fWorker').value);
   previousKind=next;toggleMachineFields();refreshBilling();
  });
 }
 if(action==='article'){const a=state.articles.find(x=>x.id===context.id);openModal(a?'Artikel wijzigen':'Nieuw artikel',`<input type="hidden" id="fArticleId" value="${esc(a?.id||'')}"><div class="form-grid">${field('Artikelnaam *','fName','text',a?.name||'')}${select('Type','fKind','<option value="materials">Materiaal / machine</option><option value="plants">Plantgoed</option><option value="hours">Dienst / arbeid</option>')}${field('Eenheid (bv. stuk, zak, m², uur)','fUnit','text',a?.unit||'stuk')}${field('Verkoopprijs excl. btw (€)','fPrice','number',a?.price??0,'min="0" step="0.01"')}${field('Aankoopkost excl. btw (€)','fCost','number',a?.cost??0,'min="0" step="0.01"')}<label class="full">Standaard bij gebruik op een werkbon<select id="fArticleBilling"><option value="invoice">Op factuur</option><option value="internal">Alleen interne kost</option></select></label></div>${saveBtn('save-article')}`);$('#fKind').value=canonicalKind(a?.kind||'materials');$('#fArticleBilling').value=a?.billableDefault===false?'internal':'invoice';}
 if(action==='quote'){
  const quote=context.id?state.quotes.find(q=>q.id===context.id):null;
  const source=context.copyId?state.quotes.find(q=>q.id===context.copyId):null;
  if(context.id&&!quote)return notice('Offerte niet meer gevonden.',true);
  if(context.copyId&&!source)return notice('Oorspronkelijke offerte niet meer gevonden.',true);
  if(quote&&quote.status&&quote.status!=='concept')return notice('Een verzonden of aanvaarde offerte kun je alleen herzien als nieuw concept.',true);
  const draft=quote||source;
  openModal(quote?'Offerte wijzigen · '+quote.number:source?'Offerte herzien · '+source.number:'Nieuwe offerte',`
   <div class="quote-form">
    <input type="hidden" id="fQuoteEditId" value="${esc(quote?.id||'')}">
    <input type="hidden" id="fQuoteRevisionOf" value="${esc(source?.id||'')}">
    ${quote?`<p class="notice">Je bewerkt concept ${esc(quote.number)}. Het offertenummer blijft behouden.</p>`:''}
    ${source?`<p class="warning-box small"><strong>Nieuwe herziening van ${esc(source.number)}.</strong> Bij opslaan wordt een afzonderlijk concept met een nieuw offertenummer aangemaakt. De oorspronkelijke verzonden of aanvaarde offerte blijft ongewijzigd.</p>`:''}
    <div class="form-grid">
     ${select('Klant *','fClient',options(state.clients,'Kies klant',draft?.clientId||''))}
     ${field('Omschrijving *','fTitle','text',draft?.title||'')}
     ${field('Datum *','fDate','date',quote?.date||today())}
    </div>
    ${!quote?numberPreview('quotes'):''}<div class="quote-editor-head"><div><h3>Offertelijnen</h3><p class="small muted">Alle bedragen exclusief btw. Je kunt omschrijvingen, aantallen en prijzen aanpassen en regels toevoegen of verwijderen.</p></div>
     <button class="secondary tiny" data-action="add-line">+ Regel</button>
    </div>
    <div id="quoteLines" class="quote-lines-list"></div>
    <div class="quote-total-summary"><span>Totaal excl. btw</span><strong id="quoteLiveTotal">${fmt(0)}</strong></div>
    ${saveBtn('save-quote')}
   </div>`);
  for(const line of draft?.lines?.length?draft.lines:[{}])addLine(line);
  $('#quoteLines').addEventListener('input',updateQuoteTotals);if(!quote)attachNumberPreview('quotes');
  updateQuoteTotals();
 }
 if(action==='invoice'){const available=state.entries.filter(x=>!x.invoiced&&isBillable(x));let clients=[...new Set(available.map(x=>state.jobs.find(j=>j.id===x.jobId)?.clientId).filter(Boolean))].map(id=>state.clients.find(c=>c.id===id)).filter(Boolean);openModal('Factuurvoorstel uit werkbonnen',`<p class="muted small">Kies een klant. De app verzamelt uitsluitend nog niet gefactureerde werkbonregels waarvoor ‘Op factuur’ gekozen is. Interne kosten blijven in je projectnacalculatie.</p><div class="form-grid">${select('Klant *','fClient',options(clients,'Selecteer klant'))}${field('Datum *','fDate','date',today())}</div>${numberPreview('invoices')}<p class="warning-box small">Dit wordt alleen een concept. De definitieve btw-behandeling, factuurnummering en uitgifte beheer je in Dexxter.</p>${saveBtn('save-invoice')}`);attachNumberPreview('invoices')}
 if(action==='machine'){
  const m=state.machines.find(x=>x.id===context.id);
  openModal(m?'Machine en kostprijs wijzigen':'Nieuwe machine toevoegen',`<div class="machine-form"><input type="hidden" id="fMachineEditId" value="${esc(m?.id||'')}">
  <h3>Machinegegevens</h3><div class="form-grid">
  ${field('Machinenaam *','fName','text',m?.name||'')}
  ${field('Categorie / type','fType','text',m?.type||'')}
  <label>Rekeneenheid<select id="fMachineUnit"><option value="u">Per draaiuur</option><option value="km">Per kilometer</option></select></label>
  </div><h3>Kostprijsberekening</h3><div class="form-grid">
  <label>Financiering<select id="fFunding"><option value="purchase">Eigendom / afschrijving</option><option value="renting">Renting / operationele lease</option></select></label>
  ${field('Aankoopwaarde excl. btw (€)','fPurchasePrice','number',m?.purchasePrice??0,'min="0" step="0.01"')}
  ${field('Verwachte restwaarde (€)','fResidualValue','number',m?.residualValue??0,'min="0" step="0.01"')}
  ${field('Economische levensduur in jaren','fUsefulYears','number',m?.usefulYears??10,'min="0.1" step="0.5"')}
  ${field('Verwacht gebruik per jaar (u of km)','fAnnualUse','number',m?.annualUse??100,'min="1" step="1"')}
  ${field('Vaste jaarlasten excl. btw (€)','fFixedAnnual','number',m?.fixedAnnual??0,'min="0" step="1"')}
  ${field('Gemiddelde slijtage- en herstellingskost per uur of km (€)','fMaintenanceUnit','number',m?.maintenanceUnit??0,'min="0" step="0.01"')}
  <label>Brandstof<select id="fFuelType"><option value="diesel">Diesel</option><option value="benzine">Benzine</option><option value="geen">Geen brandstof</option></select></label>
  ${field('Verbruik (liter/uur of liter/100 km)','fFuelUse','number',m?.fuelUse??0,'min="0" step="0.1"')}
  ${field('Brandstofprijs excl. btw (€ / liter)','fFuelPrice','number',m?.fuelPrice??1.50,'min="0" step="0.01"')}
  <label class="full">Standaardtarief voor deze machine<select id="fFuelMode">
    <option value="include">Inclusief brandstof</option>
    <option value="exclude">Exclusief brandstof</option>
  </select></label>
  ${field('Jaarlijkse renting / lease (€)','fLeaseAnnual','number',m?.annualLease??0,'min="0" step="1"')}
  ${field('Gewenste brutomarge (%)','fMachineMargin','number',Math.round((m?.margin??0.30)*100),'min="0" max="90" step="1"')}
  </div>
  <div class="machine-form-preview" id="machineRatePreview">Vul de gegevens in om de prijs te berekenen.</div>
  <p class="small muted">Kies inclusief brandstof voor je volledige eigen machinekost, of exclusief wanneer brandstof afzonderlijk wordt aangerekend. Voeg brandstof niet nog eens toe aan een tarief dat ze al bevat. De tarieven zijn schattingen zonder bediener. Bij renting telt de jaarhuur in plaats van afschrijving en kapitaalkost.</p>
  ${saveBtn('save-machine')}</div>`);
  $('#fMachineUnit').value=m?.unit||'u';
  $('#fFuelType').value=m?.fuelType||'diesel';
  $('#fFunding').value=m?.funding||'purchase';
  $('#fFuelMode').value=m?.fuelMode==='exclude'?'exclude':'include';
  const refresh=()=>{
   const candidate={unit:val('fMachineUnit'),purchasePrice:num('fPurchasePrice'),residualValue:num('fResidualValue'),usefulYears:num('fUsefulYears'),annualUse:num('fAnnualUse'),fixedAnnual:num('fFixedAnnual'),maintenanceUnit:num('fMaintenanceUnit'),fuelType:val('fFuelType'),fuelUse:num('fFuelUse'),fuelPrice:num('fFuelPrice'),fuelMode:val('fFuelMode'),annualLease:num('fLeaseAnnual'),funding:val('fFunding'),margin:num('fMachineMargin')/100};
   const rate=machineRate(candidate),el=$('#machineRatePreview');
   if(el)el.innerHTML=rate?`<div class="machine-preview-choice"><b>Standaard: ${rate.includeFuel?'incl. brandstof':'excl. brandstof'}</b><span>Intern: ${fmt(rate.internal)}/${rate.unit} · Verkoop: ${fmt(rate.sale)}/${rate.unit}</span></div>
  <div><small>Inclusief brandstof</small><strong>Intern: ${fmt(rate.internalWithFuel)}/${rate.unit}</strong><strong>Verkoop: ${fmt(rate.saleWithFuel)}/${rate.unit}</strong></div>
  <div><small>Exclusief brandstof</small><strong>Intern: ${fmt(rate.internalExFuel)}/${rate.unit}</strong><strong>Verkoop: ${fmt(rate.saleExFuel)}/${rate.unit}</strong></div>`:'Controleer aankoopwaarde, restwaarde, levensduur en jaarlijks gebruik.';
  };
  document.querySelector('.machine-form')?.addEventListener('input',refresh);
  document.querySelector('.machine-form')?.addEventListener('change',refresh);
  refresh();
 }

}
function addLine(line={}){
 const root=$('#quoteLines');if(!root)return;
 const el=document.createElement('div');
 el.className='line-editor quote-line-row';
 el.innerHTML=`<label class="quote-line-description">Omschrijving
  <input class="line-desc" maxlength="400" value="${esc(line.title||'')}" placeholder="Werk of materiaal" autocomplete="off"></label>
  <label>Aantal
   <input class="line-qty" type="number" min="0.01" step="0.01" inputmode="decimal" value="${esc(line.qty??1)}"></label>
  <label>Prijs per eenheid (€)
   <input class="line-price" type="number" min="0" step="0.01" inputmode="decimal" value="${esc(line.price??0)}"></label>
  <div class="quote-line-total"><small>Subtotaal</small><strong class="quote-line-subtotal">${fmt(0)}</strong></div>
  <button type="button" class="danger tiny quote-line-remove" data-action="remove-line" title="Regel verwijderen" aria-label="Regel verwijderen">×</button>`;
 root.appendChild(el);
 updateQuoteTotals();
}
function updateQuoteTotals(){
 const box=$('#quoteLines'),totalEl=$('#quoteLiveTotal');if(!box||!totalEl)return;
 let total=0;
 for(const el of box.querySelectorAll('.line-editor')){
  const qty=Number(el.querySelector('.line-qty')?.value);
  const price=Number(el.querySelector('.line-price')?.value);
  const amount=Number.isFinite(qty)&&qty>0&&Number.isFinite(price)&&price>=0?Math.round(qty*price*100)/100:0;
  const subtotal=el.querySelector('.quote-line-subtotal');if(subtotal)subtotal.textContent=fmt(amount);
  total+=amount;
 }
 totalEl.textContent=fmt(Math.round(total*100)/100);
}
const need=(condition,msg)=>{if(!condition)throw Error(msg)};
async function submit(kind){try{let done=false;const values={};let feedback='';if(kind==='event'){need(val('fTitle'),'Vul het onderwerp in.');need(val('fDate'),'Kies een datum.');if(val('fStart')&&val('fEnd'))need(val('fStart')<val('fEnd'),'Het einduur moet later zijn dan het startuur.');const editId=val('fEventId');const entry={title:val('fTitle'),date:val('fDate'),start:val('fStart'),end:val('fEnd'),clientId:val('fClient'),jobId:val('fJob'),location:val('fLocation'),note:val('fNote'),plannedEmployees:agendaSelectedTeam('agendaEventChecklist')};done=await commit(s=>{if(editId){const old=s.events.find(e=>e.id===editId);if(!old)throw Error('Afspraak niet gevonden');Object.assign(old,entry)}else s.events.push({id:uid(),...entry,packing:[]})});if(done){cursor=entry.date;page='calendar'}}
 if(kind==='task'){need(val('fTitle')&&val('fDate'),'Vul een taak en deadline in.');const editId=val('fTaskId'),id=editId||uid(),item={title:val('fTitle'),date:val('fDate'),clientId:val('fClient'),jobId:val('fJob'),owner:val('fOwner'),priority:val('fPriority'),note:val('fNote')};done=await commit(s=>{if(editId){const t=s.tasks.find(x=>x.id===editId);if(!t)throw Error('Deadline niet gevonden');Object.assign(t,item)}else s.tasks.push({id,...item,done:false,stages:[],createdAt:new Date().toISOString()})});if(done){page='tasks';taskFilter='alles';setTimeout(()=>openTaskDetail(id),0)}}
 if(kind==='stage'){need(val('fStageTitle'),'Vul de omschrijving van de fase in.');const tid=val('stageTaskId'),sid=val('stageId');done=await commit(s=>{const st=s.tasks.find(x=>x.id===tid)?.stages?.find(x=>x.id===sid);if(!st)throw Error('Fase niet gevonden');Object.assign(st,{title:val('fStageTitle'),date:val('fStageDate'),note:val('fStageNote')})});if(done)setTimeout(()=>openTaskDetail(tid),0)}
 if(kind==='client'){need(val('fName'),'Vul een klantnaam in.');const editId=val('fClientEditId');const update={type:val('fClientType'),name:val('fName'),contactPerson:val('fContact'),vat:val('fVat').toUpperCase().replace(/\s/g,''),street:val('fStreet'),houseNumber:val('fHouse'),boxNumber:val('fBox'),postalCode:val('fPostal'),city:val('fCity'),country:val('fCountry'),phone:val('fPhone'),email:val('fEmail'),invoiceEmail:val('fInvoiceEmail'),paymentDays:val('fPaymentDays'),customerRef:val('fCustomerRef')};update.address=[update.street&&[update.street,update.houseNumber,update.boxNumber?('bus '+update.boxNumber):''].filter(Boolean).join(' '),[update.postalCode,update.city].filter(Boolean).join(' ')].filter(Boolean).join(', ')||(state.clients.find(x=>x.id===editId)?.address||'');const newId=editId||uid();done=await commit(s=>{if(editId){const c=s.clients.find(x=>x.id===editId);if(!c)throw Error('Klant niet gevonden');Object.assign(c,update)}else s.clients.push({id:newId,notes:'',...update})});if(done){selectedClientId=newId;clientTab='details';page='clients';notice('Klantfiche opgeslagen.')}}
 if(kind==='job'){need(val('fTitle')&&val('fClient'),'Vul de werfnaam in en kies een klant.');if(val('fStartDate')&&val('fEndDate'))need(val('fStartDate')<=val('fEndDate'),'Einddatum moet na de startdatum vallen.');const id=val('fJobEditId')||uid(),item={title:val('fTitle'),clientId:val('fClient'),address:val('fAddress'),category:val('fCategory'),businessUnit:financeClassificationValue(val('fJobBusinessUnit'))||'unassigned',startDate:val('fStartDate'),endDate:val('fEndDate'),budget:num('fBudget'),owner:val('fOwner'),reference:val('fReference'),status:val('fStatus')};done=await commit(s=>{const j=s.jobs.find(x=>x.id===id);if(j)Object.assign(j,item);else s.jobs.push({id,...item,notes:''})});if(done){selectedJobId=id;jobTab='overview';page='jobs'}}
 if(kind==='entry'){
  need(val('fJob')&&state.jobs.some(j=>j.id===val('fJob')),'Kies een bestaande werf.');
  need(val('fDate')&&val('fTitle')&&num('fQty')>0,'Vul datum, omschrijving en aantal in.');
  need(num('fPrice')>=0&&num('fCost')>=0,'Prijzen mogen niet negatief zijn.');
  const partId=val('fPart');need(!partId||state.jobs.find(j=>j.id===val('fJob'))?.parts?.some(p=>p.id===partId),'Het geselecteerde werfdeel hoort niet bij deze werf.');
  const entryKind=canonicalKind(val('fKind')),machineId=entryKind==='machine'?val('fMachine'):'';
  if(entryKind==='machine'){
   const previous=state.entries.find(e=>e.id===val('fEditId'));
   need(machineId&&(state.machines.some(m=>m.id===machineId)||previous?.machineId===machineId),'Kies een machine.');
   need(val('fCost')!==''&&Number.isFinite(Number(val('fCost'))),'Vul de directe kost per eenheid in.');
   need((val('fBilling')==='internal'&&val('fPrice')==='')||(val('fPrice')!==''&&Number.isFinite(Number(val('fPrice')))),'Vul de verkoopprijs per eenheid in.');
  }
  const machineUnit=entryKind==='machine'?(val('fMachineWorkUnit')==='km'?'km':'u'):'';
  const entry={jobId:val('fJob'),partId,date:val('fDate'),businessUnit:financeClassificationValue(val('fBusinessUnit')),kind:entryKind,machineId,machineUnit,articleId:entryKind==='machine'?'':val('fArticle'),title:val('fTitle'),qty:num('fQty'),price:num('fPrice'),cost:num('fCost'),worker:val('fWorker'),includeOnInvoice:val('fBilling')==='invoice'};
  const editId=val('fEditId');done=await commit(s=>{if(editId){const old=s.entries.find(x=>x.id===editId);if(!old)throw Error('Werkbonregel niet gevonden');const lock=entryLockReason(s,old);if(lock)throw Error(lock);const invoice=entryInvoice(s,old.id);Object.assign(old,entry);if(invoice){const currentJob=s.jobs.find(j=>j.id===old.jobId);if(!isBillable(old)||currentJob?.clientId!==invoice.clientId){invoice.entryIds=invoice.entryIds.filter(id=>id!==old.id);old.invoiced=false;}else old.invoiced=true;recalculateConcept(s,invoice)}}else s.entries.push({id:uid(),...entry,invoiced:false})});
  if(done){if(entryEditorOrigin?.jobId===entry.jobId){selectedJobId=entry.jobId;page='jobs';jobTab=entryEditorOrigin.tab||'work';if(entry.partId)selectedSectionId=entry.partId}else{openWorkJob=entry.jobId;page='entries'}entryEditorOrigin=null}
 }
 if(kind==='article'){need(val('fName'),'Vul een artikelnaam in.');const article={name:val('fName'),kind:canonicalKind(val('fKind')),unit:val('fUnit')||'stuk',price:num('fPrice'),cost:num('fCost'),billableDefault:val('fArticleBilling')==='invoice'},editId=val('fArticleId');done=await commit(s=>{if(editId){const a=s.articles.find(x=>x.id===editId);if(!a)throw Error('Artikel niet gevonden');Object.assign(a,article)}else{s.articles.push({id:uid(),...article})}});if(done){page='articles'}}
 if(kind==='quote'){
  const editId=val('fQuoteEditId'),revisionOf=val('fQuoteRevisionOf');
  const clientId=val('fClient'),title=val('fTitle'),date=val('fDate');
  need(state.clients.some(client=>client.id===clientId),'Kies een bestaande klant voor deze offerte.');
  need(title.length>=2&&title.length<=300,'Vul een offerteomschrijving in van 2 tot 300 tekens.');
  need(/^\d{4}-\d{2}-\d{2}$/.test(date)&&dateString(new Date(date+'T12:00:00'))===date,'Kies een geldige offertedatum.');
  need(!(editId&&revisionOf),'Een bestaande offerte en een nieuwe herziening kunnen niet tegelijk opgeslagen worden.');
  const rows=[...document.querySelectorAll('#quoteLines .line-editor')];
  need(rows.length>0,'Voeg minstens één offertelijn toe.');
  const lines=rows.map((row,index)=>{
   const title=row.querySelector('.line-desc')?.value.trim()||'';
   const qtyText=row.querySelector('.line-qty')?.value.trim()||'';
   const priceText=row.querySelector('.line-price')?.value.trim()||'';
   const qty=Number(qtyText),price=Number(priceText);
   const label='Regel '+(index+1)+': ';
   need(title.length>0&&title.length<=400,label+'vul een omschrijving in (max. 400 tekens).');
   need(qtyText!==''&&Number.isFinite(qty)&&qty>0&&qty<=1000000,label+'vul een geldig aantal groter dan nul in.');
   need(priceText!==''&&Number.isFinite(price)&&price>=0&&price<=10000000,label+'vul een geldige prijs in (nul is toegelaten).');
   need(Math.abs(price*100-Math.round(price*100))<1e-7,label+'gebruik maximaal 2 decimalen voor de eenheidsprijs.');
   return {title,qty,price:Math.round(price*100)/100};
  });
  const total=quoteTotal({lines});
  need(Number.isFinite(total)&&total>=0&&total<=1000000000,'Het totaalbedrag is ongeldig of te groot.');
  const update={clientId,title,date,lines,total};
  done=await commit(current=>{
   if(editId){
    const original=current.quotes.find(q=>q.id===editId);
    if(!original)throw Error('Offerte niet meer gevonden.');
    if(original.status&&original.status!=='concept')throw Error('Deze offerte is al verzonden of aanvaard. Maak een herziening in plaats van het origineel te wijzigen.');
    Object.assign(original,update,{updatedAt:new Date().toISOString()});
   }else{
    if(revisionOf&&!current.quotes.some(q=>q.id===revisionOf))throw Error('De oorspronkelijke offerte bestaat niet meer.');
    current.quotes.push({
     id:uid(),number:nextDocumentReference(current,'quotes',date,true),...update,status:'concept',
     ...(revisionOf?{revisionOf}:{}),createdAt:new Date().toISOString()
    });
   }
  });
  if(done){page='quotes';feedback=editId?'Offerte aangepast. De wijzigingen zijn opgeslagen.':revisionOf?'Nieuwe concept-herziening opgeslagen. De vorige offerte blijft behouden.':'Nieuwe offerte opgeslagen.';}
 }
 if(kind==='invoice'){const c=val('fClient'),date=val('fDate');need(c,'Selecteer een klant met open werkbonnen.');need(documentYear(date),'Kies een geldige datum.');const jobIds=new Set(state.jobs.filter(j=>j.clientId===c).map(j=>j.id));const rows=state.entries.filter(e=>jobIds.has(e.jobId)&&!e.invoiced&&isBillable(e));need(rows.length,'Geen factureerbare werkbonregels voor deze klant. Interne kosten worden niet opgenomen.');const newId=uid();done=await commit(s=>{s.invoices.push({id:newId,number:nextDocumentReference(s,'invoices',date,true),clientId:c,date,entryIds:rows.map(e=>e.id),total:rows.reduce((v,e)=>v+entryTotal(e),0),status:'concept'});s.entries.forEach(e=>{if(rows.some(r=>r.id===e.id))e.invoiced=true})})}
 if(kind==='machine'){
  need(val('fName'),'Vul een machinenaam in.');
  const editId=val('fMachineEditId'),data={
   name:val('fName'),type:val('fType'),unit:val('fMachineUnit'),
   purchasePrice:num('fPurchasePrice'),residualValue:num('fResidualValue'),usefulYears:num('fUsefulYears'),
   annualUse:num('fAnnualUse'),fixedAnnual:num('fFixedAnnual'),maintenanceUnit:num('fMaintenanceUnit'),
   fuelType:val('fFuelType'),fuelUse:num('fFuelUse'),fuelPrice:num('fFuelPrice'),fuelMode:val('fFuelMode'),
   funding:val('fFunding'),annualLease:num('fLeaseAnnual'),
   margin:num('fMachineMargin')/100,assumptions:false
  };
  need(['u','km'].includes(data.unit),'Kies een geldige eenheid.');
  need(['include','exclude'].includes(data.fuelMode),'Kies inclusief of exclusief brandstof.');
  need(data.annualUse>0&&data.fixedAnnual>=0&&data.maintenanceUnit>=0&&data.fuelUse>=0&&data.fuelPrice>=0,'Vul geldige jaarlijkse gebruiks- en kostencijfers in.');
  need(data.margin>=0&&data.margin<.95,'Brutomarge moet tussen 0 en 94% liggen.');
  if(data.funding==='renting')need(data.annualLease>0,'Vul de totale jaarlijkse renting-/leasekost in.');
  else need(data.purchasePrice>0&&data.residualValue>=0&&data.residualValue<=data.purchasePrice&&data.usefulYears>0,'Controleer aankoopprijs, restwaarde en economische levensduur.');
  need(machineRate(data),'De machineprijs kon niet worden berekend. Controleer je gegevens.');
  done=await commit(s=>{
   if(editId){const m=s.machines.find(x=>x.id===editId);if(!m)throw Error('Machine niet gevonden');Object.assign(m,data);}
   else s.machines.push({id:uid(),...data});
  });
 }

 if(done){closeModal();render();notice(feedback||'Opgeslagen'+(mode==='demo'?' in deze browser.': ' in de online database.'))}}
 catch(e){notice(e.message,true)}}
function printDoc(title,header,rows,total){let w=window.open('','_blank');if(!w){notice('Sta pop-ups toe voor het afdrukken.',true);return}let html=`<!doctype html><html lang="nl"><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font:13px Arial;color:#243b2c;padding:35px}h1{color:#184832}table{width:100%;border-collapse:collapse;margin:22px 0}th,td{border-bottom:1px solid #ddd;padding:10px;text-align:left}td:last-child,th:last-child{text-align:right}.foot{margin-top:30px;color:#777}</style></head><body><h1>SEMPER VIRIDI</h1><h2>${esc(title)}</h2>${header}<table><thead><tr><th>Omschrijving</th><th>Aantal</th><th>Prijs</th><th>Totaal</th></tr></thead><tbody>${rows.map(l=>`<tr><td>${esc(l.title)}</td><td>${esc(l.qty)}</td><td>${fmt(l.price)}</td><td>${fmt(l.qty*l.price)}</td></tr>`).join('')}</tbody></table><h3>Totaal excl. btw: ${fmt(total)}</h3><p class="foot">Conceptdocument · definitieve btw-behandeling en uitgifte controleren in Dexxter.</p></body></html>`;w.document.write(html);w.document.close();w.focus();setTimeout(()=>w.print(),350)}
function invoiceProposal(i){const c=state.clients.find(x=>x.id===i.clientId),rows=i.entryIds.map(id=>state.entries.find(e=>e.id===id)).filter(e=>e&&isBillable(e));return {id:i.id,ref:i.number,client:c?.name||'',address:c?.address||'',vat:c?.vat||'',date:i.date,note:'Concept voor controle in Dexxter',lines:rows.map(e=>({date:e.date,description:e.title+(canonicalKind(e.kind)==='machine'?(e.machineUnit==='km'?' (machine-km)':' (machine-uren)'):''),quantity:e.qty,unitPrice:e.price}))}}
async function sendInvoice(id){if(mode!=='online'){notice('Automatisch mailen vereist de geconfigureerde online server.',true);return}const i=state.invoices.find(x=>x.id===id);if(!i||i.status!=='concept'){notice('Dit voorstel kan niet opnieuw worden verzonden.',true);return}if(!i.entryIds?.length){notice('Dit concept bevat geen regels. Voeg eerst factureerbare werkbonnen toe of verwijder het lege concept.',true);return}if(!confirm(`Concept ${i.number} naar Dexxter aanbieden via info@semperviridi.be?\nControleer na verzending ook de Dexxter Inbox.`))return;try{const result=await api('/api/send-dexxter',{method:'POST',body:JSON.stringify(invoiceProposal(i))});await commit(s=>{const x=s.invoices.find(v=>v.id===id);if(x)x.status='accepted'});notice(result.message||'Microsoft Graph heeft verzending geaccepteerd. Controleer Dexxter.')}catch(e){notice(e.message,true)}}
async function portalLink(id){if(mode!=='online'){notice('Portaallinks vereisen een geconfigureerde online server.',true);return}try{const data=await api('/api/portal-links',{method:'POST',body:JSON.stringify({clientId:id})});openModal('Beveiligde klantlink',`<p>Deze link is 14 dagen geldig. Deel ze uitsluitend met ${esc(clientName(id))}.</p><label>Link<input id="portalResult" readonly value="${esc(data.url)}"></label><button class="primary" data-action="copy-portal">Kopieer link</button><p class="small muted">Wie de link bezit, kan het beperkte klantenoverzicht zien. Behandel de link vertrouwelijk.</p>`)}catch(e){notice(e.message,true)}}
async function showDispatches(){if(mode!=='online')return notice('Niet beschikbaar in demo.',true);try{const r=await api('/api/dispatches');$('#dispatchList').innerHTML=r.dispatches.map(d=>`<div class="list-row"><span>${esc(d.invoice_id)} · ${esc(d.status)}</span><span>${niceDate(d.created_at?.slice(0,10))}</span></div>`).join('')||'Geen verzendpogingen.'}catch(e){notice(e.message,true)}}
function downloadBackup(){const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),state},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='semper-viridi-backup-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
async function importBackup(file){try{const j=JSON.parse(await file.text());need(j.state&&Array.isArray(j.state.clients)&&Array.isArray(j.state.events),'Ongeldige Semper Viridi back-up.');if(!confirm('Dit vervangt alle huidige gegevens. Heb je eerst een back-up gemaakt?'))return;await commit(s=>{for(const k of Object.keys(initState()))s[k]=j.state[k]??initState()[k]});notice('Back-up geïmporteerd.')}catch(e){notice(e.message,true)}}
async function action(name,btn){const id=btn.dataset.id;
 if(name.startsWith('finance-'))return financeAction(name,btn);
 if(name.startsWith('nursery-'))return nurseryAction(name,btn);
 if(name==='mobile-menu'){toggleMobileMenu();return}
 if(name==='edit-machine'){makeForm('machine',{id});return}
 if(name==='delete-machine'){
  const machine=state.machines.find(m=>m.id===id);
  if(!machine)return notice('Machine niet gevonden.',true);
  if(state.entries.some(e=>e.machineId===id))return notice('Deze machine heeft gekoppelde werkbonnen. Verwijderen is geblokkeerd om je werfgegevens te beschermen.',true);
  const logs=state.machineLogs.filter(l=>l.machineId===id).length;
  if(!confirm('Machine “'+machine.name+'” definitief verwijderen?'+(logs?' Ook '+logs+' oude historische registraties worden verwijderd.':'')+' Dit kan niet worden teruggedraaid.'))return;
  const ok=await commit(s=>{
   if(s.entries.some(e=>e.machineId===id))throw Error('Machine is gekoppeld aan een werkbon.');
   s.machines=s.machines.filter(m=>m.id!==id);
   s.machineLogs=s.machineLogs.filter(l=>l.machineId!==id);
  });
  if(ok)notice('Machine verwijderd uit het machinepark.');return
 }

 if(name==='seed-machines'){
  const known=new Set(state.machines.map(m=>String(m.name||'').toLocaleLowerCase('nl-BE').replace(/[^a-z0-9]/g,'')));
  const additions=machineRatePresets.filter(m=>!known.has(m.name.toLocaleLowerCase('nl-BE').replace(/[^a-z0-9]/g,'')));
  if(!additions.length)return notice('Alle negen opgegeven machines staan al in je machinepark.');
  if(!confirm(additions.length+' machines toevoegen op basis van je opgegeven bedragen? De andere kosten en jaarlijkse gebruiksuren zijn voorlopige aannames. Bestaande machinefiches blijven ongewijzigd.'))return;
  const ok=await commit(s=>{
   const existing=new Set(s.machines.map(m=>String(m.name||'').toLocaleLowerCase('nl-BE').replace(/[^a-z0-9]/g,'')));
   for(const preset of machineRatePresets){const key=preset.name.toLocaleLowerCase('nl-BE').replace(/[^a-z0-9]/g,'');if(!existing.has(key)){s.machines.push({id:uid(),...preset});existing.add(key)}}
  });
  if(ok)notice(additions.length+' machinefiches toegevoegd. Controleer per machine de jaarlijkse uren/km en de echte kosten.');
  return
 }

 if(name==='job-prep'){openJobPrep(id,btn.dataset.event||'');return}
 if(name==='prep-open-job'){closeModal();selectedJobId=id;selectedSectionId=null;jobTab='parts';page='jobs';render();if(window.innerWidth<=980)window.scrollTo(0,0);return}
 if(name==='prep-day-close'){openDayClose(id,btn.dataset.date||today());return}
 if(name==='prep-work-entry'){makeForm('entry',{id});return}
 if(name==='prep-toggle'){
  const source=btn.dataset.source,partId=btn.dataset.part,itemId=btn.dataset.item;
  await commit(s=>{
   const job=s.jobs.find(j=>j.id===id);if(!job)throw Error('Werf niet gevonden.');
   const list=source==='part'?job.parts?.find(p=>p.id===partId)?.packing:source==='job'?job.packing:null;
   if(!Array.isArray(list))throw Error('De materiaallijst bestaat niet meer.');
   const item=list.find(x=>x.id===itemId);if(!item)throw Error('Dit materiaal bestaat niet meer.');
   item.done=!item.done;
  });
  refreshPrepView(btn);return
 }
 if(name==='prep-add'){
  const title=val('prepNewItem');if(!title||title.length>120)return notice('Vul materiaal in (maximaal 120 tekens).',true);
  const added=await commit(s=>{
   const job=s.jobs.find(j=>j.id===id);if(!job)throw Error('Werf niet gevonden.');
   job.packing??=[];
   if(job.packing.some(x=>x.title.trim().toLocaleLowerCase('nl-BE')===title.toLocaleLowerCase('nl-BE')))throw Error('Dit materiaal staat al op de algemene werflijst.');
   job.packing.push({id:uid(),title,done:false});
  });
  if(added){refreshPrepView(btn);notice('Materiaal toegevoegd aan de werflijst.')}return
 }
 if(name==='prep-add-pack'){
  const pack=materialPacks().find(x=>x.id===val('prepPackSelect'));
  if(!pack)return notice('Kies eerst een bestaand materiaalpakket.',true);
  let added=0;
  const ok=await commit(s=>{
   const job=s.jobs.find(j=>j.id===id);if(!job)throw Error('Werf niet gevonden.');
   job.packing??=[];
   const existing=new Set([...job.packing,...(job.parts||[]).flatMap(p=>p.packing||[])].map(x=>x.title.trim().toLocaleLowerCase('nl-BE')));
   for(const name of pack.items){const title=String(name).trim(),key=title.toLocaleLowerCase('nl-BE');if(title&&!existing.has(key)){job.packing.push({id:uid(),title,done:false});existing.add(key);added++}}
  });
  if(ok){refreshPrepView(btn);notice(added?added+' materialen toegevoegd.':'Alle materialen staan al op je werflijst.')}return
 }
 if(name==='prep-reset'){
  if(!confirm('Nieuwe laadronde starten? Alle afgevinkte materialen op deze werf worden opnieuw niet-afgevinkt. De lijst zelf blijft bewaard.'))return;
  const ok=await commit(s=>{
   const job=s.jobs.find(j=>j.id===id);if(!job)throw Error('Werf niet gevonden.');
   for(const item of job.packing||[])item.done=false;
   for(const part of job.parts||[])for(const item of part.packing||[])item.done=false;
   const evt=s.events.find(e=>e.id===btn.dataset.event&&e.jobId===id);
   if(evt)for(const item of evt.packing||[])item.done=false;
  });
  if(ok){refreshPrepView(btn);notice('Nieuwe laadronde gestart. De checklist is terug leeg.')}return
 }
 if(name==='prep-copy'){
  const job=state.jobs.find(j=>j.id===id);if(!job)return;
  const groups=[['Algemeen',job.packing||[]],...(job.parts||[]).filter(p=>(p.packing||[]).length).map(p=>[p.name,p.packing])];
  const event=state.events.find(e=>e.id===btn.dataset.event&&e.jobId===id);if(event&&(event.packing||[]).length)groups.push(['Extra voor afspraak',event.packing]);
  const lines=[job.title,job.address||'',event?'Afspraak: '+niceDate(event.date):'',
   ...groups.flatMap(([label,items])=>['',label,...items.map(x=>`${x.done?'☑':'☐'} ${x.title}`)])].filter(Boolean).join('\n');
  try{await navigator.clipboard.writeText(lines);notice('Meeneemlijst gekopieerd.')}
  catch(e){openModal('Kopieer meeneemlijst',`<textarea rows="14" readonly>${esc(lines)}</textarea>`)}
  return
 }


 if(name==='team-manage'){openTeamManager();return}
 if(name==='team-add'){
  const added=await saveNewEmployee(val('teamNewName'),val('teamNewHourlyCost'));
  if(added){openTeamManager();notice(added+' toegevoegd aan de medewerkerslijst.')}
  return
 }
 if(name==='day-add-employee'){
  const added=await saveNewEmployee(val('dayNewEmployeeName'),val('dayNewEmployeeHourlyCost'));
  if(added){
   refreshDayEmployeeOptions(added);
   const input=$('#dayNewEmployeeName');if(input)input.value='';
   updateDayHoursTotal();
   notice(added+' opgeslagen en geselecteerd.');
  }
  return
 }
 if(name==='team-edit'){openTeamRename(btn.dataset.name||'');return}
 if(name==='team-save-rename'){
  const old=knownTeamMembers().find(n=>employeeKey(n)===employeeKey(val('teamOldName')));
  const name=cleanEmployeeName(val('teamRenameName'));
  if(!old)return notice('Oorspronkelijke medewerker niet meer gevonden.',true);
  let cost;
  try{cost=employeeCostFromInput(val('teamRenameHourlyCost'))}catch(e){return notice(e.message,true)}
  const error=employeeNameError(name);
  if(error)return notice(error,true);
  if(employeeKey(name)!==employeeKey(old)&&knownTeamMembers().some(n=>employeeKey(n)===employeeKey(name)))return notice('Een andere medewerker heeft deze naam al.',true);
  const saved=await commit(s=>{
   const index=s.settings.teamMembers?.findIndex(n=>employeeKey(n)===employeeKey(old))??-1;
   if(index<0)throw Error('Medewerker niet gevonden.');
   if(s.settings.teamMembers.some((n,i)=>i!==index&&employeeKey(n)===employeeKey(name)))throw Error('Deze naam bestaat al.');
   s.settings.teamMembers[index]=name;
   s.settings.employeeHourlyCosts??={};
   delete s.settings.employeeHourlyCosts[employeeKey(old)];
   s.settings.employeeHourlyCosts[employeeKey(name)]=cost;
   for(const entry of s.entries||[])if(canonicalKind(entry.kind)==='hours'&&employeeKey(entry.worker)===employeeKey(old))entry.worker=name;
   const rename=names=>agendaNames(names).map(n=>employeeKey(n)===employeeKey(old)?name:n);
   for(const e of s.events||[])if(Array.isArray(e.plannedEmployees))e.plannedEmployees=agendaNames(rename(e.plannedEmployees));
   for(const [date,names] of Object.entries(s.settings.agendaDayTeams||{}))s.settings.agendaDayTeams[date]=agendaNames(rename(names));
  });
  if(saved){
   if(hoursWorkerKey===employeeKey(old))hoursWorkerKey=employeeKey(name);
   openTeamManager();notice('Naam aangepast; bestaande uren zijn behouden onder de nieuwe naam.');
  }
  return
 }
 if(name==='team-remove'){
  const person=knownTeamMembers().find(n=>employeeKey(n)===employeeKey(btn.dataset.name));
  if(!person)return notice('Medewerker niet meer gevonden.',true);
  if(!confirm('Medewerker “'+person+'” uit de keuzelijst verwijderen? Eerder geregistreerde uren blijven behouden.'))return;
  const saved=await commit(s=>{
   s.settings.teamMembers=(s.settings.teamMembers||[]).filter(n=>employeeKey(n)!==employeeKey(person));
   if(s.settings.employeeHourlyCosts)delete s.settings.employeeHourlyCosts[employeeKey(person)];
  });
  if(saved){openTeamManager();notice('Medewerker uit de keuzelijst verwijderd. Bestaande uren blijven behouden.')}
  return
 }
 if(name==='team-assign-legacy'){
  const person=knownTeamMembers().find(n=>employeeKey(n)===employeeKey(val('teamLegacyTarget')));
  if(!person)return notice('Kies eerst de medewerker aan wie de oude uren toebehoren.',true);
  const previous=teamLegacyHours();
  if(!previous.length)return notice('Er zijn geen oude uren meer om toe te wijzen.',true);
  if(!confirm(previous.length+' oude urenregistraties aan “'+person+'” toewijzen? Dit wijzigt de persoonsnaam op die bestaande urenregels, niet de uren of bedragen.'))return;
  const saved=await commit(s=>{
   for(const entry of s.entries||[])if(canonicalKind(entry.kind)==='hours'&&employeeKey(entry.worker)==='ikzelf')entry.worker=person;
   if(Array.isArray(s.settings.teamMembers))s.settings.teamMembers=s.settings.teamMembers.filter(n=>employeeKey(n)!=='ikzelf');
  });
  if(saved){hoursWorkerKey=employeeKey(person);openTeamManager();notice(previous.length+' oude urenregistraties toegewezen aan '+person+'.')}
  return
 }

 if(name==='day-close'){openDayClose();return}
 if(name==='add-day-person'){$('#dayPersonRows')?.insertAdjacentHTML('beforeend',dayPersonRow());return}
 if(name==='remove-day-person'){btn.closest('.day-person-row')?.remove();updateDayHoursTotal();return}
 if(name==='save-day-close'){await saveDayClose();return}
 if(name==='hours-month-nav'){
  const shift=Number(btn.dataset.shift);
  if(![-1,1].includes(shift))return;
  hoursMonth=hoursMonthShift(hoursMonth,shift);hoursWorkerKey=null;page='hours';render();return
 }
 if(name==='hours-current-month'){hoursMonth=today().slice(0,7);hoursWorkerKey=null;page='hours';render();return}
 if(name==='hours-worker'){
  const key=btn.dataset.worker;
  if(!hoursMonthlyData(hoursMonth).people.some(person=>person.key===key))return;
  hoursWorkerKey=hoursWorkerKey===key?null:key;page='hours';render();return
 }
 if(name==='hours-open-job'){
  if(!state.jobs.some(job=>job.id===id))return notice('Werf niet meer gevonden.',true);
  selectedJobId=id;jobTab='work';page='jobs';render();
  if(window.innerWidth<=980)window.scrollTo(0,0);return
 }
 if(name==='close-mobile-menu'){closeMobileMenu();return}
 if(name==='open-client'){selectedClientId=id;clientTab='details';clientSearch='';page='clients';render();return}
 if(name==='edit-client'){makeForm('client',{id});return}
 if(name==='client-tab'){clientTab=btn.dataset.tab;render();return}
 if(name==='client-filter'){clientTypeFilter=btn.dataset.filter;render();return}
 if(name==='save-client-notes'){const value=val('clientNotes');const ok=await commit(s=>{const c=s.clients.find(c=>c.id===id);if(!c)throw Error('Klant niet gevonden');c.notes=value});if(ok)notice('Klantnotities opgeslagen.');return}
 if(name==='client-to-job'){makeForm('job');$('#fClient').value=id;return}
 if(name==='client-open-job'){selectedJobId=id;jobTab='overview';page='jobs';render();return}
 if(name==='client-to-event'){makeForm('quick');$('#fClient').value=id;return}
 if(name==='open-job'){selectedJobId=id;jobTab='overview';render();return}
 if(name==='job-filter'){jobFilter=btn.dataset.filter;render();return}
 if(name==='job-tab'){jobTab=btn.dataset.tab;render();return}
 if(name==='edit-job'){makeForm('job',{editId:id});return}
 if(name==='open-job-client'){selectedClientId=id;clientTab='details';page='clients';render();return}
 if(name==='job-event'){const j=state.jobs.find(x=>x.id===id);makeForm('quick');$('#fJob').value=id;$('#fClient').value=j?.clientId||'';$('#fLocation').value=j?.address||'';return}
 if(name==='job-task'){const j=state.jobs.find(x=>x.id===id);makeForm('task');$('#fJob').value=id;$('#fClient').value=j?.clientId||'';return}
 if(name==='save-job-notes'){const value=val('jobNotes');if(await commit(s=>{const j=s.jobs.find(x=>x.id===id);if(!j)throw Error('Werf niet gevonden');j.notes=value}))notice('Werfnotities opgeslagen.');return}


 if(name==='add-part'){partModal(id);return}
 if(name==='confirm-part'){const jobId=$('#modalBody').dataset.jobId,partName=val('newPartName');if(!partName)return notice('Vul de naam van het werfdeel in.',true);const partId=uid();if(await commit(s=>{const j=s.jobs.find(x=>x.id===jobId);if(!j)throw Error('Werf niet gevonden');(j.parts??=[]).push({id:partId,name:partName,status:'Nog te starten',notes:'',packing:[]})})){selectedSectionId=partId;jobTab='parts';closeModal();render();notice('Werfdeel toegevoegd.')}return}
 if(name==='open-part'){selectedSectionId=selectedSectionId===btn.dataset.item?null:btn.dataset.item;render();return}
 if(name==='save-part'){const nameText=val('partName'),status=val('partStatus'),notes=val('partNotes');if(!nameText)return notice('Een werfdeel heeft een naam nodig.',true);if(await commit(s=>{const p=s.jobs.find(x=>x.id===id)?.parts?.find(x=>x.id===btn.dataset.item);if(!p)throw Error('Werfdeel niet gevonden');Object.assign(p,{name:nameText,status,notes})}))notice('Werfdeel opgeslagen.');return}
 if(name==='delete-part'){if(state.entries.some(e=>e.jobId===id&&e.partId===btn.dataset.item)){notice('Dit werfdeel bevat werkbonnen. Verplaats of verwijder die regels eerst.',true);return}if(!confirm('Dit werfdeel met zijn meeneemlijst verwijderen?'))return;const ok=await commit(s=>{const j=s.jobs.find(x=>x.id===id);j.parts=(j.parts||[]).filter(p=>p.id!==btn.dataset.item)});if(ok){selectedSectionId=null;notice('Werfdeel verwijderd.')}return}
 if(name==='apply-pack'){const packId=val('partPackSelect'),pack=materialPacks().find(x=>x.id===packId);if(!pack)return notice('Kies een pakket.',true);if(await commit(s=>{const p=s.jobs.find(x=>x.id===id)?.parts?.find(x=>x.id===btn.dataset.item);if(!p)throw Error('Werfdeel niet gevonden');p.packing??=[];const existing=new Set(p.packing.map(x=>x.title.trim().toLowerCase()));for(const title of pack.items){if(!existing.has(title.trim().toLowerCase())){p.packing.push({id:uid(),title,done:false});existing.add(title.trim().toLowerCase())}}}))notice('Materiaalpakket aan dit werfdeel toegevoegd.');return}
 if(name==='add-part-item'){const title=val('partNewItem');if(!title)return notice('Vul eerst het materiaal in.',true);if(await commit(s=>{const p=s.jobs.find(x=>x.id===id)?.parts?.find(x=>x.id===btn.dataset.item);if(!p)throw Error('Werfdeel niet gevonden');(p.packing??=[]).push({id:uid(),title,done:false})}))notice('Materiaal toegevoegd.');return}
 if(name==='toggle-part-item'){await commit(s=>{const x=s.jobs.find(j=>j.id===id)?.parts?.find(p=>p.id===btn.dataset.item)?.packing?.find(x=>x.id===btn.dataset.packitem);if(!x)throw Error('Materiaal niet gevonden');x.done=!x.done});return}
 if(name==='remove-part-item'){await commit(s=>{const p=s.jobs.find(j=>j.id===id)?.parts?.find(p=>p.id===btn.dataset.item);if(!p)throw Error('Werfdeel niet gevonden');p.packing=(p.packing||[]).filter(x=>x.id!==btn.dataset.packitem)});return}
 if(name==='reset-part-items'){if(!confirm('Alle materialen in deze lijst opnieuw als niet meegenomen markeren?'))return;await commit(s=>{const p=s.jobs.find(j=>j.id===id)?.parts?.find(p=>p.id===btn.dataset.item);if(p)(p.packing||[]).forEach(x=>x.done=false)});return}
 if(name==='copy-part-list'){const p=state.jobs.find(j=>j.id===id)?.parts?.find(p=>p.id===btn.dataset.item);if(!p)return;const lines=`${jobName(id)} — ${p.name}\n`+(p.packing||[]).map(x=>`${x.done?'[x]':'[ ]'} ${x.title}`).join('\n');try{await navigator.clipboard.writeText(lines);notice('Meeneemlijst gekopieerd.')}catch(e){openModal('Kopieer meeneemlijst',`<textarea rows="12" readonly>${esc(lines)}</textarea>`)}return}
 if(name==='manage-packs'){packsModal();return}
 if(name==='confirm-pack'){const name=val('packName'),items=val('packItems').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!name||!items.length)return notice('Geef het pakket een naam en minstens één materiaal.',true);if(await commit(s=>{s.settings.materialPacks??=[];s.settings.materialPacks.push({id:uid(),name,items})})){packsModal();notice('Eigen pakket opgeslagen.')}return}
 if(name==='remove-custom-pack'){if(!confirm('Dit eigen pakket verwijderen? Reeds toegevoegde meeneemlijsten blijven behouden.'))return;if(await commit(s=>{s.settings.materialPacks=(s.settings.materialPacks||[]).filter(x=>x.id!==id)}))packsModal();return}
 if(name==='machine-entry'){makeForm('entry',{id,partId:btn.dataset.item,kind:'machine'});return}
 if(['quick','task','client','job','entry','article','quote','invoice','machine'].includes(name)){makeForm(name,{date:btn.dataset.date,time:btn.dataset.time,id});return}
 if(name==='task-filter'){taskFilter=btn.dataset.filter;render();return}
 if(name==='edit-task'){makeForm('task',{editId:id});return}
 if(name==='edit-stage'){openStageEditor(id,btn.dataset.item);return}
 if(name==='add-stage'){const title=val('stageNew');if(!title)return notice('Geef de fase een naam.',true);const ok=await commit(s=>{const t=s.tasks.find(x=>x.id===id);if(!t)throw Error('Deadline niet gevonden');(t.stages??=[]).push({id:uid(),title,date:'',note:'',done:false})});if(ok)openTaskDetail(id);return}
 if(name==='stage-template'){const templates={werf:['Klantwensen en opmeting','Offerte en akkoord','Materialen en plantgoed bestellen','Werf voorbereiden','Uitvoering','Controle en oplevering','Facturatie en nazorg'],offerte:['Plaatsbezoek','Opmetingen en hoeveelheden','Kostprijs berekenen','Offerte opstellen','Controle en versturen','Klant opvolgen'],inkoop:['Benodigdheden inventariseren','Offertes opvragen','Leverancier kiezen','Bestelling plaatsen','Levering controleren','Factuur verwerken']};const lines=templates[btn.dataset.template]||[];const ok=await commit(s=>{const t=s.tasks.find(x=>x.id===id);if(!t)throw Error('Deadline niet gevonden');t.stages??=[];for(const title of lines){if(!t.stages.some(st=>st.title.toLowerCase()===title.toLowerCase()))t.stages.push({id:uid(),title,date:'',note:'',done:false})}});if(ok)openTaskDetail(id);return}
 if(name==='toggle-stage'){const ok=await commit(s=>{const t=s.tasks.find(x=>x.id===id);const st=(t?.stages||[]).find(x=>x.id===btn.dataset.item);if(!st)throw Error('Fase niet gevonden');st.done=!st.done;st.doneAt=st.done?new Date().toISOString():null;if(t.done&&!st.done)t.done=false});if(ok)openTaskDetail(id);return}
 if(name==='delete-stage'){if(!confirm('Deze fase verwijderen?'))return;const ok=await commit(s=>{const t=s.tasks.find(x=>x.id===id);if(!t)throw Error('Deadline niet gevonden');t.stages=(t.stages||[]).filter(x=>x.id!==btn.dataset.item)});if(ok)openTaskDetail(id);return}
 if(name==='save-task-notes'){const note=val('taskNotes');const ok=await commit(s=>{const t=s.tasks.find(x=>x.id===id);if(!t)throw Error('Deadline niet gevonden');t.note=note});if(ok){openTaskDetail(id);notice('Notities opgeslagen.')}return}
 if(name==='complete-task'){const t=state.tasks.find(x=>x.id===id);if(!t)return;const remaining=(t.stages||[]).filter(x=>!x.done).length;if(!t.done&&remaining&&!confirm(`Er staan nog ${remaining} open fases. Toch de deadline afsluiten?`))return;const ok=await commit(s=>{const task=s.tasks.find(x=>x.id===id);task.done=!task.done;task.completedAt=task.done?new Date().toISOString():null});if(ok)openTaskDetail(id);return}
 if(name==='delete-task'){if(!confirm('Deze deadline met alle fases verwijderen?'))return;const ok=await commit(s=>{s.tasks=s.tasks.filter(x=>x.id!==id)});if(ok)closeModal();return}
 if(name==='open-event'){openEventDetail(id);return}
 if(name==='open-task'){page='tasks';render();openTaskDetail(id);return}
 if(name==='edit-event'){makeForm('quick',{editId:id});return}
 if(name==='event-to-entry'){const event=state.events.find(e=>e.id===id);if(event?.jobId){makeForm('entry',{id:event.jobId});$('#fDate').value=event.date}return}
 if(name==='delete-event'){if(!confirm('Afspraak definitief verwijderen?'))return;const ok=await commit(s=>{s.events=s.events.filter(e=>e.id!==id)});if(ok)closeModal();return}
 if(name==='save-event-notes'){const note=val('detailNotes');const ok=await commit(s=>{const event=s.events.find(e=>e.id===id);if(event)event.note=note});if(ok){openEventDetail(id);notice('Notities bewaard.')}return}
 if(name==='add-packing'){const title=val('packingNew');if(!title)return notice('Vul eerst het materiaal in.',true);const ok=await commit(s=>{const event=s.events.find(e=>e.id===id);if(!event)throw Error('Afspraak niet gevonden');(event.packing??=[]).push({id:uid(),title,done:false})});if(ok){openEventDetail(id);notice('Toegevoegd aan de meeneemlijst.')}return}
 if(name==='toggle-packing'){const ok=await commit(s=>{const event=s.events.find(e=>e.id===id);const item=(event?.packing||[]).find(x=>x.id===btn.dataset.item);if(!item)throw Error('Materiaal niet gevonden');item.done=!item.done});if(ok){const evt=state.events.find(e=>e.id===id);if(btn.dataset.return==='prep'&&evt?.jobId)openJobPrep(evt.jobId,id);else openEventDetail(id)}return}
 if(name==='delete-packing'){const ok=await commit(s=>{const event=s.events.find(e=>e.id===id);if(!event)throw Error('Afspraak niet gevonden');event.packing=(event.packing||[]).filter(x=>x.id!==btn.dataset.item)});if(ok)openEventDetail(id);return}
 if(name==='packing-template'){const template=['Werkhandschoenen','Meetlint','EHBO-set','Veiligheidsbril','Afvalzakken'];const ok=await commit(s=>{const event=s.events.find(e=>e.id===id);if(!event)throw Error('Afspraak niet gevonden');event.packing??=[];for(const title of template){if(!event.packing.some(x=>x.title.toLowerCase()===title.toLowerCase()))event.packing.push({id:uid(),title,done:false})}});if(ok)openEventDetail(id);return}
 if(name==='toggle-job'){openWorkJob=openWorkJob===id?null:id;render();return}
 if(name==='open-job-from-work'){selectedJobId=id;jobTab='work';page='jobs';render();return}
 if(name==='part-entry'){makeForm('entry',{id,partId:btn.dataset.item});return}

 if(name==='show-articles'){page='articles';render();return}
 if(name==='edit-article'){makeForm('article',{id});return}
 if(name==='edit-entry'){const entry=state.entries.find(e=>e.id===id);if(!entry)return notice('Werkbonregel niet gevonden.',true);const lock=entryLockReason(state,entry);if(lock)return notice(lock,true);makeForm('entry',{editId:id});return}
 if(name.startsWith('save-')){await submit(name.slice(5));return}
 if(name==='close-modal'){closeModal();return}
 if(name==='agenda-day-team'){openAgendaDayTeam(btn.dataset.date);return}
 if(name==='agenda-save-day-team'){
  const date=val('agendaTeamDate');if(!financeValidDate(date))return notice('Ongeldige datum.',true);
  const names=agendaSelectedTeam('agendaDayChecklist');
  const ok=await commit(s=>{s.settings.agendaDayTeams??={};if(names.length)s.settings.agendaDayTeams[date]=names;else delete s.settings.agendaDayTeams[date];});
  if(ok){closeModal();notice('Dagplanning medewerkers opgeslagen.');}return;
 }
 if(name==='calendar-cell'){makeForm('quick',{date:btn.dataset.date,time:btn.dataset.time});return}
 if(name==='cal-week'||name==='cal-month'){view=name.slice(4);render();return}
 if(name==='cal-today'){cursor=today();render();return}
 if(name==='cal-next'||name==='cal-prev'){const step=name==='cal-next'?1:-1;cursor=view==='week'?nextDate(cursor,7*step):(()=>{let d=new Date(cursor+'T12:00:00');d.setDate(1);d.setMonth(d.getMonth()+step);return dateString(d)})();render();return}
 if(name==='add-line'){addLine();$('#quoteLines .line-editor:last-child .line-desc')?.focus();return}
 if(name==='remove-line'){btn.closest('.line-editor')?.remove();updateQuoteTotals();return}
 if(name==='done-task'){openTaskDetail(id);return}
 if(name==='delete'){const type=btn.dataset.type;if(type==='clients'&&(state.jobs.some(x=>x.clientId===id)||state.quotes.some(x=>x.clientId===id)||state.invoices.some(x=>x.clientId===id)||state.events.some(x=>x.clientId===id))){notice('Deze klant heeft gekoppelde dossiers. Verwijderen is geblokkeerd om gegevensverlies te voorkomen.',true);return}if(type==='jobs'&&(state.entries.some(x=>x.jobId===id)||state.events.some(x=>x.jobId===id)||state.tasks.some(x=>x.jobId===id))){notice('Deze werf heeft werkbonnen of afspraken. Verwijderen is geblokkeerd.',true);return}if(type==='entries'){
  const entry=state.entries.find(e=>e.id===id);
  if(!entry)return notice('Werkbonregel niet gevonden.',true);
  const lock=entryLockReason(state,entry);if(lock)return notice(lock,true);
  const invoice=entryInvoice(state,id);
  const warning=invoice?`Deze werkbonregel staat in concept ${invoice.number}. De regel wordt ook uit het concept verwijderd en het bedrag wordt opnieuw berekend. Doorgaan?`:'Deze werkbonregel definitief verwijderen?';
  if(!confirm(warning))return;
  const ok=await commit(s=>{const linked=entryInvoice(s,id);s.entries=s.entries.filter(x=>x.id!==id);if(linked){linked.entryIds=linked.entryIds.filter(x=>x!==id);recalculateConcept(s,linked)}});
  if(ok)notice(invoice?'Regel verwijderd; conceptfactuur bijgewerkt.':'Werkbonregel verwijderd.');return;
 }
 if(!confirm('Dit item verwijderen?'))return;await commit(s=>{s[type]=s[type].filter(x=>x.id!==id)});return}
 if(name==='job-status'){await commit(s=>{const j=s.jobs.find(x=>x.id===id);j.status=j.status==='Gepland'?'Bezig':j.status==='Bezig'?'Afgerond':'Gepland'});return}
 if(name==='quote-status'){
  const quote=state.quotes.find(q=>q.id===id);
  if(!quote)return notice('Offerte niet gevonden.',true);
  if(quote.status==='accepted')return notice('Een aanvaarde offerte blijft bewaard. Gebruik Herzien voor een nieuw voorstel.',true);
  const next=quote.status==='sent'?'accepted':'sent';
  const ok=await commit(s=>{
   const draft=s.quotes.find(q=>q.id===id);if(!draft)throw Error('Offerte niet gevonden.');
   if(draft.status==='accepted')throw Error('Aanvaarde offertes kunnen niet opnieuw concept worden.');
   draft.status=next;
  });
  if(ok)notice(next==='sent'?'Offerte als verzonden gemarkeerd.':'Offerte als aanvaard gemarkeerd.');
  return
}
 if(name==='edit-quote'){makeForm('quote',{id});return}
 if(name==='revise-quote'){
  const source=state.quotes.find(q=>q.id===id);
  if(!source)return notice('Offerte niet gevonden.',true);
  if(source.status==='concept'||!source.status){makeForm('quote',{id});return}
  const draft=state.quotes.find(q=>q.revisionOf===id&&(!q.status||q.status==='concept'));
  if(draft){makeForm('quote',{id:draft.id});notice('Bestaande concept-herziening geopend.');}
  else makeForm('quote',{copyId:id});
  return
 }
 if(name==='quote-job'){let q=state.quotes.find(x=>x.id===id);if(!q)return;const newId=uid();const ok=await commit(s=>{s.jobs.push({id:newId,title:q.title,clientId:q.clientId,address:'',budget:quoteTotal(q),status:'Gepland',sourceQuoteId:id})});if(ok){selectedJobId=newId;jobTab='overview';page='jobs';render();notice('Werf aangemaakt op basis van offerte.')}return}
 if(name==='print-quote'){const q=state.quotes.find(x=>x.id===id);printDoc('Offertevoorstel '+q.number,`<p>${esc(clientName(q.clientId))} · ${niceDate(q.date)}</p>`,q.lines,quoteTotal(q));return}
 if(name==='print-invoice'){const i=state.invoices.find(x=>x.id===id);const p=invoiceProposal(i);printDoc('CONCEPT '+i.number,`<p>${esc(p.client)} · ${niceDate(p.date)}<br>${esc(p.address)}</p>`,p.lines.map(l=>({title:l.description,qty:l.quantity,price:l.unitPrice})),p.lines.reduce((a,l)=>a+l.quantity*l.unitPrice,0));return}
 if(name==='delete-invoice-draft'){
 const invoice=state.invoices.find(x=>x.id===id);if(!invoice||invoice.status!=='concept')return notice('Dit factuurvoorstel is niet meer als concept te verwijderen.',true);
 if(!confirm(`Concept ${invoice.number} verwijderen? De onderliggende werkbonregels blijven bestaan en worden opnieuw beschikbaar voor facturatie.`))return;
 const ok=await commit(s=>{const draft=s.invoices.find(x=>x.id===id);if(!draft||draft.status!=='concept')throw Error('Concept bestaat niet meer');const ids=new Set(draft.entryIds||[]);s.invoices=s.invoices.filter(x=>x.id!==id);for(const row of s.entries){if(ids.has(row.id))row.invoiced=!!entryInvoice(s,row.id)}});
 if(ok)notice('Concept verwijderd. Werkbonregels blijven bewaard.');return;
 }
 if(name==='send-invoice'){await sendInvoice(id);return}
 if(name==='portal-link'){await portalLink(id);return}
 if(name==='copy-portal'){try{await navigator.clipboard.writeText(val('portalResult'));notice('Link gekopieerd.')}catch(e){$('#portalResult').select();notice('Selecteer en kopieer de link handmatig.')}return}
 if(name==='save-settings'){await commit(s=>{s.settings.hourlyRate=num('settingRate');s.settings.internalCost=num('settingCost');s.settings.company=val('settingCompany');s.settings.vatNumber=val('settingVat');s.settings.dexxter=val('settingDexxter')});notice('Instellingen opgeslagen.');return}
 if(name==='backup'){downloadBackup();return}
 if(name==='import'){$('#importFile').click();return}
 if(name==='load-examples'){await loadExamples();return}
 if(name==='clear-examples'){await clearExamples();return}
 if(name==='reload'){if(mode==='online'){try{await loadRemote();render();notice('Online gegevens bijgewerkt.')}catch(e){notice(e.message,true)}}else{demo();notice('Demogegevens opnieuw geladen.')}return}
 if(name==='dispatches'){await showDispatches();return}
 if(name==='logout'){closeMobileMenu();clearSession();state=initState();mode='demo';$('#app').classList.add('hidden');$('#login').classList.remove('hidden');return}
}
document.addEventListener('input',e=>{if(e.target.closest('.day-person-row'))updateDayHoursTotal();if(e.target.id==='clientSearch'){clientSearch=e.target.value;const cursor=e.target.selectionStart;render();const el=$('#clientSearch');el?.focus();el?.setSelectionRange(cursor,cursor)}});
document.addEventListener('click',async e=>{const btn=e.target.closest('[data-page],[data-action]');if(!btn)return;if(btn.dataset.page){closeMobileMenu();page=btn.dataset.page;render();if(window.innerWidth<=980)window.scrollTo(0,0);return}if(btn.dataset.action){e.preventDefault();await action(btn.dataset.action,btn)}});
document.addEventListener('change',e=>{
 if(e.target.closest('.day-person-row')&&e.target.classList.contains('day-person-name'))updateDayHoursTotal();
 if(e.target.id==='importFile'&&e.target.files?.[0])importBackup(e.target.files[0]);
});
$('#loginBtn').addEventListener('click',login);$('#demoBtn').addEventListener('click',demo);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMobileMenu()});
window.addEventListener('resize',()=>{if(window.innerWidth>980)closeMobileMenu()});
start();


document.addEventListener('change',e=>{if(e.target?.id==='jobSearch'){jobSearch=e.target.value;render();}});
