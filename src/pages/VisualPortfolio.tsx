import { useRef, useState, useEffect } from 'react';
import { ArrowUpRight, Play, Film, ChartNoAxesCombined, Layers, Search, X } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { capabilities } from '@/data/content';
import './visual-portfolio.css';

const base = (import.meta.env.VITE_R2_PUBLIC_URL || 'https://pub-0c6c69f9cc5a4bdfb347231ca16025b7.r2.dev').replace(/\/$/, '');
const groups = [
  { title: 'Cinematic trailers', prefix: 'ht-trailer', vertical: false },
  { title: 'Shorts & reels', prefix: 'ht-reel', vertical: true },
];
type Project = { title: string; src: string; poster: string; vertical: boolean };
const projects = groups.map(g => ({...g, items: [1,2,3].map(n => ({
  title: g.title + ' / 0' + n, src: base ? base + '/videos/' + g.prefix + '-' + n + '.mp4' : '',
  poster: base ? base + '/thumbnails/' + g.prefix + '-' + n + '.png' : '', vertical: g.vertical
}))}));
function Tile({item, open}: {item: Project; open: (p: Project)=>void}) {
  const [hover, setHover] = useState(false);
  return <button className={'jj-tile '+(item.vertical?'vertical':'')} onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(true)}} onPointerLeave={()=>setHover(false)} onClick={()=>open(item)} disabled={!item.src}>
    {item.poster && <img src={item.poster} alt="" loading="lazy"/>}
    {hover && item.src && <video src={item.src} muted autoPlay loop playsInline preload="none"/>}
    <span className="jj-tile-label"><Play size={20}/>{item.title}</span>
  </button>;
}
function FounderMotion({optimize=false}:{optimize?:boolean}){return <svg className="jj-founder-motion" viewBox="0 0 142 110" role="img" aria-label={optimize?'Jonas: animated strategy growth illustration':'Joel: animated video editing timeline'}><rect x="1" y="1" width="140" height="108" rx="9" fill="#191c20" stroke="#454b46"/><text x="12" y="19" fontSize="10" fill="#d9fa79" fontWeight="bold">{optimize?'JONAS / OPTIMIZE':'JOEL / CREATE'}</text>{optimize?<><path d="M14 45 H130 M14 65 H130 M14 85 H130" stroke="#ffffff15"/><path className="jj-sig-chart" d="M14 90 L33 78 50 82 71 61 89 67 110 40 130 29" stroke="#d9fa79" fill="none" strokeWidth="2.5"/></>:<><rect x="12" y="29" width="118" height="34" rx="3" fill="#30353a"/><path d="M64 36 L64 56 L80 46Z" fill="#d9fa79"/><g fill="#7985ae"><rect x="12" y="70" width="35" height="8" rx="2"/><rect x="50" y="70" width="48" height="8" rx="2"/><rect x="101" y="70" width="29" height="8" rx="2"/></g><g fill="#a58abd"><rect x="12" y="82" width="66" height="8" rx="2"/><rect x="81" y="82" width="49" height="8" rx="2"/></g><path d="M12 95 H130" stroke="#d9fa79" strokeDasharray="2 3"/><path className="jj-sig-playhead" d="M17 66 V100" stroke="white"/></>}</svg>}
function Workflow() {
 const ref=useRef<HTMLElement>(null);
 const [step,setStep]=useState(0);
 const [manual,setManual]=useState(false);
 const [strategy,setStrategy]=useState(0);
 const [playing,setPlaying]=useState(true);
 const [visible,setVisible]=useState(false);
 const clip=projects[0].items[0];
 useEffect(()=>{const el=ref.current;if(!el)return;const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));observer.observe(el);return()=>observer.disconnect()},[]);
 useEffect(()=>{if(manual)return;const el=ref.current;if(!el)return;const update=()=>{if(window.innerWidth<=700||window.innerHeight<=680||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const rect=el.getBoundingClientRect();const distance=Math.max(1,rect.height-window.innerHeight);setStep(Math.max(0,Math.min(3,Math.floor(Math.max(0,80-rect.top)/distance*4))))};window.addEventListener('scroll',update,{passive:true});update();return()=>window.removeEventListener('scroll',update)},[manual]);
 useEffect(()=>{if(step!==2||!visible||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=window.setInterval(()=>setStrategy(s=>(s+1)%4),3500);return()=>window.clearInterval(timer)},[step,visible]);
 const labels=['Raw footage','Creative production','Content strategy','Ready to watch'];
 const topics=['Audience research','Hook & title strategy','Thumbnail positioning','Publishing & SEO'];
 return <section ref={ref} id="process" className="jj-process jj-wrap jj-studio"><div className="jj-process-sticky"><p className="jj-kicker">01 / From idea to impact</p><h2>Two minds. <em>One mission.</em></h2><div className="jj-process-tabs" aria-label="Production stages">{labels.map((label,i)=><button key={label} aria-pressed={step===i} onClick={()=>{setManual(true);setStep(i)}}><small>0{i+1}</small>{label}</button>)}</div><div className="jj-process-screen" key={step}>
 {step===0?<div className="jj-ingest"><div className="jj-ingest-top"><span>MEDIA INGEST / 01</span><span>● SOURCE BIN</span></div><div className="jj-contact-sheet">{projects.flatMap(g=>g.items).map((p,i)=><div key={p.title} style={{animationDelay:i*.15+'s'}}><img src={p.poster} alt="Honest Townhall portfolio reference"/><span>REF_{String(i+1).padStart(3,'0')}</span></div>)}</div><div className="jj-ingest-bottom"><Film/><div><strong>From footage to story.</strong><small>Organize · Select · Assemble</small></div><div className="jj-ingest-progress"><i/></div></div><small className="jj-demo-label">Workflow illustration using finished project references, not original raw footage.</small></div>
 :step===1?<div className="jj-nle"><div className="jj-nle-top"><span>● ● ●</span><strong>HONEST TOWNHALL / EDIT SESSION</strong><span>WORKSPACE: EDIT</span></div><div className="jj-nle-workspace"><aside><small>PROJECT / MEDIA</small>{projects[0].items.map((p,i)=><div key={p.title}><img src={p.poster} alt=""/><span>Trailer 0{i+1}</span></div>)}</aside><div className="jj-nle-program"><small>PROGRAM MONITOR</small>{visible&&playing?<video src={clip.src} poster={clip.poster} autoPlay muted loop playsInline preload="metadata"/>:<img src={clip.poster} alt="Honest Townhall trailer"/>}<button onClick={()=>setPlaying(p=>!p)} aria-label={playing?'Pause preview':'Play preview'}>{playing?'Ⅱ':'▶'} <span>PREVIEW</span></button></div><aside className="jj-nle-effects"><small>EFFECT CONTROLS</small>{['Position','Scale','Opacity','Color grade'].map((s,i)=><div key={s}><span>{s}</span><i style={{width:(45+i*12)+'%'}}/></div>)}</aside></div><div className="jj-nle-timeline"><div className="jj-ruler">{['00:00','00:05','00:10','00:15','00:20','00:25'].map(t=><span key={t}>{t}</span>)}</div>{['V3','V2','V1','A1','A2'].map((t,n)=><div className="jj-nle-track" key={t}><small>{t}</small>{Array.from({length:5-n%2},(_,i)=><div key={i} style={{flex:1+(i%3)}}>{n===2?<img src={clip.poster} alt=""/>:n<2?'◆': '▂▅▃▆▂▅▃'}</div>)}</div>)}<b className={playing?'':'paused'}/></div><small className="jj-demo-label">Editing workspace simulation · actual finished Honest Townhall trailer</small></div>
 :step===2?<div className="jj-yt"><div className="jj-yt-top"><span className="jj-yt-logo">▶</span><strong>Studio</strong><span>CONTENT STRATEGY / DEMO</span></div><div className="jj-yt-body"><aside>{topics.map((t,i)=><button key={t} aria-pressed={strategy===i} onClick={()=>setStrategy(i)}>{t}</button>)}</aside><div className="jj-yt-panel" key={strategy}><h3>{topics[strategy]}</h3>{strategy===0?<><div className="jj-yt-metrics"><span>Audience interests</span><span>Returning viewers</span><span>Watch behavior</span></div><div className="jj-audience-bars">{['Podcast interviews','Entertainment','Short-form clips','Behind the scenes'].map((s,i)=><div key={s}><span>{s}</span><i style={{width:(85-i*16)+'%'}}/></div>)}</div></>:strategy===1?<><div className="jj-title-preview"><img src={clip.poster} alt="Trailer thumbnail"/><div><small>VIDEO TITLE / HOOK</small><strong>What makes this story worth watching?</strong><span>Title clarity · Search intent · Curiosity</span></div></div><div className="jj-retention"><svg viewBox="0 0 300 70"><path d="M0 5 Q20 35 45 30 T100 40 T180 45 T300 60" fill="none" stroke="#d9fa79" strokeWidth="3"/></svg><small>Illustrative retention curve</small></div></>:strategy===2?<><div className="jj-thumbnail-test">{projects[0].items.slice(0,2).map((p,i)=><div key={p.title}><img src={p.poster} alt="Portfolio thumbnail reference"/><span>REFERENCE {i+1}</span><i style={{width:(65+i*20)+'%'}}/></div>)}</div><small>Thumbnail composition · Visual hierarchy · CTR testing concept</small></>:<><div className="jj-keywords">{['Podcast','Interview','Honest Townhall','Highlights'].map((s,i)=><span key={s} style={{animationDelay:i*.15+'s'}}>{s}</span>)}</div><div className="jj-publish-list">{['Metadata','Description','Publishing schedule','Search discovery'].map(s=><div key={s}>✓ {s}</div>)}</div></>}<small className="jj-demo-label">YouTube Studio-inspired demonstration · no actual analytics or test results</small></div></div></div>
 :<div className="jj-launch"><div className="jj-launch-orbit"><div className="jj-launch-desktop"><img src={clip.poster} alt="Honest Townhall trailer"/><span>▶ &nbsp; FULL TRAILER</span></div><div className="jj-launch-phone"><img src={projects[1].items[0].poster} alt="Honest Townhall short"/><span>♥<br/>↗</span></div><div className="jj-launch-chip">✓ EDITED</div><div className="jj-launch-chip second">✓ OPTIMIZED</div></div><h3>Made to be watched.<br/><em>Built to be found.</em></h3><a className="jj-pill" href="#work">Explore the finished work ↓</a></div>}
 </div><div className="jj-process-footer"><span>JOEL / CREATE</span><span>＋</span><span>JONAS / OPTIMIZE</span><a href="#work">See the real work ↓</a></div></div></section>
}
function GrowthCounter(){const ref=useRef<HTMLSpanElement>(null);const [count,setCount]=useState(427000);useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const el=ref.current;if(!el)return;let frame=0;const observer=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)return;observer.disconnect();const start=performance.now();const tick=(now:number)=>{const p=Math.min(1,(now-start)/1400);setCount(Math.round(427000*(1-Math.pow(1-p,3))));if(p<1)frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick)});observer.observe(el);return()=>{observer.disconnect();cancelAnimationFrame(frame)}},[]);return <span ref={ref}>{count.toLocaleString('en-US')}+</span>}

