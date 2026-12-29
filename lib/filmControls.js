// Scrolling, chapter cuts, play bar and loading rail: the same code as the HTML site.
// The menu and contact form are React components instead.
export default function startFilmControls() {
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const hd=$('#top');

/* bottom rail: chapters, position, play */
const chs=$$('[data-ch]'),tr=$('#tr'),dot=$('#tr i'),now=$('#now');
tr.insertAdjacentHTML('beforeend',chs.map(c=>`<a href="#${c.id}" aria-label="${c.dataset.ch}"></a>`).join(''));
const ticks=$$('#tr a'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const max=()=>document.documentElement.scrollHeight-innerHeight;
const lay=()=>{const m=max();ticks.forEach((t,i)=>t.style.left=Math.min(100,chs[i].offsetTop/m*100)+'%')};
const spy=()=>{const y=scrollY;dot.style.left=y/max()*100+'%';
  let c=null;for(const s of chs)if(s.offsetTop<=y+innerHeight*.5)c=s;
  now.textContent=c?c.dataset.ch:'Start';
  const g=!c?'':c.offsetTop<$('#strategy').offsetTop?'#services':'#'+c.id;
  $$('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')===g));
  if(document.body.classList.contains('nofilm')){let s=$('main>section');for(const q of $$('main>section'))if(q.offsetTop<=y+innerHeight*.1)s=q;
    document.body.style.setProperty('--set',getComputedStyle(s).getPropertyValue('--c'));for(const b of[hd,$('#bar')])b.style.setProperty('--nav',s.classList.contains('dk')?'#2b0d12':'#fff3e2');hd.dataset.tone=s.id==='logo'?'main':s.classList.contains('dk')?'amber':''}};
addEventListener('scroll',spy,{passive:true});addEventListener('resize',()=>{lay();spy()});lay();spy();

/* jumping between chapters is a film cut, not a fast scroll */
const cut=$('#cut');let busy=false;
const at=el=>Math.min(max(),el.offsetTop+(el.id==='contact'?el.firstElementChild.offsetTop:0));
const go=el=>{const y=at(el);stop();
  if(calm||Math.abs(y-scrollY)<innerHeight*.4){scrollTo(0,y);return}
  if(busy)return;busy=true;
  cut.style.background=getComputedStyle(el).getPropertyValue('--c');cut.classList.remove('out');cut.classList.add('on');
  setTimeout(()=>{scrollTo(0,y);window.film?.snap();setTimeout(()=>{cut.classList.add('out');cut.classList.remove('on');busy=false},120)},400)};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;
  const el=document.getElementById(a.getAttribute('href').slice(1));if(!el)return;e.preventDefault();go(el);history.replaceState(null,'','#'+el.id)});
if(location.hash.length>1){const el=document.getElementById(location.hash.slice(1));if(el)requestAnimationFrame(()=>scrollTo(0,at(el)))}

/* play: the page scrolls itself, any touch or key hands it back */
let on=false,last=0,pos=0;const pb=$('#play');
const step=t=>{if(!on)return;const dt=Math.min(.05,(t-last)/1000);last=t;pos+=innerHeight*.4*dt;scrollTo(0,pos);if(pos>=max())return stop();requestAnimationFrame(step)};
const start=()=>{on=true;pos=scrollY>=max()-4?0:scrollY;last=performance.now();pb.classList.add('on');pb.setAttribute('aria-label','Pause the tour');requestAnimationFrame(step)};
function stop(){on=false;pb.classList.remove('on');pb.setAttribute('aria-label','Play the tour')}
pb.addEventListener('click',()=>on?stop():start());$('#play1').addEventListener('click',start);
for(const x of['wheel','touchmove'])addEventListener(x,()=>on&&stop(),{passive:true});
addEventListener('keydown',e=>{if(on&&!e.target.closest('#play,#play1'))stop()});

/* loading rail, drawn to the screen size; film.js reports real progress */
const lp=$('#lp'),lb=$('#lb'),L=$('#load');let target=0,shown=0,done=null,t0=performance.now();
const rail=()=>{const w=innerWidth,h=innerHeight,d=`M-40 ${h*.2}C${w*.22} ${h*.2} ${w*.2} ${h*.5} ${w*.46} ${h*.47}S${w*.7} ${h*.3} ${w*.9} ${h*.42}`;lp.setAttribute('d',d);$('#lp2').setAttribute('d',d);$('#lp2').setAttribute('transform','translate(0 9)')};
rail();addEventListener('resize',rail);
let fall=0,lt=t0;
const draw=t=>{const dt=Math.min(.05,(t-lt)/1000);lt=t;
  const cap=Math.min(1,(t-t0)/1900);shown+=(Math.min(target,cap)-shown)*Math.min(1,dt*7);if(target>=1&&cap>=1&&shown>.985)shown=1;
  const n=lp.getTotalLength(),p=lp.getPointAtLength(n*shown),q=lp.getPointAtLength(Math.max(0,n*shown-2));
  let x=p.x,y=p.y-24;if(shown===1){fall+=dt;x+=fall*260;y+=1500*fall*fall-120*fall}
  lb.setAttribute('transform',`translate(${x} ${y}) rotate(${n*shown/22*57.3+fall*500})`);
  $('#ln').textContent='Setting the stage, '+Math.round(shown*100)+'%';
  if(fall>.75||calm&&shown===1){L.classList.add('off');done&&done();return}
  requestAnimationFrame(draw)};
requestAnimationFrame(draw);
window.loader={set:p=>target=Math.max(target,p),finish:f=>{done=f;target=1},fail:()=>{document.body.classList.add('nofilm');target=1}};
setTimeout(()=>{if(!window.film)loader.fail()},20000);
}
