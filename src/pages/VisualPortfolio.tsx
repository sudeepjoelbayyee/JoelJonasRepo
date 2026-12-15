import { useRef, useState } from 'react';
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
        <svg className="jj-doodle jj-film-doodle" viewBox="0 0 160 130" aria-hidden="true"><path d="M14 35 L125 38 128 105 12 102 Z M13 34 L24 12 139 26 126 40 M42 15 L32 36 M75 19 L64 38 M108 23 L96 39 M60 53 L60 87 90 70 Z M140 51 l13 -12 M143 64 l15 0 M135 76 l15 9"/></svg>
        <span className="jj-note-hand jj-left-note">makes it<br/>worth watching!</span>
        <svg className="jj-doodle jj-left-arrow" viewBox="0 0 100 70" aria-hidden="true"><path d="M4 5 Q12 55 89 52 M70 39 L91 52 73 64"/></svg>
      </article>
      <div className="jj-sketch-center"><span className="jj-amp">&amp;</span><span>two brothers.<br/>one big idea.</span><svg className="jj-doodle" viewBox="0 0 120 35" aria-hidden="true"><path d="M3 15 Q30 30 58 13 T117 12 M12 26 Q58 35 108 22"/></svg></div>
      <article className="jj-paper jj-paper-jonas">
        <span className="jj-tape" aria-hidden="true"/>
        <img src="https://images.pexels.com/photos/40057108/pexels-photo-40057108.png" alt="Sushanth Jonas" fetchPriority="high"/>
        <h2>Jonas<span>02 / STRATEGY</span></h2>
        <p>SEO · Content strategy<br/>Audience growth</p>
        <svg className="jj-doodle jj-growth-doodle" viewBox="0 0 160 130" aria-hidden="true"><path d="M14 12 L12 111 149 113 M26 94 L58 67 83 79 137 23 M109 24 L138 21 138 49 M30 110 L30 88 M58 110 L58 80 M86 110 L86 91 M115 110 L115 65"/><circle cx="44" cy="28" r="17"/><path d="M56 41 L72 56"/></svg>
        <span className="jj-note-hand jj-right-note">gets it<br/>discovered!</span>
        <svg className="jj-doodle jj-right-arrow" viewBox="0 0 100 70" aria-hidden="true"><path d="M96 5 Q88 55 11 52 M30 39 L9 52 27 64"/></svg>
      </article>
    </div>
    <div className="jj-sketch-bottom"><p>We make stories <strong>worth watching.</strong><br/>And strategies that get them <strong>seen.</strong></p><a href="#work" className="jj-sketch-cta">Enough about us. See the work <span>↓</span></a></div>
  </div>
</section>
      <section id="work" className="jj-wrap jj-section"><p className="jj-kicker">02 / Selected work</p><h2>Work that <em>speaks.</em></h2><div className="jj-project-head"><div><p className="jj-kicker">Podcast / Entertainment</p><h3>Honest Townhall</h3></div><p>From cinematic episode trailers to platform-native short-form storytelling.</p></div>
      <div className="jj-credits"><div><Film/><strong>Sudeep Joel</strong><span>Video editing · Motion graphics · Creative production</span></div><div><Search/><strong>Sushanth Jonas</strong><span>SEO · Content strategy for these videos</span></div></div>
      {!base && <p className="jj-note">Video previews are awaiting media configuration. <a href="https://sudeepjoelbayye.netlify.app/#work">View the original portfolio.</a></p>}
      {projects.map(g=><div className="jj-gallery" key={g.prefix}><div className="jj-gallery-head"><h4>{g.title}</h4><span>{g.vertical?'9:16':'16:9'} / 03 PROJECTS</span></div><div className={'jj-grid '+(g.vertical?'jj-vertical':'')}>{g.items.map(p=><Tile key={p.title} item={p} open={open}/>)}</div></div>)}
      </section>
      <section className="jj-wrap jj-section" id="jgi"><p className="jj-kicker">03 / Our own media platform</p><h2>Built from <em>zero.</em></h2><div className="jj-case"><div><p className="jj-stat">400K+</p><h3>Joel's Gospel Inspirations</h3><p>Creative storytelling meets YouTube strategy, publishing and audience development.</p><a className="jj-pill" href="https://www.youtube.com/@joelsgospelinspirations">Explore channel <ArrowUpRight size={16}/></a></div><a href="https://www.youtube.com/@joelsgospelinspirations"><img loading="lazy" src="/Images/JGI/Channel_English.png" alt="Joel's Gospel Inspirations English channel"/></a></div><div className="jj-grid">{['uHoplug1-9Q','DxCFSudvr-k','tyRBPwLi3yo'].map(id=><a className="jj-tile" key={id} href={'https://www.youtube.com/watch?v='+id} target="_blank" rel="noreferrer"><img loading="lazy" src={'https://img.youtube.com/vi/'+id+'/hqdefault.jpg'} alt="JGI video"/><span className="jj-tile-label"><Play/>Watch video</span></a>)}</div></section>
      <section id="services" className="jj-wrap jj-section"><p className="jj-kicker">04 / Capabilities</p><h2>Two disciplines.<br/><em>One direction.</em></h2><div className="jj-services">{capabilities.map((c,i)=>{const Icon=[Film,Search,Layers,ChartNoAxesCombined][i];return <article key={c.number}><Icon size={32}/><small>{c.number}</small><h3>{c.title}</h3><p>{c.services.join(' · ')}</p></article>})}</div></section>
      <section id="contact" className="jj-wrap jj-section jj-contact"><p className="jj-kicker">05 / Start a conversation</p><h2>Let's make<br/><em>something matter.</em></h2><a className="jj-pill" href="mailto:collabs.joelsgospel@gmail.com">Start a project <ArrowUpRight size={20}/></a><p>collabs.joelsgospel@gmail.com</p></section>
    </main><footer className="jj-wrap jj-footer"><a className="jj-brand" href="#home">joel<span>&</span>jonas.</a><span>Creative production / Digital growth</span><a href="#home">Back to top ↑</a></footer>
    <dialog ref={dialog} className="jj-dialog" onClose={()=>setActive(null)} onClick={e=>{if(e.target===dialog.current)close()}}>{active && <div><button className="jj-close" onClick={close} aria-label="Close video"><X/></button><video src={active.src} poster={active.poster} controls autoPlay playsInline/><h3>{active.title}</h3><p>Joel — Creative production · Jonas — SEO & content strategy</p></div>}</dialog>
  </div>;
}
