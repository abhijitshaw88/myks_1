import { useEffect, useState } from 'react';
export default function usePublicContent(){
 const [items,setItems]=useState([]),[loaded,setLoaded]=useState(false),[available,setAvailable]=useState(false);
 useEffect(()=>{let active=true;const controller=new AbortController();
 if(typeof fetch!=='function')return; fetch('/api/content/public',{signal:controller.signal,headers:{Accept:'application/json'},cache:'no-store'}).then(r=>r.ok&&r.headers.get('content-type')?.includes('application/json')?r.json():Promise.reject()).then(data=>{if(active){setItems(Array.isArray(data.items)?data.items:[]);setLoaded(true);setAvailable(true);}}).catch(()=>{if(active)setLoaded(true);});
 return()=>{active=false;controller.abort();};},[]);
 return {items,loaded,available};
}
