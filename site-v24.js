'use strict';
const menu=document.querySelector('.menu'),nav=document.querySelector('#navigation');
if(menu&&nav){const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}})}
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.section').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal-ready');observer.observe(el)}})}
const form=document.querySelector('#contact-form');if(form){const type=new URLSearchParams(location.search).get('type');if(type&&Array.from(form.elements.type.options).some(o=>o.value.toLowerCase()===type.toLowerCase()))form.elements.type.value=Array.from(form.elements.type.options).find(o=>o.value.toLowerCase()===type.toLowerCase()).value;const status=document.querySelector('#form-status'),submit=form.querySelector('button[type=submit]');form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity())return;if(location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname)){status.textContent='Enquiries can only be submitted on the deployed Netlify website.';status.className='error';return;}submit.disabled=true;submit.textContent='Sending…';status.textContent='';status.className='';try{const res=await fetch(form.action,{method:'POST',body:new URLSearchParams(new FormData(form)).toString(),headers:{'Content-Type':'application/x-www-form-urlencoded'}});if(!res.ok)throw new Error('Unable to send your enquiry. Please try again.');status.textContent='Thank you. Your enquiry has been submitted.';status.className='success';form.reset()}catch(err){status.textContent='We could not submit your enquiry. Please check your connection and try again.';status.className='error'}finally{submit.disabled=false;submit.textContent='Send enquiry ↗'}})}



const exhibitData=[["team", "Construction team at a commercial building site", "Construction", "Building and civil engineering.", "#0d2336", "#f3b764"], ["bridge", "Aerial concept of a bridge and highway interchange", "Infrastructure", "Connecting people and places.", "#285b58", "#bde0c8"], ["design", "Engineering professionals examining a site plan", "Engineering", "Turning plans into practical solutions.", "#75472f", "#ffcf87"], ["commercial", "Modern commercial building and technical inspection", "Property development", "Creating functional spaces for the future.", "#263e55", "#ffc479"], ["equipment", "Equipment and materials in an industrial logistics yard", "Logistics", "Coordinating resources and equipment.", "#344a48", "#e5c28a"]];
// Automatic motion; keyboard-accessible controls appear only on focus.
function motionCycle(stage,button,delay,advance,onState){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const hero=stage.classList.contains("exhibit");
 let stopped=reduce.matches, visible=false, hovered=false, timer, first=true;
 function sync(){clearTimeout(timer);const paused=stopped||!visible||hovered||document.hidden;onState(paused);button.textContent=stopped?'Play':'Pause';button.setAttribute('aria-label',(stopped?'Play ':'Pause ')+ (stage.id==='architectural-motion'?'architectural animation':'homepage slideshow and sculpture'));if(!paused)timer=setTimeout(()=>{first=false;advance();sync()},hero&&first?2200:delay);}
 button.addEventListener('click',()=>{stopped=!stopped;sync()});
 if(!hero&&matchMedia('(hover:hover) and (pointer:fine)').matches){stage.addEventListener('mouseenter',()=>{hovered=true;sync()});stage.addEventListener('mouseleave',()=>{hovered=false;sync()});}
 document.addEventListener('visibilitychange',sync);const change=()=>{stopped=reduce.matches;sync()};if(reduce.addEventListener)reduce.addEventListener('change',change);else if(reduce.addListener)reduce.addListener(change);
 if('IntersectionObserver' in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;sync()},{threshold:hero?.05:.2}).observe(stage);else visible=true;
 sync();
}
(()=>{const stage=document.querySelector('.exhibit');if(!stage)return;const img=document.querySelector('#exhibit-image'),title=document.querySelector('#exhibit-title'),desc=document.querySelector('#exhibit-description');let i=0;
const overlay=stage.querySelector('.sheet-overlay');
exhibitData.forEach(d=>{const preload=new Image();preload.src=d[0]+'-small.webp'});
function advance(){
 const old=img.currentSrc||img.src;overlay.replaceChildren();
 for(let n=0;n<4;n++){const strip=document.createElement('div');strip.className='sheet-strip';strip.style.setProperty('--n',n);strip.style.backgroundImage=`url("${old}")`;overlay.append(strip)}
 i=(i+1)%exhibitData.length;const d=exhibitData[i];stage.classList.remove('changing');void stage.offsetWidth;stage.classList.add('changing');
 img.srcset=d[0]+'-small.webp 720w, '+d[0]+'.webp 1600w';img.src=d[0]+'.webp';img.alt=d[1];title.textContent=d[2];desc.textContent=d[3];stage.style.setProperty('--scene',d[4]);stage.style.setProperty('--scene-accent',d[5]);
 setTimeout(()=>overlay.replaceChildren(),1900);
}
const sculpture=document.querySelector('#turntable-sculpture');
function setSculptureMotion(paused){
 stage.classList.toggle('paused',paused);
 if(!sculpture)return;
 const source=paused?'sculpture-turntable-still.webp':'sculpture-turntable.webp';
 if(sculpture.getAttribute('src')!==source)sculpture.src=source;
}
if(sculpture)sculpture.addEventListener('error',()=>{if(sculpture.getAttribute('src')!=='sculpture-turntable-still.webp')sculpture.src='sculpture-turntable-still.webp'});
motionCycle(stage,document.querySelector('#exhibit-access'),4500,advance,setSculptureMotion);})();
(()=>{const stage=document.querySelector('#architectural-motion');if(!stage)return;const scenes=[...stage.querySelectorAll('.ams-scene')];let i=0;function advance(){i=(i+1)%scenes.length;stage.classList.remove('running');scenes.forEach((scene,j)=>{scene.classList.toggle('active',i===j);scene.setAttribute('aria-hidden',String(i!==j))});void stage.offsetWidth;stage.classList.add('running')}
motionCycle(stage,document.querySelector('#ams-access'),5000,advance,paused=>{stage.classList.toggle('paused',paused);if(!paused)stage.classList.add('running')});})();
