import { useState } from 'react';
import usePublicContent from './content/usePublicContent';
import {safeReferenceUrl} from './content/referenceUrl';
export default function Announcement(){
 const {items}=usePublicContent();const [closed,setClosed]=useState(false);const notice=items.find(i=>i.kind==='announcement');
 if(closed||!notice)return null;
 return <aside className="bg-[#0d3656] text-white" aria-label="Latest announcement"><div className="brand-wrap flex gap-4 items-center justify-between py-3"><div><strong>{notice.title}</strong><p className="text-sm mt-1">{notice.body}</p>{safeReferenceUrl(notice.source)&&<a className="text-sm underline" href={safeReferenceUrl(notice.source)} target="_blank" rel="noopener noreferrer">Source ↗</a>}</div><button className="p-2 text-xl" onClick={()=>setClosed(true)} aria-label="Close announcement">×</button></div></aside>
}
