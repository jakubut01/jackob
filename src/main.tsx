import {Photo,mobileAsset} from './Photo'
import {Sound} from './Sound'
import {Lookbook} from './Lookbook'
import {useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Exhibit} from './Exhibit'
import {works,hero,contact,grade,rings} from './config'
import '@fontsource/cinzel/latin-400.css'
import '@fontsource/cormorant-garamond/latin-400.css'
import './style.css'

function Seal(){
 return <svg className="seal" viewBox="-45 -45 90 90" fill="currentColor" aria-hidden="true">
 {[1,-1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
 <path d="M0 -45 Q1 -16 11 -9 Q3 -11 0 1 M0 44 Q3 16 15 8 Q3 12 0 -7 M0 21 C-23 5 1 -11 -28 -28 C-8 -10 -27 4 0 21 M-40 0 Q-10 -1 -5 -5 L-10 0 -5 5 Q-17 1 -40 0"/>
 <path d="M0 29 C-14 3 -32 17 -16 -18 Q-10 -26 0 -31 M-27 21 Q-22 8 -11 5" stroke="currentColor" fill="none" strokeWidth=".9"/>
 </g>)}</svg>
}
function Hero({reduce}:{reduce:boolean}){
 const movie=useRef<HTMLVideoElement>(null)
 const toggleFilm=useRef(()=>{})
 const [playing,setPlaying]=useState(false)
 useEffect(()=>{
  const el=movie.current!
  let stopped=reduce, disposed=false, blobUrl='', direct=false
  const controller=new AbortController()
  el.autoplay=!reduce
  el.defaultMuted=true
  el.muted=true
  el.playsInline=true
  el.defaultPlaybackRate=.48
  el.playbackRate=.48
  const visible=()=>{
   const rect=el.getBoundingClientRect()
   return !document.hidden&&rect.bottom>0&&rect.top<innerHeight
  }
  function update(){
   if(disposed||!el.src)return
   if(stopped||!visible()){el.pause();return}
   if(!el.paused)return
   el.muted=true
   void el.play().catch(()=>{
    // Leave autoplay armed for the next gesture, even after NotAllowedError.
    if(!disposed&&el.paused)setPlaying(false)
   })
  }
  function load(src:string){
   el.src=src
   el.load()
   update()
  }
  function fallback(){
   if(!disposed&&!direct){direct=true;load(hero.video)}
  }
  // Serve the tiny, silent clip from memory so Safari can seek locally
  // even when static hosting answers a Range request with the entire MP4.
  el.addEventListener('error',fallback)
  fetch(hero.video,{signal:controller.signal}).then(response=>{
   if(!response.ok)throw Error('Film unavailable')
   return response.blob()
  }).then(blob=>{
   if(!disposed&&!direct)load(blobUrl=URL.createObjectURL(blob))
  }).catch(fallback)
  toggleFilm.current=()=>{
   stopped=!el.paused
   el.autoplay=!stopped
   if(!stopped&&(!el.src||el.error)){
    controller.abort()
    direct=true
    load(hero.video)
   }else update()
  }
  function unlock(e:Event){
   if(stopped||!el.paused||(e.target instanceof Element&&e.target.closest('.play')))return
   update()
  }
  const observer=new IntersectionObserver(update)
  observer.observe(el)
  const gestures=['touchend','pointerup','click','keydown']
  gestures.forEach(event=>window.addEventListener(event,unlock,true))
  el.addEventListener('canplay',update)
  window.addEventListener('pageshow',update)
  document.addEventListener('visibilitychange',update)
  return ()=>{
   disposed=true
   controller.abort()
   observer.disconnect()
   gestures.forEach(event=>window.removeEventListener(event,unlock,true))
   el.removeEventListener('canplay',update)
   el.removeEventListener('error',fallback)
   window.removeEventListener('pageshow',update)
   document.removeEventListener('visibilitychange',update)
   el.pause()
   el.removeAttribute('src')
   el.load()
   if(blobUrl)URL.revokeObjectURL(blobUrl)
  }
 },[reduce])
 return <section id="home">
 <div className="scenery"><div className="zoom">
 {hero.video?<video ref={movie} autoPlay={!reduce} preload="auto" onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)} muted loop playsInline poster={matchMedia('(max-width: 800px), (pointer: coarse)').matches?mobileAsset(hero.image):hero.image} aria-label="Stella in motion" onTimeUpdate={e=>{const el=e.currentTarget;if(hero.loopEnd && el.currentTime>hero.loopEnd)el.currentTime=0}}/>:<picture><source media="(max-aspect-ratio: 1/1)" srcSet={hero.mobile}/><Photo fetchPriority="high" src={hero.image} style={grade(hero.image)} alt="Stella pendant"/></picture>}

 </div></div>
 <div className="title"><h1><Photo className="wordmark" src="wordmark.png" alt="OBSCURUM"/></h1><div className="motto">{hero.tagline}</div></div>

 <a className="explore" href="#collection">Explore the collection<svg width="22" height="43" fill="none" stroke="currentColor"><path d="M11 0V41M4 33L11 41L18 33"/></svg></a>
 <div className="pager">{hero.video&&<button className="play" aria-label={playing?"Pause film":"Play film"} onClick={()=>toggleFilm.current()}>{playing?"Ⅱ":"▷"}</button>}</div>
 </section>
}
function Story(){
 const photo='piece-9.webp'
 return <article id="story">
  <Photo src={photo} style={grade(photo)} alt="A tin pendant resting in the palm of a hand"/>
  <div>
   <small>Our story &nbsp; / &nbsp; Poland</small>
   <h1>Between concrete<br/>and salt.</h1>
   <p>After dark, the windows of the old concrete blocks go black one by one. In one of them, a small lamp still burns over a workbench.</p>
   <p>This is where we make Obscurum, on a housing estate near the Baltic Sea. After a storm, we walk the shore and pick up the stones the water has left behind. A few come home in our pockets.</p>
   <p>Back under the lamp, we shape the tin by hand. We follow the edges of each stone, folding the metal around its hollows. We leave the small ridges where our hands have been.</p>
   <p>Run a thumb along the edge. You can feel where we stopped.</p>
   <a href="#lookbook">View lookbook ↗</a>
  </div>
 </article>
}
function App(){
 const [menu,toggle]=useState(false),[active,select]=useState('home')
 const [reduce,set]=useState(matchMedia('(prefers-reduced-motion: reduce)').matches)
 const light=navigator.hardwareConcurrency<=4||matchMedia('(pointer:coarse)').matches
 const links=['home','collection','lookbook','story','about','contact']
 const currentPage=()=>location.hash==='#lookbook'?'lookbook':location.hash==='#story'?'story':'home'
 const [page,open]=useState(currentPage)
 const book=page==='lookbook', story=page==='story'
 useEffect(()=>{
  const route=()=>{open(currentPage());toggle(false)}
  window.addEventListener('hashchange',route)
  return ()=>window.removeEventListener('hashchange',route)
 },[])
 useEffect(()=>{
  document.title=book?'Lookbook — OBSCURUM':story?'Story — OBSCURUM':'OBSCURUM — Art for the Unseen'
  const target=document.getElementById(location.hash.slice(1))
  window.scrollTo({top:target?target.getBoundingClientRect().top+scrollY:0,behavior:'instant'})
  ScrollTrigger.refresh()
 },[page])
 useEffect(()=>{
  const mq=matchMedia('(prefers-reduced-motion: reduce)')
  mq.onchange=()=>set(mq.matches)
  function track(){
   select(page!=='home'?page:['home','collection','about','contact'].filter(id=>document.getElementById(id)!.getBoundingClientRect().top<=innerHeight*.46).pop()||'home')
   document.querySelector('header')!.classList.toggle('dark',scrollY>35)
  }
  track();addEventListener('scroll',track)
  const lenis=page!=="home"||reduce||light?null:new Lenis({anchors:true,autoRaf:true,lerp:.09})
  lenis?.on('scroll',ScrollTrigger.update)
  const ctx=gsap.context(()=>{
   if(reduce||page!=="home")return
   gsap.to('.scenery',{yPercent:light?6:20,scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}})
   gsap.to('.title',{opacity:0,scrollTrigger:{trigger:'#home',start:'top top',end:'65% top',scrub:true}})
   document.querySelectorAll('.grid button,#about p').forEach(el=>gsap.from(el,{opacity:0,y:55,duration:1.3,scrollTrigger:{trigger:el,start:'top 96%'}}))
  })
  return ()=>{ctx.revert();lenis?.destroy();removeEventListener('scroll',track);mq.onchange=null}
 },[reduce,page])
 return <div className={light?'light':''}>
 <header onKeyDown={e=>{if(e.key==='Escape')toggle(false)}}>
 <div className="identity"><a href="#home" className="brand" onClick={()=>toggle(false)}><Photo className="wordmark" src="wordmark.png" alt="OBSCURUM"/></a></div>
 <a className="mobileBook" href="#lookbook" aria-current={book?'page':undefined} onClick={e=>{e.stopPropagation();toggle(false)}}>Lookbook</a>
 <nav className={menu?'open':''}>{links.map(id=><a key={id} href={'#'+id} data-lenis-prevent={(id==='lookbook'||id==='story')?'':undefined} aria-current={active===id?'location':undefined} onClick={e=>{if((id==='lookbook'||id==='story'))e.stopPropagation();toggle(false)}}>{id}</a>)}</nav>
 <a className="ig" aria-label="Instagram" href={contact.instagram} target="_blank" rel="noreferrer"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.6" cy="6.5" r=".65"/></svg></a>
 <button className="menu" aria-expanded={menu} onClick={()=>toggle(!menu)}>{menu?'Close':'Menu'}</button>
 </header>
 <Sound/>
 <main>{book?<Lookbook/>:story?<Story/>:<><Hero reduce={reduce}/><section id="collection">{works.map((p,i)=><Exhibit key={p.name} piece={p} index={i} reduce={reduce} light={light}/>)}</section>
 <section id="about"><Photo loading="lazy" src={rings} style={grade(rings)} alt="A row of hand-shaped rings on one finger"/><div><small>About Obscurum</small><h2>Tin and stone.<br/>Shaped by the Baltic.</h2><p>We gather our stones from the Baltic Sea.<br/>In our workshop in Poland, we shape the tin by hand.</p></div></section></>}</main>
 <footer id="contact"><Seal/><small>Contact via Instagram</small><a className="handle" href={contact.instagram} target="_blank" rel="noreferrer">{contact.handle} ↗</a><div><Photo className="wordmark" src="wordmark.png" alt="OBSCURUM"/></div><aside>© {new Date().getFullYear()} Obscurum <a href={'#'+page}>Back to top ↑</a></aside></footer>
 </div>
}
createRoot(document.getElementById('root')!).render(<App/>)
