/*
 * Local review only. Run personally as the platform owner, with the preview
 * server stopped. Requires an unused code from the existing authenticator.
 * No authenticator secret is printed, changed, or copied.
 */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),net=require('node:net'),readline=require('node:readline');
const {Writable}=require('node:stream');
const dir=process.env.MYKS_CONTENT_DATA,port=Number(process.env.MYKS_CONTENT_PORT||38180);

const db=dir?path.join(dir,'content.json'):null,setup=dir?path.join(dir,'owner-setup.txt'):null;
const hash=v=>crypto.createHash('sha256').update(v).digest('hex');
const same=(a,b)=>typeof a==='string'&&typeof b==='string'&&a.length===b.length&&crypto.timingSafeEqual(Buffer.from(a),Buffer.from(b));
function codeFor(secret,step){const b=Buffer.alloc(8);b.writeBigUInt64BE(BigInt(step));const h=crypto.createHmac('sha1',Buffer.from(secret,'hex')).update(b).digest();return ((h.readUInt32BE(h[h.length-1]&15)&0x7fffffff)%1000000).toString().padStart(6,'0');}
function approvedStep(state,code,now=Date.now()){const current=Math.floor(now/30000);return [current,current-1,current+1].find(n=>n>state.lastStep&&same(codeFor(state.secret,n),code));}
function recoveredState(state,pair,step,now=Date.now()){if(!state.pairedHash||!Number.isInteger(step)||step<=state.lastStep)throw Error('A fresh verified owner code is required.');return {...state,pairedHash:null,pairHash:hash(pair),lastStep:step,recoveryAttempts:[],verifyAttempts:[],audit:[...(Array.isArray(state.audit)?state.audit:[]),{at:new Date(now).toISOString(),action:'owner_device_recovery'}]};}
function save(state){const temp=db+'.recovery-'+crypto.randomBytes(8).toString('hex');fs.writeFileSync(temp,JSON.stringify(state,null,2),{mode:0o600,flag:'wx'});try{fs.renameSync(temp,db);}catch(e){try{fs.unlinkSync(temp);}catch{}throw e;}}
const listening=()=>new Promise(resolve=>{const s=net.createConnection({port,host:'127.0.0.1'});s.once('connect',()=>{s.destroy();resolve(true)});s.once('error',()=>resolve(false));s.setTimeout(1000,()=>{s.destroy();resolve(true)})});
async function recover(){
 if(!dir||!path.isAbsolute(dir))throw Error('Set the same private MYKS_CONTENT_DATA directory as the stopped preview.');
 if(!process.stdin.isTTY)throw Error('Run this interactively in a private local terminal.');
 if(await listening())throw Error('Stop the local preview server before running owner recovery.');
 if(!fs.existsSync(db))throw Error('No existing content workspace found.');
 const state=JSON.parse(fs.readFileSync(db,'utf8'));
 if(!state.pairedHash||!state.secret||fs.existsSync(setup))throw Error('No completed device pairing to recover, or a new pairing is already pending.');
 const now=Date.now();
 state.verifyAttempts=(Array.isArray(state.verifyAttempts)?state.verifyAttempts:[]).filter(n=>n>now-300000);
 state.recoveryAttempts=(Array.isArray(state.recoveryAttempts)?state.recoveryAttempts:[]).filter(n=>n>now-300000);
 if(state.verifyAttempts.length>=5||state.recoveryAttempts.length>=5)throw Error('Recovery is rate-limited. Wait at least five minutes.');
 console.log('This invalidates the previous paired browser, not the authenticator or published content.');
 const output=new Writable({write(chunk,enc,done){if(!output.mute)process.stdout.write(chunk,enc);done();}});output.mute=false;
 const rl=readline.createInterface({input:process.stdin,output,terminal:true});
 const question=prompt=>new Promise(resolve=>rl.question(prompt,resolve));
 let confirmation,code;
 try{
  confirmation=await question('Type RECOVER to proceed: ');
  if(confirmation!=='RECOVER'){console.log('Cancelled; no changes made.');return;}
  process.stdout.write('Enter a fresh six-digit authenticator code (hidden): ');output.mute=true;code=await question('');output.mute=false;process.stdout.write('\n');
 }finally{rl.close();}
 const step=approvedStep(state,code);
 code='';
 if(step===undefined){state.recoveryAttempts.push(Date.now());save(state);throw Error('Invalid or previously used code. No device pairing changed.');}
 if(await listening())throw Error('Preview restarted during recovery. Stop it and retry with a fresh code.');
 const pair=crypto.randomBytes(32).toString('hex');
 fs.writeFileSync(setup,'LOCAL REVIEW ONLY. Keep this file private.\nOne-time recovery pairing code: '+pair+'\nUse your already-enrolled authenticator and a fresh code (wait for the next code).\nOpen http://127.0.0.1:'+port+'/admin/content after restarting the preview.\n',{mode:0o600,flag:'wx'});
 const updated=recoveredState(state,pair,step); try{save(updated)}catch(e){try{fs.unlinkSync(setup)}catch{}throw e;}
 console.log('Recovery prepared. Open owner-setup.txt privately in the existing content folder, restart the preview, and pair with a fresh authenticator code. Do not send the code or file to anyone.');
}
module.exports={approvedStep,recoveredState,codeFor};
if(require.main===module)recover().catch(e=>{console.error(e.message);process.exitCode=1;});
