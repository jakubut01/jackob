import {Sold} from './Sold'
import {Photo} from './Photo'
import {useRef,useState} from 'react'
import {groups,grade,gallery,details} from './config'

function Frame({id,active=true}:{id:number,active?:boolean}){
 const [src,,alt]=gallery[id]
 const detail=details[id]
 if(!detail)return <Photo src={src} style={grade(src)} alt={alt} loading={active?"eager":"lazy"}/>
 const [zoom,x,y,description]=detail
 return <span className="macro"><Photo src={src} alt={description} loading={active?"eager":"lazy"} style={{...grade(src),transform:'scale('+zoom+')',transformOrigin:x+'% '+y+'%'}}/></span>
}

function Series({name,views,story}:typeof groups[number]){
 const strip=useRef<HTMLDivElement>(null),modal=useRef<HTMLDialogElement>(null)
 const [index,set]=useState(0),start=useRef(0)
 const photos=views.map(i=>gallery[i])

 function move(delta:number){
  const next=(index+delta+photos.length)%photos.length
  const track=strip.current!
  track.scrollTo({left:track.clientWidth*next,behavior:modal.current?.open||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  if(modal.current?.open)set(next)
 }
 return <article className="series" aria-label={name} onKeyDown={e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
 }}>
 <div className="strip" ref={strip} onScroll={e=>{const el=e.currentTarget;set(Math.max(0,Math.min(views.length-1,Math.round(el.scrollLeft/(el.clientWidth||1)))))}}>
 {photos.map((_,i)=><button key={i} tabIndex={i===index?0:-1} aria-label={'Enlarge '+name+' '+(i+1)} onClick={()=>{set(i);modal.current!.showModal()}}>
 <Frame id={views[i]} active={i===index}/><span>＋</span></button>)}
 </div>
 <div className="legend"><h2>{name}</h2><Sold name={name}/><p aria-live="polite">{story}</p>
 <div className="turn"><button aria-label={'Previous '+name} onClick={()=>move(-1)}>←</button>0{index+1} &nbsp; / &nbsp; 0{photos.length}<button aria-label={'Next '+name} onClick={()=>move(1)}>→</button></div></div>
 <dialog aria-label={name} ref={modal} onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{const d=start.current-e.changedTouches[0].clientX;if(Math.abs(d)>55)move(Math.sign(d))}}>
 <button className="close" aria-label="Close" onClick={()=>modal.current!.close()}>×</button>
 <button aria-label="Previous" onClick={()=>move(-1)}>←</button>
 <figure><Frame id={views[index]}/><figcaption aria-live="polite">{name}<Sold name={name}/><p>{story}</p></figcaption></figure>
 <button aria-label="Next" onClick={()=>move(1)}>→</button>
 </dialog></article>
}
export function Lookbook(){
 return <section id="lookbook"><h1>Lookbook</h1>{groups.map(group=><Series key={group.name} {...group}/>)}</section>
}
