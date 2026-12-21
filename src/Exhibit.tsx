import {Sold} from './Sold'
import {Photo} from './Photo'
import {createElement,useEffect,useRef,useState} from 'react'
import {works,grade,type Piece} from './config'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

function Media({piece:p,reduce}:{piece:Piece,reduce:boolean}){
 const [ready,set]=useState(false),[frame,show]=useState(0)
 const box=useRef<HTMLDivElement>(null)
 const frames=p.frames||[], n=frames.length
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){
    if(p.model)import('@google/model-viewer').then(()=>set(true))
    else{set(true);frames.forEach(src=>{new Image().src=src})}
    observer.disconnect()
   }
  },{rootMargin:'60%'})
  observer.observe(box.current!)
  return ()=>observer.disconnect()
 },[])
 return <div className="media" ref={box} style={{transform:`translate(${p.x}%,${p.y}%) scale(${p.scale})`}}>
 {ready&&p.model?createElement('model-viewer',{src:p.model,poster:p.image,alt:p.name,'camera-controls':'','disable-zoom':'','touch-action':'pan-y','interaction-prompt':'none'}):
 ready&&n?<input aria-label="Rotate piece" type="range" min={0} max={n-1} value={frame} onChange={e=>show(+e.target.value)} style={{backgroundImage:'url('+frames[frame]+')'}}/>:
 ready&&p.video?<video src={p.video} poster={p.image} loop muted playsInline controls={reduce} autoPlay={!reduce}/>:
 <Photo style={grade(p.image)} src={p.image} alt={p.name} loading={ready?"eager":"lazy"}/>}
 </div>
}
export function Exhibit({piece:p,index,reduce,light}:{piece:Piece,index:number,reduce:boolean,light:boolean}){
 const ref=useRef<HTMLElement>(null)
 useEffect(()=>{
  if(reduce)return
  const el=ref.current!, k=p.intensity*(light?.45:1)
  const ctx=gsap.context(()=>{
   gsap.fromTo('.tilt',{scale:1},{scale:1.095,duration:5.5,ease:'sine.out',
    scrollTrigger:{trigger:el,start:'top 55%',end:'bottom 45%',toggleActions:'restart reset restart reset'}})
   const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})
   const angle=p.animation==='turn'?7:p.animation==='rise'?-3:1
   tl.fromTo('.object',{yPercent:(p.animation==='rise'?24:10)*k,rotationY:-angle*k,rotationZ:-angle*k*.55,scale:1-.05*k},
    {yPercent:-10*k,rotationY:angle*k,rotationZ:angle*k*.55,scale:1+.04*k,duration:1},0)
    .fromTo('.back',{yPercent:-6},{yPercent:6,duration:1},0)
    .fromTo('.label',{opacity:0,y:45},{opacity:1,y:0,duration:.22},.12)
    .to('.label',{opacity:0,y:-30,duration:.18},.72)
    .fromTo('.object',{opacity:0},{opacity:1,duration:.24},.06)
    .to('.object',{opacity:0,duration:.22},.72)
   if(!light)tl.fromTo('.float',{filter:'brightness(.76)'},{filter:'brightness(1.23)',duration:.55},0).to('.float',{filter:'brightness(.8)',duration:.45},.55)
  },el)
  return ()=>ctx.revert()
 },[reduce,light])
 return <article ref={ref} className="piece" onPointerMove={e=>{
  if(light||reduce||e.pointerType!=='mouse')return
  gsap.to(ref.current!.querySelector('.tilt'),{rotationY:(e.clientX/innerWidth-.5)*8,rotationX:(.5-e.clientY/innerHeight)*6,duration:1,overwrite:'auto'})
 }}>
 <div className="stage">
 <div className="back" style={p.background?{backgroundImage:'url('+p.background+')'}:{}}/>
 <div className="object"><div className="tilt"><div className="float"><Media piece={p} reduce={reduce}/></div></div></div>
 <div className="label"><small>0{index+1} &nbsp; / &nbsp; 0{works.length}<Sold name={p.name}/></small><h2>{p.name}</h2><p>{p.description}</p></div>
 </div></article>
}
