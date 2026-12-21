/* app.js: lee CONFIG y construye la página. No contiene datos del negocio. */
(()=>{
const C=CONFIG,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const T={...C.negocio,...C.terminologia},tx=s=>String(s).replace(/\{(\w+)\}/g,(m,k)=>T[k]??m);
const get=(o,p)=>p.split('.').reduce((a,k)=>a&&a[k],o);
document.body.innerHTML=tx(document.body.innerHTML); // reemplaza {reserva}, {anios}...
$$('[data-c]').forEach(e=>e.textContent=tx(get(C,e.dataset.c)));
// Scroll suave: Lenis (inercia) si carga y no hay "reducir movimiento"; si no, scroll nativo suave. En táctil queda el scroll nativo.
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=x=>Math.max(0,Math.min(1,x));
const L=!RM&&typeof Lenis!=='undefined'?new Lenis({lerp:.09,smoothWheel:true,wheelMultiplier:1,autoRaf:false}):null;
const off=()=>$('#hd').offsetHeight+8;
const goTo=(t,o={})=>{const el=typeof t==='string'?$(t):t;if(!el)return;L?L.scrollTo(el,{offset:-off(),duration:1.3,easing:x=>1-Math.pow(1-x,4),...o}):el.scrollIntoView({behavior:RM?'auto':'smooth'})};
const pad=n=>String(n).padStart(2,'0'),hm=t=>pad(Math.floor(t/60))+':'+pad(t%60),mn=h=>{const[a,b]=h.split(':');return+a*60+ +b};
const key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,fmt=d=>`${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`;
const DN=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],DS=DN.map(x=>x.slice(0,3));
const wa=t=>`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;
const pic=(s,a)=>`<img src="${s}" alt="${a}" loading="lazy" width="300" height="400" onerror="this.remove()">`; // si falla, queda el placeholder CSS
// Hora de Buenos Aires sin importar el dispositivo
const now=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Argentina/Buenos_Aires',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return new Date(+p.year,p.month-1,+p.day,+p.hour,+p.minute)};

// Logo: precarga y hero
['#pre','#logoH'].forEach(s=>$(s).append($('#logo').content.cloneNode(true)));
L&&L.stop();const hide=()=>{$('#pre').classList.add('off');L&&L.start()};addEventListener('load',()=>setTimeout(hide,2600));setTimeout(hide,6000);

// Contenido dinámico
$('#call').href='tel:+'+C.whatsapp;$('#wa').href=wa(C.mensajes.hola);$('#maps').href=C.negocio.mapa;$('#mapa').src=C.negocio.mapaEmbed;
$('#foto').innerHTML=pic(C.imagenes.profesional,'Foto de '+C.negocio.nombre);$('#fachada').innerHTML=pic(C.imagenes.local,'Fachada del estudio');
$('#cards').innerHTML=C.servicios.map(s=>`<article class="card px sd" tabindex="0" role="button" aria-expanded="false"><span class="ph">${pic(s.img,s.n)}</span><div class="card-front"><p class="title">${s.n}</p></div><div class="card-back"><p>${s.d}</p></div></article>`).join('');
// Tarjetas: en táctil, 1.er toque muestra la descripción y 2.º toque vuelve al estado original. En escritorio manda el hover.
$$('.card').forEach(c=>{const t=()=>c.setAttribute('aria-expanded',c.classList.toggle('on'));c.onclick=()=>{if(!matchMedia('(hover:hover)').matches)t()};c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}});
$('#docs').innerHTML=C.docs.map(x=>`<li>${tx(x)}</li>`).join('');$('#pasos').innerHTML=C.pasos.map(x=>`<li>${tx(x)}</li>`).join('');
$('#hrs').innerHTML=[1,2,3,4,5,6,0].map(d=>`<div><dt>${DN[d]}</dt><dd>${C.horarios[d].map(f=>f.join(' a ')+' h').join(' y ')||'Cerrado'}</dd></div>`).join('');
$('#qa').innerHTML=C.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
$('#pt').innerHTML=C.legal.privacidad.map(p=>`<p>${p}</p>`).join('');
document.addEventListener('click',e=>{if(e.target.closest('[data-priv]')){e.preventDefault();L&&L.stop();$('#priv').showModal()}});
$('#priv').addEventListener('close',()=>L&&L.start());
// Anclas limpias: scroll con easing, compensa el header fijo, actualiza la URL y mueve el foco
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||!L||a.hasAttribute('data-priv'))return;const id=a.getAttribute('href'),el=id.length>1&&$(id);if(!el)return;e.preventDefault();goTo(el);history.pushState(null,'',id);el.tabIndex=-1;el.focus({preventScroll:true})});
addEventListener('load',()=>{const h=location.hash,el=h.length>1&&$(h);if(L&&el)L.scrollTo(el,{offset:-off(),immediate:true})});
const ld=document.createElement('script');ld.type='application/ld+json';
ld.textContent=JSON.stringify([{'@context':'https://schema.org','@type':'LegalService',name:C.negocio.nombre,address:C.negocio.direccion,telephone:'+'+C.whatsapp,openingHoursSpecification:Object.entries(C.horarios).flatMap(([d,fs])=>fs.map(([a,b])=>({'@type':'OpeningHoursSpecification',dayOfWeek:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d],opens:a,closes:b})))},{'@context':'https://schema.org','@type':'FAQPage',mainEntity:C.faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}]);document.head.append(ld);

// Agenda
const slots=d=>{const n=now(),o=[];if(C.diasBloqueados.includes(key(d)))return o;
 for(const[a,b]of C.horarios[d.getDay()]||[])for(let t=mn(a);t+C.duracionMin<=mn(b);t+=C.intervaloMin){
  const s=new Date(d.getFullYear(),d.getMonth(),d.getDate(),0,t);
  if(s<new Date(+n+C.antelacionMinimaHoras*36e5)||s>new Date(+n+C.antelacionMaximaDias*864e5))continue;
  if(C.horariosOcupados.some(x=>x.fecha===key(d)&&t<mn(x.hasta)+C.bufferMin&&t+C.duracionMin+C.bufferMin>mn(x.desde)))continue;
  o.push({t})}
 return o};
const D={};let sel={},last;
{const n=now(),h=[];for(let i=0;i<=C.antelacionMaximaDias;i++){const d=new Date(n.getFullYear(),n.getMonth(),n.getDate()+i);if(slots(d).length){D[key(d)]=d;h.push(d)}}
 $('#dias').innerHTML=h.length?h.map(d=>`<button type="button" class="chip" data-d="${key(d)}">${DS[d.getDay()]} ${pad(d.getDate())}/${pad(d.getMonth()+1)}</button>`).join(''):'<p>No hay horarios libres esta semana. Escribinos por WhatsApp.</p>'}
const press=(sel_,b)=>$$(sel_+' .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));
$('#dias').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;sel={d:b.dataset.d};press('#dias',b);$('#horas').innerHTML=slots(D[sel.d]).map(s=>`<button type="button" class="chip" data-t="${s.t}">${hm(s.t)}</button>`).join('')};
$('#horas').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;sel.t=+b.dataset.t;press('#horas',b)};

// Formulario
$('#campos').innerHTML=C.campos.map(f=>{const id='f_'+f.id,r=f.req?' required':'';let c;
 if(f.tipo==='select'){const o=f.opc==='servicios'?C.servicios.map(s=>s.n):f.opc;c=`<select id="${id}"${r}><option value="">Elegí una opción</option>${o.map(x=>`<option>${x}</option>`).join('')}</select>`}
 else if(f.tipo==='textarea')c=`<textarea id="${id}" maxlength="${f.max||300}" rows="4"></textarea>`;
 else if(f.tipo==='checkbox')return`<div class="ck"><input type="checkbox" id="${id}"${r}><label for="${id}">${f.et}</label></div>`;
 else c=`<input id="${id}" type="${f.tipo}"${r}${f.tipo==='tel'?' inputmode="tel" autocomplete="tel"':''}>`;
 return`<div class="fld"><label for="${id}">${f.et}${f.req?' *':''}</label>${c}${f.ayuda?`<small>${f.ayuda}</small>`:''}</div>`}).join('');
$('#f_plazo').onchange=e=>{const u=$('#urg');u.hidden=!/dentro/.test(e.target.value);u.innerHTML=`${C.mensajes.urgente} <a href="${wa(C.mensajes.hola)}" target="_blank" rel="noopener">WhatsApp directo</a>`};
const tel=v=>{let d=v.replace(/\D/g,'').replace(/^54/,'').replace(/^9/,'').replace(/^0/,'');if(d.length==12)d=d.replace(/^(\d{2,4})15/,'$1');return d.length==10?'549'+d:null};
$('#f').onsubmit=e=>{e.preventDefault();if($('#hp').value)return;const er=[],v={};
 if(!sel.d||sel.t==null)er.push('Elegí un día y un horario.');
 C.campos.forEach(f=>{const el=$('#f_'+f.id);v[f.id]=f.tipo==='checkbox'?el.checked:el.value.trim();if(f.req&&!v[f.id])er.push(f.tipo==='checkbox'?'Tenés que aceptar el consentimiento.':`Completá: ${f.et}.`)});
 const p=v.tel&&tel(v.tel);if(v.tel&&!p)er.push('El teléfono no es válido. Ejemplo: 264 503 5347.');
 if(er.length){$('#err').innerHTML=er.map(x=>`<p>${x}</p>`).join('');$('#err').focus({preventScroll:true});goTo('#err',{offset:-off()-120});return}
 $('#err').innerHTML='';const d=D[sel.d],L=[C.mensajes.intro,'',`Fecha: ${fmt(d)} (${DN[d.getDay()]})`,`Hora: ${hm(sel.t)}`];
 C.campos.forEach(f=>{if(f.tipo!=='checkbox'&&v[f.id])L.push(`${f.et}: ${f.id==='tel'?'+'+p:v[f.id]}`)});L.push('',C.mensajes.cierre);
 const m=L.join('\n'),u=wa(m);last={d,t:sel.t};$('#reab').href=u;$('#txt').value=m;$('#f').hidden=true;$('#ok').hidden=false;goTo('#ok',{offset:-off()-20});window.open(u,'_blank','noopener')};
$('#cp').onclick=()=>{$('#txt').select();navigator.clipboard?.writeText($('#txt').value).catch(()=>{})};
$('#ics').onclick=()=>{const f=t=>key(last.d).replace(/-/g,'')+'T'+hm(t).replace(':','')+'00',z='TZID=America/Argentina/Buenos_Aires:';
 const s=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Landing//ES','BEGIN:VEVENT','UID:'+Date.now()+'@landing','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART;'+z+f(last.t),'DTEND;'+z+f(last.t+C.duracionMin),`SUMMARY:${tx('{reserva}')} SOLICITADA (sin confirmar) - ${C.negocio.nombre}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/calendar'}));a.download='consulta-solicitada.ics';a.click()};

// Animaciones: UN solo loop. Lenis avanza y, en el mismo frame, se calculan parallax, reveal y entradas laterales con la misma posición de scroll
$$('.rv').forEach(e=>{e._w=e.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`);e.innerHTML=e._w.join(' ');e._w=[...e.children]});
if(RM)document.body.classList.add('static');
else{
 const PX=$$('.px'),SD=$$('.sd'),RV=$$('.rv'),A=[...PX,...SD,...RV];
 PX.forEach(e=>e._s=(Math.random()*.34-.14)*(innerWidth<700?.5:1));SD.forEach((e,i)=>e._d=i%2?1:-1);
 const meas=()=>A.forEach(e=>{const r=e.getBoundingClientRect(),ty=parseFloat((e.style.translate||'0 0').split(' ')[1])||0;e._t=r.top+scrollY-ty;e._h=r.height});
 let dirty=1,fr=0;
 const tick=()=>{dirty=0;const s=L?L.scroll:scrollY,vh=innerHeight;
  PX.forEach(e=>e.style.translate=`0 ${((e._t+e._h/2-s-vh/2)*e._s).toFixed(1)}px`);
  SD.forEach(e=>{const p=cl((s+vh*.95-e._t)/(vh*.45));e.style.transform=`translateX(${(e._d*(1-p)*60).toFixed(1)}vw)`;e.style.opacity=p});
  RV.forEach(e=>{const n=Math.round(cl((s+vh*.9-e._t)/(vh*.5))*e._w.length);if(n!==e._n){e._n=n;e._w.forEach((w,i)=>w.classList.toggle('on',i<n))}})};
 const go=()=>{dirty=1;if(!L&&!fr)fr=requestAnimationFrame(()=>{fr=0;tick()})};
 if(L){L.on('scroll',go);requestAnimationFrame(function f(t){L.raf(t);dirty&&tick();requestAnimationFrame(f)})}
 else addEventListener('scroll',go,{passive:true});
 const redo=()=>{meas();go()};
 addEventListener('resize',redo);addEventListener('load',redo);document.fonts?.ready.then(redo);new ResizeObserver(redo).observe(document.body);redo();
}
})();