export function VisualPortfolio() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active,setActive] = useState<Project|null>(null);
  const open = (p:Project)=>{setActive(p);dialog.current?.showModal()};
  const close = ()=>{dialog.current?.close();setActive(null)};
  return <div className="jj">
    <Seo title="Joel & Jonas — Creative Production & Digital Growth" description="Two brothers. One digital team. Cinematic video production, content strategy, YouTube SEO and audience growth."/>
    <header className="jj-nav"><a href="#home" className="jj-brand">joel<span>&</span>jonas.</a><nav aria-label="Main navigation"><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a></nav><a className="jj-pill" href="#contact">Let's talk <ArrowUpRight size={16}/></a></header>
    <main id="home">
      <section className="jj-sketch" id="about">
  <div className="jj-sketch-inner">
    <p className="jj-sketch-index">FIELD NOTES / 001 — THE PEOPLE BEHIND THE WORK</p>
    <h1>Meet <span>them<svg viewBox="0 0 260 25" aria-hidden="true"><path d="M4 15 Q110 -3 254 12 M22 22 Q130 9 239 19"/></svg></span>.</h1>
    <div className="jj-sketch-stage">
      <article className="jj-paper jj-paper-joel">
        <span className="jj-tape" aria-hidden="true"/>
        <img src="https://images.pexels.com/photos/40056494/pexels-photo-40056494.jpeg" alt="Sudeep Joel" fetchPriority="high"/>
        <h2>Joel<span>01 / CREATIVE</span></h2>
        <p>Video editing · Motion graphics<br/>Cinematic storytelling</p>
        <FounderMotion/><svg className="jj-founder-motion jj-create-motion" viewBox="0 0 142 110" role="img" aria-label="Joel: animated video editing timeline"><rect x="1" y="1" width="140" height="108" rx="9" fill="#191c20" stroke="#454b46"/><text x="12" y="19" fontSize="10" fill="#d9fa79" fontWeight="bold">JOEL / CREATE</text><rect x="12" y="29" width="118" height="34" rx="3" fill="#30353a"/><path d="M64 36 V56 L80 46Z" fill="#d9fa79"/><g fill="#7985ae"><rect x="12" y="70" width="35" height="8" rx="2"/><rect x="50" y="70" width="48" height="8" rx="2"/><rect x="101" y="70" width="29" height="8" rx="2"/></g><g fill="#a58abd"><rect x="12" y="82" width="66" height="8" rx="2"/><rect x="81" y="82" width="49" height="8" rx="2"/></g><path d="M12 95 H130" stroke="#d9fa79" strokeDasharray="2 3"/><path className="jj-sig-playhead" d="M17 66 V100" stroke="white"/></svg>
        <svg className="jj-panel-arrow jj-panel-arrow-left" viewBox="0 0 44 30" aria-hidden="true"><path d="M2 23 Q19 2 40 13 M30 5 L40 13 29 20"/></svg><span className="jj-note-hand jj-left-note">makes it<br/>worth watching!</span>
        <svg className="jj-doodle jj-left-arrow" viewBox="0 0 100 70" aria-hidden="true"><path d="M4 5 Q12 55 89 52 M70 39 L91 52 73 64"/></svg>
      </article>
      <div className="jj-sketch-center"><span className="jj-amp">&amp;</span><span>two brothers.<br/>one big idea.</span><svg className="jj-doodle" viewBox="0 0 120 35" aria-hidden="true"><path d="M3 15 Q30 30 58 13 T117 12 M12 26 Q58 35 108 22"/></svg></div>
      <article className="jj-paper jj-paper-jonas">
        <span className="jj-tape" aria-hidden="true"/>
        <img src="https://images.pexels.com/photos/40057108/pexels-photo-40057108.png" alt="Sushanth Jonas" fetchPriority="high"/>
        <h2>Jonas<span>02 / STRATEGY</span></h2>
        <p>SEO · Content strategy<br/>Audience growth</p>
        <FounderMotion optimize/><svg className="jj-founder-motion jj-optimize-motion" viewBox="0 0 142 110" role="img" aria-label="Jonas: illustrative optimization graph"><rect x="1" y="1" width="140" height="108" rx="9" fill="#191c20" stroke="#454b46"/><text x="12" y="19" fontSize="10" fill="#d9fa79" fontWeight="bold">JONAS / OPTIMIZE</text><path d="M14 45 H130 M14 65 H130 M14 85 H130" stroke="#ffffff15"/><path className="jj-sig-chart" d="M14 90 L33 78 50 82 71 61 89 67 110 40 130 29" stroke="#d9fa79" fill="none" strokeWidth="2.5"/><text x="14" y="102" fontSize="6" fill="#a4aaa2">STRATEGY / ILLUSTRATIVE</text></svg>
        <svg className="jj-panel-arrow jj-panel-arrow-right" viewBox="0 0 44 30" aria-hidden="true"><path d="M2 23 Q19 2 40 13 M30 5 L40 13 29 20"/></svg><span className="jj-note-hand jj-right-note">gets it<br/>discovered!</span>
        <svg className="jj-doodle jj-right-arrow" viewBox="0 0 100 70" aria-hidden="true"><path d="M96 5 Q88 55 11 52 M30 39 L9 52 27 64"/></svg>
      </article>
    </div>
    <div className="jj-sketch-bottom"><p>We create content <strong>people want to watch.</strong><br/>And strategies that help it <strong>reach the right people.</strong></p><a href="#process" className="jj-sketch-cta">See how we work <span>↓</span></a></div>
  </div>
