import {useEffect,useRef,useState} from 'react'

// Independent breakers, receding foam and low resonances share a stereo noise bed.
export function createSea(ctx:AudioContext){
 const master=ctx.createGain(), limiter=ctx.createDynamicsCompressor()
 master.gain.value=0
 limiter.threshold.value=-16
 limiter.ratio.value=5
 master.connect(limiter).connect(ctx.destination)
 const noise=ctx.createBuffer(2,Math.floor(ctx.sampleRate*12),ctx.sampleRate)
 for(let channel=0;channel<2;channel++){
  const data=noise.getChannelData(channel)
  let low=0
  for(let i=0;i<data.length;i++){
   low=.98*low+.02*(Math.random()*2-1)
   data[i]=low*3
  }
 }
 function swell(param:AudioParam,period:number,depth:number,offset:number){
  const wave=ctx.createOscillator(),level=ctx.createGain()
  wave.frequency.value=1/period
  level.gain.value=depth
  wave.connect(level).connect(param)
  wave.start(ctx.currentTime+offset)
 }
 function layer(freq:number,q:number,gain:number,period:number,pan:number,delay:number){
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),amp=ctx.createGain(),position=ctx.createStereoPanner()
  src.buffer=noise;src.loop=true
  filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=q
  amp.gain.value=gain;position.pan.value=pan
  swell(amp.gain,period,gain*.73,delay)
  swell(amp.gain,period*2.37,gain*.22,delay)
  if(q<2)swell(filter.frequency,period,freq*.44,delay)
  src.connect(filter).connect(amp).connect(position).connect(master)
  src.start(0,Math.random()*11)
 }
 layer(87,.7,.61,9.3,0,0)
 layer(240,.68,.39,7.7,-.42,.5)
 layer(340,.65,.32,10.6,.48,1.3)
 layer(1550,.55,.3,7.7,-.25,1.35)
 layer(2400,.6,.28,10.6,.4,2.1)
 ;[73.42,110,146.83,174.61].forEach((f,i)=>layer(f,16,.47,13+i*2.2,i%2?.2:-.2,i*.7))
 // Schedule distant thunder on the audio clock so that suspending audio also
 // freezes the interval. Each strike has a softened onset and two rolling echoes.
 function thunder(){
  if(ctx.state==='closed')return
  const when=ctx.currentTime+45+Math.random()*50
  const pan=Math.random()*.9-.45
  for(const [offset,freq,peak,tail] of [[0,370,.47,1.3],[.08,112,1.03,4.7],[.61,76,.73,5.6],[1.32,94,.36,5.8]]){
   const t=when+offset,src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),env=ctx.createGain(),panner=ctx.createStereoPanner()
   src.buffer=noise
   filter.type='lowpass'
   filter.frequency.setValueAtTime(freq*1.6,t)
   filter.frequency.exponentialRampToValueAtTime(freq*.65,t+tail)
   panner.pan.value=pan+offset*.12
   env.gain.setValueAtTime(0,t)
   env.gain.linearRampToValueAtTime(peak,t+.09+offset*.22)
   env.gain.exponentialRampToValueAtTime(.0001,t+tail)
   src.connect(filter).connect(env).connect(panner).connect(master)
   if(offset===0)src.onended=thunder
   src.start(t,Math.random()*3,tail)
  }
 }
 thunder()
 return master
}
export function Sound(){
 const [on,set]=useState(false)
 const enable=useRef<(value:boolean)=>void>(()=>{})
 useEffect(()=>{
  if(!window.AudioContext)return
  const ctx=new AudioContext(), master=createSea(ctx)
  let timer=0, wanted=true, manual=false
  try {wanted=sessionStorage.getItem('obscurum-muted')!=='yes'} catch {}
  function sync(){set(wanted&&ctx.state==='running')}
  function apply(){
   clearTimeout(timer)
   master.gain.cancelScheduledValues(ctx.currentTime)
   master.gain.setTargetAtTime(wanted ? (manual ? .085 : .038) : 0,ctx.currentTime,wanted ? .55 : .075)
   if(wanted)void ctx.resume().catch(sync)
   else timer=window.setTimeout(()=>void ctx.suspend(),570)
   sync()
  }
  function unlock(e:Event){
   if(!wanted||ctx.state==='running'||(e.target instanceof Element&&e.target.closest('.sound')))return
   if(e instanceof KeyboardEvent && e.repeat)return
   void ctx.resume().catch(sync)
  }
  ctx.onstatechange=sync
  enable.current=value=>{
   wanted=value
   manual=value
   try {sessionStorage.setItem('obscurum-muted',value?'no':'yes')} catch {}
   apply()
  }
  const events=['pointerdown','pointerup','keydown','touchend','click']
  events.forEach(event=>window.addEventListener(event,unlock,true))
  apply()
  return ()=>{
   clearTimeout(timer)
   events.forEach(event=>window.removeEventListener(event,unlock,true))
   ctx.onstatechange=null
   void ctx.close()
  }
 },[])
 return <button className="sound" aria-pressed={on} onClick={()=>enable.current(!on)}><span>{[5,11,17,8,14,6,10].map((h,i)=><i key={i} style={{height:h,animationDelay:i*-.17+'s'}}/>)}</span>{on?'Sound on':'Enable sound'}</button>
}
