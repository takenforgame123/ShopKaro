import { useEffect, useRef, useState } from 'react';
import { Server } from 'lucide-react';
import { fetchServer, INFO_INTERVAL, isInfo, mockServer, type ServerInfo } from '@/lib/server-monitor';
export function ServedBadge(){
 const [info,setInfo]=useState<ServerInfo|null>(null); const [flash,setFlash]=useState(false); const last=useRef(''); const tick=useRef(0);
 useEffect(()=>{ let alive=true; const load=async()=>{ const controller=new AbortController(); try{ const next=await fetchServer('/server-info.json',isInfo,controller.signal); if(alive) setInfo(next); }catch{ if(alive) setInfo(import.meta.env.DEV?mockServer(tick.current++):null); } }; void load(); const id=window.setInterval(()=>void load(),INFO_INTERVAL); return()=>{alive=false;window.clearInterval(id);} },[]);
 useEffect(()=>{ if(!info) return; if(last.current&&last.current!==info.instanceId){setFlash(true);const t=window.setTimeout(()=>setFlash(false),1200);last.current=info.instanceId;return()=>window.clearTimeout(t);} last.current=info.instanceId; return undefined; },[info]);
 return <div className={flash?'served-badge flash':'served-badge'} aria-live="polite"><Server size={14}/>{info?<span>Served by: <b>{info.instanceId}</b> · {info.az}</span>:<span>Waiting for server...</span>}</div>;
}
