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
  const hero = projects[0].items[0];
  return <div className="jj">
    <Seo title="Joel & Jonas — Creative Production & Digital Growth" description="Two brothers. One digital team. Cinematic video production, content strategy, YouTube SEO and audience growth."/>
    <header className="jj-nav"><a href="#home" className="jj-brand">joel<span>&</span>jonas.</a><nav aria-label="Main navigation"><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a></nav><a className="jj-pill" href="#contact">Let's talk <ArrowUpRight size={16}/></a></header>
    <main id="home">
      <section className="jj-hero">
        <div className="jj-hero-media">{hero.poster && <img src={hero.poster} alt=""/>}{hero.src && <video src={hero.src} muted autoPlay loop playsInline preload="metadata"/>}</div>
        <div className="jj-wrap jj-hero-copy"><p className="jj-kicker">Independent creative & growth studio / 01</p><h1>Made to<br/>be <em>seen.</em></h1><p>We create stories worth watching.<br/>And strategies that get them discovered.</p><a className="jj-pill" href="#work">Explore our work <ArrowUpRight size={18}/></a></div>
        <div className="jj-hero-foot"><span>CREATIVE PRODUCTION</span><span>CONTENT STRATEGY</span><span>DIGITAL GROWTH</span></div>
      </section>
      <section id="work" className="jj-wrap jj-section"><p className="jj-kicker">02 / Selected work</p><h2>Work that <em>speaks.</em></h2><div className="jj-project-head"><div><p className="jj-kicker">Podcast / Entertainment</p><h3>Honest Townhall</h3></div><p>From cinematic episode trailers to platform-native short-form storytelling.</p></div>
      <div className="jj-credits"><div><Film/><strong>Sudeep Joel</strong><span>Video editing · Motion graphics · Creative production</span></div><div><Search/><strong>Sushanth Jonas</strong><span>SEO · Content strategy for these videos</span></div></div>
      {!base && <p className="jj-note">Video previews are awaiting media configuration. <a href="https://sudeepjoelbayye.netlify.app/#work">View the original portfolio.</a></p>}
      {projects.map(g=><div className="jj-gallery" key={g.prefix}><div className="jj-gallery-head"><h4>{g.title}</h4><span>{g.vertical?'9:16':'16:9'} / 03 PROJECTS</span></div><div className={'jj-grid '+(g.vertical?'jj-vertical':'')}>{g.items.map(p=><Tile key={p.title} item={p} open={open}/>)}</div></div>)}
      </section>
      <section className="jj-wrap jj-section" id="jgi"><p className="jj-kicker">03 / Our own media platform</p><h2>Built from <em>zero.</em></h2><div className="jj-case"><div><p className="jj-stat">400K+</p><h3>Joel's Gospel Inspirations</h3><p>Creative storytelling meets YouTube strategy, publishing and audience development.</p><a className="jj-pill" href="https://www.youtube.com/@joelsgospelinspirations">Explore channel <ArrowUpRight size={16}/></a></div><a href="https://www.youtube.com/@joelsgospelinspirations"><img loading="lazy" src="/Images/JGI/Channel_English.png" alt="Joel's Gospel Inspirations English channel"/></a></div><div className="jj-grid">{['uHoplug1-9Q','DxCFSudvr-k','tyRBPwLi3yo'].map(id=><a className="jj-tile" key={id} href={'https://www.youtube.com/watch?v='+id} target="_blank" rel="noreferrer"><img loading="lazy" src={'https://img.youtube.com/vi/'+id+'/hqdefault.jpg'} alt="JGI video"/><span className="jj-tile-label"><Play/>Watch video</span></a>)}</div></section>
      <section id="services" className="jj-wrap jj-section"><p className="jj-kicker">04 / Capabilities</p><h2>Two disciplines.<br/><em>One direction.</em></h2><div className="jj-services">{capabilities.map((c,i)=>{const Icon=[Film,Search,Layers,ChartNoAxesCombined][i];return <article key={c.number}><Icon size={32}/><small>{c.number}</small><h3>{c.title}</h3><p>{c.services.join(' · ')}</p></article>})}</div></section>
      <section id="about" className="jj-wrap jj-section"><p className="jj-kicker">05 / The founders</p><h2>Brothers by birth.<br/><em>Partners by design.</em></h2><div className="jj-founders"><article><img className="jj-founder-portrait" src="https://images.pexels.com/photos/40056494/pexels-photo-40056494.jpeg" alt="Sudeep Joel" loading="lazy"/><span>J / 01</span><h3>Sudeep Joel</h3><p>Creative & production</p><p>Editing, motion graphics and cinematic storytelling.</p><a href="https://sudeepjoelbayye.netlify.app/">Personal portfolio <ArrowUpRight size={16}/></a></article><article><img className="jj-founder-portrait" src="https://images.pexels.com/photos/40057108/pexels-photo-40057108.png" alt="Sushanth Jonas" loading="lazy"/><span>J / 02</span><h3>Sushanth Jonas</h3><p>Digital strategy & growth</p><p>SEO, content strategy, audience development and analytics.</p></article></div></section>
      <section id="contact" className="jj-wrap jj-section jj-contact"><p className="jj-kicker">06 / Start a conversation</p><h2>Let's make<br/><em>something matter.</em></h2><a className="jj-pill" href="mailto:collabs.joelsgospel@gmail.com">Start a project <ArrowUpRight size={20}/></a><p>collabs.joelsgospel@gmail.com</p></section>
    </main><footer className="jj-wrap jj-footer"><a className="jj-brand" href="#home">joel<span>&</span>jonas.</a><span>Creative production / Digital growth</span><a href="#home">Back to top ↑</a></footer>
    <dialog ref={dialog} className="jj-dialog" onClose={()=>setActive(null)} onClick={e=>{if(e.target===dialog.current)close()}}>{active && <div><button className="jj-close" onClick={close} aria-label="Close video"><X/></button><video src={active.src} poster={active.poster} controls autoPlay playsInline/><h3>{active.title}</h3><p>Joel — Creative production · Jonas — SEO & content strategy</p></div>}</dialog>
  </div>;
}
