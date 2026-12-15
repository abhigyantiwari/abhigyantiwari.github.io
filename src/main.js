import { certifications } from './certifications.js';

const iconNames = {'Python':'python','TypeScript':'typescript','JavaScript':'javascript','Django':'django','React':'react','Spring Boot':'springboot','PostgreSQL':'postgresql','Redis':'redis','Elasticsearch':'elasticsearch','Docker':'docker','LangGraph':'langgraph','Qiskit':'qiskit','Alchemy':'alchemy','GitLab':'gitlab','Jenkins':'jenkins','MySQL':'mysql'};
const genericIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></svg>';
document.querySelectorAll('[data-stack]').forEach(group => {
  group.setAttribute('aria-label','Technology stack');
  for(const name of group.dataset.stack.split(',')) {
    const badge = document.createElement('span'); badge.className='tech';
    badge.innerHTML=iconNames[name] ? `<img src="/icons/${iconNames[name]}.svg" alt="" width="17" height="17" loading="lazy">` : genericIcon;
    badge.append(document.createTextNode(name)); group.append(badge);
  }
});
document.querySelectorAll('[data-certs]').forEach(list => {
  const from=Number(list.dataset.certs);
  for (const [title,issuer,url] of certifications.slice(from,from+Number(list.dataset.count))) {
    const link=document.createElement('a');link.className='credential';link.href=url;link.target='_blank';link.rel='noopener noreferrer';
    const meta=document.createElement('span');meta.className='issuer';meta.textContent=issuer;
    const heading=document.createElement('h3');heading.textContent=title;
    const arrow=document.createElement('span');arrow.className='credential-arrow';arrow.textContent='↗';arrow.setAttribute('aria-hidden','true');
    link.append(meta,heading,arrow);list.append(link);
  }
});

const journey=document.querySelector('#journey');
const panels=[...journey.querySelectorAll('.panel')];
const names=panels.map(panel => panel.dataset.label || ({intro:'Intro',about:'About',career:'Career',beatai:'BeatAI',beatbuy:'BeatBuy',tagifiles:'Tagifiles','diamond-place':'Diamond Place',learning:'Learning',foundations:'Foundations','data-design':'Data & design',contact:'Contact'})[panel.id]);
const previous=document.querySelector('#previous');const next=document.querySelector('#next');
const track=document.querySelector('.chapter-track');
let active=0;
panels.forEach((panel,i)=>{const a=document.createElement('a');a.href=`#${panel.id}`;a.setAttribute('aria-label',`${names[i]}, chapter ${i+1}`);track.append(a)});
const dots=[...track.children];
function update(){
  active=Math.max(0,Math.min(panels.length-1,Math.round(journey.scrollLeft/journey.clientWidth)));
  document.querySelector('#chapter-status').innerHTML=`<span class="status-label">${names[active]} · </span>${active+1} / ${panels.length}`;
  previous.disabled=active===0;next.disabled=active===panels.length-1;
  dots.forEach((dot,i)=>{if(i===active)dot.setAttribute('aria-current','step');else dot.removeAttribute('aria-current')});
  document.querySelectorAll('.site-header nav a').forEach(link=>{if(link.hash===`#${panels[active].dataset.group}`)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
}
function go(index,updateHash=true){
  index=Math.max(0,Math.min(panels.length-1,index));
  journey.scrollTo({left:index*journey.clientWidth,behavior:'instant'});
  update();
  if(updateHash)history.replaceState(null,'',`#${panels[index].id}`);
}
previous.addEventListener('click',()=>go(active-1));next.addEventListener('click',()=>go(active+1));
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]'); if(!link)return;
  const index=panels.findIndex(panel=>`#${panel.id}`===link.hash);
  if(index<0)return;event.preventDefault();go(index);
});
// Vertical wheels move one horizontal chapter. Trackpads keep native sideways panning.
let wheelLockedUntil=0;
journey.addEventListener('wheel',event=>{
  if(event.ctrlKey||Math.abs(event.deltaX)>Math.abs(event.deltaY)||!event.deltaY)return;
  event.preventDefault();const now=performance.now();
  if(now<wheelLockedUntil)return;
  if(Math.abs(event.deltaY)<8)return;
  go(active+Math.sign(event.deltaY));wheelLockedUntil=now+450;
},{passive:false});
document.addEventListener('keydown',event=>{
  if(event.altKey||event.ctrlKey||event.metaKey||event.target.matches('input,textarea,select,[contenteditable="true"]'))return;
  if(event.key==='ArrowRight'||event.key==='PageDown'){event.preventDefault();go(active+1)}
  if(event.key==='ArrowLeft'||event.key==='PageUp'){event.preventDefault();go(active-1)}
  if(event.key==='Home'){event.preventDefault();go(0)}
  if(event.key==='End'){event.preventDefault();go(panels.length-1)}
});
// Tab to content in a different chapter brings that chapter into view.
journey.addEventListener('focusin',event=>{const panel=event.target.closest('.panel');if(panel)go(panels.indexOf(panel))});
let frame=0;journey.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update)},{passive:true});
window.addEventListener('hashchange',()=>{const i=panels.findIndex(p=>`#${p.id}`===location.hash);if(i>=0)go(i,false)});
let lastWidth=journey.clientWidth;
new ResizeObserver(()=>{if(journey.clientWidth!==lastWidth){lastWidth=journey.clientWidth;go(active,false)}}).observe(journey);
const initial=panels.findIndex(p=>`#${p.id}`===location.hash);go(initial<0?0:initial,false);
