// Local-only review service. Production deployment requires managed identity, HTTPS, secure secret storage and database.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {randomBytes,createHash,createHmac,timingSafeEqual}=crypto;
const dir=process.env.MYKS_CONTENT_DATA;
if(!dir||!path.isAbsolute(dir))throw Error('Set MYKS_CONTENT_DATA to an absolute private data directory outside the repo.');
const root=path.resolve(__dirname,'../build');
if(path.resolve(dir).startsWith(path.resolve(__dirname,'..')+path.sep))throw Error('Data directory must be outside repo.');
const port=Number(process.env.MYKS_CONTENT_PORT||38180),origin='http://127.0.0.1:'+port;
fs.mkdirSync(dir,{recursive:true});
const dbFile=path.join(dir,'content.json'),setupFile=path.join(dir,'owner-setup.txt');
const hash=v=>createHash('sha256').update(v).digest('hex'),token=()=>randomBytes(32).toString('hex');
const equals=(a,b)=>typeof a==='string'&&typeof b==='string'&&a.length===b.length&&timingSafeEqual(Buffer.from(a),Buffer.from(b));
const base32=b=>{let bits=0,val=0,out='';for(const n of b){val=(val<<8)|n;bits+=8;while(bits>=5){out+='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[(val>>>(bits-5))&31];bits-=5;}}if(bits)out+='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[(val<<(5-bits))&31];return out;};
let state;function persist(){const temp=dbFile+'.tmp';fs.writeFileSync(temp,JSON.stringify(state,null,2),{mode:0o600});fs.renameSync(temp,dbFile);}
if(fs.existsSync(dbFile)){state=JSON.parse(fs.readFileSync(dbFile,'utf8'));}else{const pair=token(),secret=randomBytes(20);state={secret:secret.toString('hex'),pairHash:hash(pair),pairedHash:null,lastStep:-1,items:[],audit:[]};persist();fs.writeFileSync(setupFile,'LOCAL REVIEW ONLY. Keep this file private.\nPairing code: '+pair+'\nGoogle Authenticator time-based setup key: '+base32(secret)+'\nOpen '+origin+'/admin/content\nAfter pairing, use current authenticator code.\n',{mode:0o600,flag:'wx'});}
const sessions=new Map(),attempts=Array.isArray(state.verifyAttempts)?state.verifyAttempts:[]; state.verifyAttempts=attempts; function cooldown(now=Date.now()){while(attempts.length&&attempts[0]<=now-300000)attempts.shift();return attempts.length>=5?Math.max(1,Math.ceil((attempts[0]+300000-now)/1000)):0;}
function totp(step){const b=Buffer.alloc(8);b.writeBigUInt64BE(BigInt(step));const h=createHmac('sha1',Buffer.from(state.secret,'hex')).update(b).digest();const off=h[h.length-1]&15;return ((h.readUInt32BE(off)&0x7fffffff)%1000000).toString().padStart(6,'0');}
function json(res,status,body,headers={}){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers});res.end(JSON.stringify(body));}
function cookies(req){return Object.fromEntries((req.headers.cookie||'').split(';').map(v=>v.trim().split('=')).filter(v=>v.length===2));}
function paired(req){const c=cookies(req).myks_device;return typeof c==='string'&&state.pairedHash&&equals(hash(c),state.pairedHash);}
function auth(req){const c=cookies(req).myks_session;if(!c||!paired(req))return false;const expiry=sessions.get(hash(c));return Boolean(expiry&&expiry>Date.now());}
const cookie=(name,value,age)=>name+'='+value+'; Path=/api/content; HttpOnly; SameSite=Strict; Max-Age='+age;
function active(i,now=Date.now()){return i.published&&Date.parse(i.start)<=now&&(!i.end||Date.parse(i.end)>now);}
async function body(req){let raw='';for await(const c of req){raw+=c;if(raw.length>20000)throw Error('Request too large.');}return JSON.parse(raw||'{}');}
function validate(v){const trim=(x,n)=>typeof x==='string'?x.trim().slice(0,n):'';if(!['news','announcement','deadline'].includes(v.kind)||!['Income Tax','GST','TDS / TCS','MCA / ROC','Business','myKarBook','General'].includes(v.category)||typeof v.published!=='boolean')throw Error('Invalid content type, category or status.');const title=trim(v.title,120),text=trim(v.body,3000),source=trim(v.source,1000);if(!title||!text)throw Error('Title and content required.');if(source){const u=new URL(source);if(u.protocol!=='https:'||u.username||u.password)throw Error('Use an HTTPS reference URL.');}let dueDate=null,replaces='';if(v.kind==='deadline'){if(!['Income Tax','GST','TDS / TCS','MCA / ROC'].includes(v.category))throw Error('Choose a calendar category.');dueDate=trim(v.dueDate,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(dueDate)||!Number.isFinite(Date.parse(dueDate))||new Date(dueDate).toISOString().slice(0,10)!==dueDate)throw Error('Enter a valid due date.');if(!source)throw Error('Official reference required for deadlines.');const u=new URL(source),domains=['incometax.gov.in','incometaxindia.gov.in','gst.gov.in','cbic.gov.in','cbic-gst.gov.in','gstcouncil.gov.in','mca.gov.in','indiacode.nic.in','epfindia.gov.in','esic.gov.in','egazette.gov.in'];if(u.port||!domains.some(d=>u.hostname===d||u.hostname.endsWith('.'+d)))throw Error('Deadline source must be an official government domain.');replaces=trim(v.replaces,180);if(replaces&&!/^\d{4}-\d{2}-\d{2}\|.+$/.test(replaces))throw Error('Invalid replacement date reference.');}const start=Date.parse(v.start),end=v.end?Date.parse(v.end):null;if(!Number.isFinite(start)||(v.end&&(!Number.isFinite(end)||end<=start))||(v.kind==='announcement'&&!end))throw Error('Enter a valid publication period; banners need an expiry.');return {kind:v.kind,category:v.category,title,body:text,source,start:new Date(start).toISOString(),end:end?new Date(end).toISOString():null,published:v.published,...(v.kind==='deadline'?{dueDate,replaces}:{})};}
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.png':'image/png','.json':'application/json','.ico':'image/x-icon','.xml':'application/xml','.txt':'text/plain','.svg':'image/svg+xml','.webp':'image/webp'};
const server=http.createServer(async(req,res)=>{try{
 if(req.headers.host!=='127.0.0.1:'+port){json(res,403,{error:'Local host only.'});return;}
 const u=new URL(req.url,origin),p=u.pathname;
 if(p.startsWith('/api/content/')){
  if(req.method==='POST'&&(req.headers.origin!==origin||!String(req.headers['content-type']).startsWith('application/json'))){ json(res,403,{error:'Same-origin request required.'}); return; }
  if(req.method==='GET'&&p==='/api/content/public'){json(res,200,{items:state.items.filter(i=>active(i)).sort((a,b)=>Date.parse(b.start)-Date.parse(a.start))});return;}
  if(req.method==='GET'&&p==='/api/content/status'){json(res,200,{paired:Boolean(paired(req)),authenticated:auth(req),enrollmentAvailable:!state.pairedHash&&Boolean(state.pairHash),retryAfterSeconds:cooldown()});return;}
  if(req.method==='POST'&&p==='/api/content/verify'){
   const now=Date.now(),wait=cooldown(now);if(wait){json(res,429,{error:'Too many attempts. Wait before retrying.',retryAfterSeconds:wait},{'Retry-After':String(wait)});return;}attempts.push(now);persist();
   const v=await body(req),hasDevice=paired(req),canPair=!state.pairedHash&&typeof v.pair==='string'&&equals(hash(v.pair),state.pairHash);
   const current=Math.floor(now/30000),step=[current,current-1,current+1].find(n=>n>state.lastStep&&equals(totp(n),v.code));
   if((!hasDevice&&!canPair)||step===undefined){json(res,401,{error:'Verification failed or code already used. Check the current code.'});return;}
   attempts.length=0;state.lastStep=step;const headers=[];if(canPair){const raw=token();state.pairedHash=hash(raw);state.pairHash=null;headers.push(cookie('myks_device',raw,30*86400));}
   const raw=token();sessions.clear();sessions.set(hash(raw),now+15*60000);headers.push(cookie('myks_session',raw,900));persist();if(canPair&&fs.existsSync(setupFile))fs.unlinkSync(setupFile);
   attempts.length=0;json(res,200,{ok:true},{'Set-Cookie':headers});return;
  }
  if(!auth(req)){json(res,401,{error:'Authenticator verification required.'});return;}
  if(req.method==='POST'&&p==='/api/content/logout'){sessions.clear();json(res,200,{ok:true},{'Set-Cookie':cookie('myks_session','',0)});return;}
  if(req.method==='GET'&&p==='/api/content/admin'){json(res,200,{items:state.items});return;}
  if(req.method==='POST'&&p==='/api/content/admin'){const v=await body(req),data=validate(v);const idx=state.items.findIndex(i=>i.id===v.id);if(v.id&&idx<0){json(res,404,{error:'Content not found.'});return;}const id=idx<0?crypto.randomUUID():state.items[idx].id;const item={id,...data,updatedAt:new Date().toISOString()};if(idx<0)state.items.push(item);else state.items[idx]=item;state.audit.push({id,at:item.updatedAt,action:idx<0?'create':'edit',published:item.published});persist();json(res,200,{item});return;}
  json(res,404,{error:'Not found.'});return;
 }
 if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);res.end();return;}
 let f=path.resolve(root,'.'+decodeURIComponent(p));if(f!==root&&!f.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}if(!fs.existsSync(f)||!fs.statSync(f).isFile())f=path.join(root,'index.html');res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','Cache-Control':'no-cache',...(p.startsWith('/admin')?{'X-Robots-Tag':'noindex,nofollow'}:{})});if(req.method==='HEAD')res.end();else fs.createReadStream(f).pipe(res);
 }catch(e){if(!res.headersSent)json(res,400,{error:'Request rejected: '+(e instanceof SyntaxError?'invalid input':e.message)});else res.end();}});
server.listen(port,'127.0.0.1',()=>console.log('Local content preview '+origin));