</section>
      <Workflow/>
      <section id="work" className="jj-wrap jj-section"><p className="jj-kicker">02 / Selected work</p><h2>Work that <em>speaks.</em></h2><div className="jj-project-head"><div><p className="jj-kicker">Podcast / Entertainment</p><h3>Honest Townhall</h3></div><p>From cinematic episode trailers to platform-native short-form storytelling.</p></div>
      <div className="jj-credits"><div><Film/><strong>Sudeep Joel</strong><span>Video editing · Motion graphics · Creative production</span></div><div><Search/><strong>Sushanth Jonas</strong><span>SEO · Content strategy for these videos</span></div></div>
      {!base && <p className="jj-note">Video previews are awaiting media configuration. <a href="https://sudeepjoelbayye.netlify.app/#work">View the original portfolio.</a></p>}
      {projects.map(g=><div className="jj-gallery" key={g.prefix}><div className="jj-gallery-head"><h4>{g.title}</h4><span>{g.vertical?'9:16':'16:9'} / 03 PROJECTS</span></div><div className={'jj-grid '+(g.vertical?'jj-vertical':'')}>{g.items.map(p=><Tile key={p.title} item={p} open={open}/>)}</div></div>)}
      </section>
      <section className="jj-wrap jj-section" id="jgi"><p className="jj-kicker">03 / Our own media platform</p><h2>Built from <em>zero.</em></h2><div className="jj-case"><div><p className="jj-stat"><GrowthCounter/></p><small>Subscriber milestone / December 2026</small><h3>Joel's Gospel Inspirations</h3><p>Creative storytelling meets YouTube strategy, publishing and audience development.</p><a className="jj-pill" href="https://www.youtube.com/@joelsgospelinspirations">Explore channel <ArrowUpRight size={16}/></a></div><a href="https://www.youtube.com/@joelsgospelinspirations"><img loading="lazy" src="/Images/JGI/Channel_English.png" alt="Joel's Gospel Inspirations English channel"/></a></div><div className="jj-grid">{['uHoplug1-9Q','DxCFSudvr-k','tyRBPwLi3yo'].map(id=><a className="jj-tile" key={id} href={'https://www.youtube.com/watch?v='+id} target="_blank" rel="noreferrer"><img loading="lazy" src={'https://img.youtube.com/vi/'+id+'/hqdefault.jpg'} alt="JGI video"/><span className="jj-tile-label"><Play/>Watch video</span></a>)}</div></section>
      <section id="services" className="jj-wrap jj-section"><p className="jj-kicker">04 / Capabilities</p><h2>Two disciplines.<br/><em>One direction.</em></h2><div className="jj-services">{capabilities.map((c,i)=>{const Icon=[Film,Search,Layers,ChartNoAxesCombined][i];return <article key={c.number}><div className={"jj-cap-visual jj-cap-"+i}><Icon size={32}/><div>{[0,1,2,3,4].map(n=><i key={n} style={{animationDelay:n*.12+"s"}}/>)}</div></div><small>{c.number}</small><h3>{c.title}</h3><p>{c.services.slice(0,3).join(' · ')}</p></article>})}</div></section>
      <section id="contact" className="jj-wrap jj-section jj-contact"><p className="jj-kicker">05 / Start a conversation</p><h2>Let's make<br/><em>something matter.</em></h2><a className="jj-pill" href="mailto:collabs.joelsgospel@gmail.com">Start a project <ArrowUpRight size={20}/></a><p>collabs.joelsgospel@gmail.com</p></section>
    </main><footer className="jj-wrap jj-footer"><a className="jj-brand" href="#home">joel<span>&</span>jonas.</a><span>Creative production / Digital growth</span><a href="#home">Back to top ↑</a></footer>
    <dialog ref={dialog} className="jj-dialog" onClose={()=>setActive(null)} onClick={e=>{if(e.target===dialog.current)close()}}>{active && <div><button className="jj-close" onClick={close} aria-label="Close video"><X/></button><video src={active.src} poster={active.poster} controls autoPlay playsInline/><h3>{active.title}</h3><p>Joel — Creative production · Jonas — SEO & content strategy</p></div>}</dialog>
  </div>;
}
