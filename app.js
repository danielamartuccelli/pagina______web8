/* Web editorial: portada + tres ventanas. JavaScript puro; datos en data.js. */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let LANG="es";
const T=a=>a[LANG==="en"?1:0];
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e;};
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const painters=[];                       // funciones que redibujan al cambiar de idioma
const paint=fn=>{painters.push(fn);};
const chip=(label,on,fn)=>{const b=el("button","chip");b.textContent=label;b.type="button";b.setAttribute("aria-pressed",on);b.onclick=fn;return b;};
const keepFocus=(box,fn)=>{const i=[...box.querySelectorAll("button,[tabindex]")].indexOf(document.activeElement);fn();if(i>=0)box.querySelectorAll("button,[tabindex]")[i]?.focus({preventScroll:true});};
const en=()=>LANG==="en";

function applyLang(){
  $$("[data-en]").forEach(n=>{if(n.dataset.es===undefined)n.dataset.es=n.innerHTML;n.innerHTML=LANG==="en"?n.dataset.en:n.dataset.es;});
  document.documentElement.lang=LANG;
  $$("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===LANG));
  painters.forEach(f=>f());
  hydrate(document);
}
$$("[data-lang]").forEach(b=>b.onclick=()=>{LANG=b.dataset.lang;store.set("lang",LANG);applyLang();});
LANG=(new URLSearchParams(location.search).get("lang")||store.get("lang"))==="en"?"en":"es";

/* ---------- acordeones: se conserva lo abierto al cambiar de idioma ---------- */
/* items: [{id, head (html), body (html), cls}] */
function accordion(box,items,group){
  const was=new Set($$("details[open]",box).map(d=>d.dataset.id));
  box.innerHTML="";
  items.forEach(it=>{
    const d=el("details","q "+(it.cls||""),`<summary>${it.head}</summary><div class="q-body">${it.body}</div>`);
    d.dataset.id=it.id;if(group)d.name=group;if(was.has(String(it.id)))d.open=true;
    box.appendChild(d);
  });
  hydrate(box);
}

/* ---------- fotos y logos opcionales: aparecen solo si el archivo existe ---------- */
function hydrate(root){
  $$("img[data-src]",root).forEach(i=>{const f=i.closest(".opt");i.onload=()=>f&&f.classList.add("ok");i.src=i.dataset.src;i.removeAttribute("data-src");});
  $$("[data-logo]",root).forEach(n=>{const k=n.dataset.logo;n.removeAttribute("data-logo");const i=new Image();i.alt=n.textContent;i.onload=()=>{n.textContent="";n.classList.add("has");n.appendChild(i);};i.src=`img/logos/${k}.png`;});
}

/* ---------- ventanas ---------- */
const WINS=["proyectos","humanidades","academia"];
const ONOPEN={};            // funciones que corren al abrir cada ventana
const burger=$(".burger"),homeEl=$("#inicio");
const menu=open=>{document.body.classList.toggle("menu",open);burger.setAttribute("aria-expanded",open);};
burger.onclick=()=>menu(!document.body.classList.contains("menu"));
let opener=null;
function show(id,fromPop){
  const w=id&&document.getElementById(id);
  WINS.forEach(k=>{const n=document.getElementById(k);n.classList.toggle("open",k===id);});
  document.body.classList.toggle("lock",!!w);
  homeEl.toggleAttribute("inert",!!w);
  $$("#menu a").forEach(a=>a.classList.toggle("here",a.dataset.open===id));
  menu(false);
  if(w){w.scrollTop=0;ONOPEN[id]&&ONOPEN[id]();if(!fromPop)w.focus({preventScroll:true});}
}
function go(id){
  if(id===currentId())return;
  const cur=history.state;
  if(currentId())history.replaceState({w:id,p:cur&&cur.p?1:0},"","#"+id);   // entre ventanas no se apilan entradas
  else history.pushState({w:id,p:1},"","#"+id);
  show(id);
}
function currentId(){return WINS.find(k=>document.getElementById(k).classList.contains("open"))||null;}
function close(){
  if(history.state&&history.state.p){history.back();}   // popstate cierra
  else{history.replaceState(null,"",location.pathname+location.search);show(null);opener&&opener.focus&&opener.focus({preventScroll:true});}
}
document.addEventListener("click",e=>{
  const o=e.target.closest("[data-open]");
  if(o){e.preventDefault();opener=o;go(o.dataset.open);return;}
  const c=e.target.closest("[data-close],[data-home]");
  if(c){e.preventDefault();if(currentId())close();else scrollTo({top:0,behavior:calm?"auto":"smooth"});}
});
addEventListener("popstate",e=>{show(e.state&&e.state.w||null,true);});
addEventListener("keydown",e=>{if(e.key==="Escape"&&currentId()&&!$("#zoom").open)close();});
{const h=location.hash.slice(1);if(WINS.includes(h)){history.replaceState({w:h},"","#"+h);}}

/* ---------- portada ---------- */
paint(()=>{
  $("#nums").innerHTML=NUMS.map(o=>`<li><strong>${o.n}</strong><span>${T(o.l)}</span></li>`).join("");
});

/* Lado B: datos */
paint(()=>{$("#facts").innerHTML=FACTS.map(f=>`<li>${T(f)}</li>`).join("");});

/* ---------- eje 1 ---------- */
/* FAO: temas desplegables */
paint(()=>accordion($("#fao-list"),FAO.map((o,i)=>({id:i,head:`<span>${T(o[0])}</span>`,body:`<p>${T(o[1])}</p>`})),"fao"));

const pInfo=p=>en()?{t:p.en[0],c:p.en[1],p:p.en[2],d:p.en[3],r:p.en[4]}:{t:p.t,c:p.c,p:p.p,d:p.d,r:p.r};

/* ciclo de proyecto */
paint(()=>accordion($("#cycle"),CYCLE.map((s,i)=>({id:i,
  head:`<span>${T(s.k)}</span> <small>${s.items.length} ${en()?"projects":"proyectos"}</small>`,
  body:`<ul class="plainlist">${s.items.map(it=>{let title,desc;
    if(it.i!==undefined){const p=PROJECTS[it.i],x=pInfo(p);title=T(p.s);desc=(it.d?T(it.d):x.r)+` · ${x.d}`;}else{title=T(it.o);desc=T(it.d);}
    return `<li><b>${title}</b> — ${desc}</li>`;}).join("")}</ul>`})),"cyc"));

/* mapa + proyectos */
{
  const C={"Peru":["Perú","Peru"],"Colombia":["Colombia","Colombia"],"Guatemala":["Guatemala","Guatemala"],"Honduras":["Honduras","Honduras"],"El Salvador":["El Salvador","El Salvador"],"Dominican Rep.":["República Dominicana","Dominican Republic"],"Chile":["Chile","Chile"],"Mexico":["México","Mexico"],"Ecuador":["Ecuador","Ecuador"]};
  const RED="#E5322D",BLACK="#0E0E0E";
  let selC=null,map=null,layer=null,tags=[];
  const style=f=>{const k=f.properties.name,sel=k===selC;
    return {color:BLACK,weight:sel?3:1,fillOpacity:1,fillColor:k==="Peru"?(sel?"#555":BLACK):C[k]?(sel?"#8E1713":RED):"#F2F2F0"};};
  const TAGS=[[[23,-102],"left",["Mexico"]],[[14.3,-90],"left",["Guatemala","Honduras","El Salvador"]],[[19,-70],"right",["Dominican Rep."]],[[4.5,-73],"right",["Colombia"]],[[-1.2,-79],"left",["Ecuador"]],[[-9.5,-76],"left",["Peru"]],[[-30,-71],"left",["Chile"]]];
  function initMap(){
    if(map){map.invalidateSize();return;}
    map=L.map($("#mapa"),{scrollWheelZoom:false,zoomSnap:.25,attributionControl:false,dragging:!L.Browser.mobile});
    map.fitBounds([[-42,-106],[27,-60]]);   // la vista va antes que las capas
    layer=L.geoJSON(GEO,{style,onEachFeature:(f,l)=>{const k=f.properties.name;if(C[k]){l.on("click",()=>pick(k));l.bindTooltip(()=>T(C[k]),{sticky:true});}}}).addTo(map);
    PRES_PTS.forEach(([la,lo,name])=>L.circleMarker([la,lo],{radius:4,color:"#fff",weight:1.5,fillColor:BLACK,fillOpacity:1}).addTo(map).bindTooltip(()=>`${name} · ${en()?"in person":"presencial"}`));
    tags=TAGS.map(([ll,dir,ks])=>({ks,t:L.tooltip({permanent:true,direction:dir,className:"tag"}).setLatLng(ll).setContent("").addTo(map)}));
    paintMap();
  }
  function paintMap(){if(!map)return;layer.setStyle(style);tags.forEach(({ks,t})=>t.setContent(ks.map(k=>T(C[k])).join(" · ")));}
  function pick(k){selC=selC===k?null:k;paintMap();list();}
  function list(){
    const pk=$("#picked");pk.innerHTML="";
    if(selC){pk.append(el("h4","",T(C[selC])),chip(en()?"✕ show all":"✕ ver todos",false,()=>{selC=null;paintMap();list();}));}
    const items=PROJECTS.map((p,i)=>({p,i})).filter(({p})=>!selC||p.geo.includes(selC)).map(({p,i})=>{const x=pInfo(p);
      return {id:i,head:`<span><b>${T(p.s)}</b></span> <small>${x.p} · ${x.d}</small>`,
        body:`<p>${x.t}</p><p class="small">${x.c}</p><p><b>${x.r}</b></p>${p.link?`<p><a class="lnk" href="${p.link}" target="_blank" rel="noopener">${en()?"See publication":"Ver publicación"} ↗</a></p>`:""}`};});
    const box=$("#projects");accordion(box,items,"proj");
    if(selC==="Ecuador")box.appendChild(el("p","small",en()?"In Ecuador I helped carry out some interviews.":"En Ecuador ayudé a hacer algunas entrevistas puntuales."));
    if(!items.length&&selC!=="Ecuador")box.appendChild(el("p","small",en()?"No projects here.":"Sin proyectos aquí."));
  }
  paint(()=>{paintMap();list();});
  ONOPEN.proyectos=()=>{requestAnimationFrame(()=>{initMap();});};
}

/* ---------- eje 2 ---------- */
/* khipu del proyecto (Sketchfab): se carga al abrir la ventana */
{
  let on=false;
  const draw=()=>{
    if(!on)return;
    const m=SKETCHFAB.match(/^https:\/\/sketchfab\.com\/.*?([0-9a-f]{32})/);
    $("#sketchfab").innerHTML=(m?`<div class="stage"><iframe class="sf" src="https://sketchfab.com/models/${m[1]}/embed" title="Khipu 3D" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe></div><p class="small">${en()?"Khipu UR095. Model from the Khipus Project, Universidad del Pacífico. Drag to turn it.":"Khipu UR095. Modelo del Proyecto Khipus, Universidad del Pacífico. Arrástralo para girarlo."}</p>`
      :`<p class="reveal">${en()?"Coming soon: a project khipu you can turn with your own hands.":"Próximamente: un khipu del proyecto que podrás girar con tus manos."}</p>`);
  };
  paint(()=>{if(on){const f=$("#sketchfab iframe");if(!f)draw();else $("#sketchfab p.small").textContent=en()?"Khipu UR095. Model from the Khipus Project, Universidad del Pacífico. Drag to turn it.":"Khipu UR095. Modelo del Proyecto Khipus, Universidad del Pacífico. Arrástralo para girarlo.";}});
  ONOPEN.humanidades=()=>{if(!on){on=true;draw();}};
}

/* ---------- eje 3 ---------- */
/* resumen de la tesis */
paint(()=>{const [t,k]=T(ABSTRACT);$("#abstract").innerHTML=`<p>${t}</p><p class="small"><b>${en()?"Keywords":"Palabras clave"}:</b> ${k}</p>`;});

/* métodos */
paint(()=>accordion($("#methods"),METHODS.map((m,i)=>({id:i,
  head:`<span>${m.i} ${T(m.k)}</span> <small>${T(m.h)}</small>`,
  body:`<ul class="plainlist">${T(m.w).map(x=>`<li>${x}</li>`).join("")}</ul><p>${T(m.e)}</p>${m.l?`<p><a class="lnk" href="${m.l[0]}" target="_blank" rel="noopener">${T(m.l[1])} ↗</a></p>`:""}<figure class="opt method-ph"><img data-src="${m.f}" alt="${T(m.k)}"></figure>`})),"met"));

/* publicaciones */
paint(()=>{
  $("#pubs").innerHTML=PUBS.map(p=>`<li><span class="y">${p.y}</span><div><span class="k">${T(p.k)}</span>${p.soon?` <span class="k soon-k">${en()?"Coming soon":"Próximamente"}</span>`:""}<br>${T(p.t)}${(p.l||[]).map(l=>` <a class="lnk" href="${l[0]}" target="_blank" rel="noopener">${T(l[1])} ↗</a>`).join("")}</div></li>`).join("");
});

/* debate: cuatro bancas desplegables */
paint(()=>{
  const vlist=l=>`<ul class="vlist">${l.map(([id,title,where])=>`<li><a class="lnk" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">${title} ↗</a><span>${where}</span></li>`).join("")}</ul>`;
  const link=(u,l)=>`<a class="lnk" href="${u}" target="_blank" rel="noopener">${l?T(l):(en()?"Open":"Abrir")} ↗</a>`;
  const card=c=>`<li><b>${T(c.t)}</b><span>${T(c.d)}</span>${c.url?` ${link(c.url,c.u)}`:""}${c.url2?` · ${link(c.url2,c.u2)}`:""}</li>`;
  const cards=l=>`<ul class="dcards">${l.map(card).join("")}</ul>`;
  accordion($("#debate"),DEBATE.map((s,i)=>{
    let body=s.s?`<p>${T(s.s)}</p>`:"";
    if(s.v)body+=vlist(s.v);
    if(s.top)body+=cards(s.top.map(k=>s.c[k]));
    if(s.c&&!s.top)body+=cards(s.c);
    const rest=s.top?s.c.filter((c,k)=>!s.top.includes(k)):[];
    if(rest.length||s.t||s.v2){
      body+=`<details class="q sub-q"><summary><span>${en()?"See more":"Ver más"}</span></summary><div class="q-body">${rest.length?cards(rest):""}${(s.t||[]).map(t=>`<details class="q sub-q"><summary><span>${T(t.h)}</span></summary><div class="q-body"><table>${t.r.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</table></div></details>`).join("")}${s.v2?vlist(s.v2):""}</div></details>`;
    }
    return {id:i,head:`<span>${T(s.k)}</span> <small>${(s.v||s.c).length}</small>`,body};
  }),"deb");
});

/* ---------- fotos que se agrandan al tocar ---------- */
{
  const dlg=$("#zoom");
  document.addEventListener("click",e=>{const i=e.target.closest(".zoom")?.querySelector("img");if(!i)return;$("img",dlg).src=i.src;$("p",dlg).textContent=i.alt;dlg.showModal();});
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close();});
}

applyLang();
/* si se abre con #ventana en la dirección */
{const h=location.hash.slice(1);if(WINS.includes(h)){show(h,true);}}
