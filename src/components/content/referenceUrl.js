/* Accept complete HTTPS links, not pasted markdown, duplicate URLs or credentials. */
export function safeReferenceUrl(value){
 if(typeof value!=='string'||!value.trim())return null;
 const raw=value.trim();
 try{
  const url=new URL(raw);
  const decoded=decodeURIComponent(raw);
  if(url.protocol!=='https:'||url.username||url.password||!/^(https:\/\/)/i.test(raw)||/https?:\/\//i.test(decoded.slice(8))||/[\r\n<>]/.test(decoded))return null;
  return url.href;
 }catch{return null;}
}
