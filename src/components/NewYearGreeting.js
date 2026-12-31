'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './NewYearGreeting.module.css';
import { greetingDuration } from '../config/newYearGreeting';

const colors = ['#ffc249','#ff5b8a','#39dfce','#ffd5ec','#63b4ff','#ad8bff','#76ed8a'];
const pieces = Array.from({length:32},(_,i)=>({
  color:colors[i%colors.length],x:(i*37+9)%100,y:(i*23+3)%100,
  dx:((i*43)%190)-95,dy:((i*53)%190)-95,rotate:(i*57)%360,
  shape:i%3,
}));
export default function NewYearGreeting(){
  const [visible,setVisible]=useState(false);
  const started=useRef(false);
  useEffect(()=>{
    const duration=greetingDuration(Date.now());
    if(!duration)return;
    if(!started.current){
      try{if(sessionStorage.getItem('myks-new-year-2027'))return;sessionStorage.setItem('myks-new-year-2027','1');}catch{}
      started.current=true;
    }
    setVisible(true);
    const timer=window.setTimeout(()=>setVisible(false),duration);
    return()=>window.clearTimeout(timer);
  },[]);
  if(!visible)return null;
  return <div className={styles.overlay} data-testid="new-year-greeting">
    <div className={styles.card} role="status" aria-label="Happy New Year 2027">
      <div className={styles.confetti} aria-hidden="true">{pieces.map((p,i)=><span key={i} className={styles.piece} style={{'--piece-color':p.color,'--x':p.x+'%','--y':p.y+'%','--dx':p.dx+'px','--dy':p.dy+'px','--rotation':p.rotate+'deg','--shape':p.shape===0?'50%':p.shape===1?'2px':'0','--delay':(i%6)*35+'ms'}} />)}</div>
      <p className={styles.eyebrow}>A NEW BEGINNING</p>
      <strong className={styles.year} aria-hidden="true">2027</strong>
      <p className={styles.headline}>Happy New Year!</p>
      <p className={styles.message}>Wishing you prosperity, success &amp; new opportunities.</p>
      <div className={styles.brand}>myKarSahayak</div>
    </div>
  </div>;
}
