/* Escenas 3D (three.js): khipu anudable y comparador antes/después. Todo se genera con código; no usa modelos externos. */
(function(){
  const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  function setup(canvas,dist,fov){
    let r;
    try{r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});}
    catch(e){canvas.replaceWith(Object.assign(document.createElement("p"),{className:"fallback",textContent:"Tu navegador no puede mostrar 3D (WebGL)."}));return null;}
    const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(fov||35,1,.1,100);
    scene.add(new THREE.HemisphereLight(0xffffff,0x555555,.8));
    const d=new THREE.DirectionalLight(0xffffff,.45);d.position.set(3,5,6);scene.add(d);
    const size=(minAspect)=>{const w=canvas.clientWidth,h=canvas.clientHeight,pr=Math.min(devicePixelRatio,2);
      if(canvas.width!==Math.floor(w*pr)||canvas.height!==Math.floor(h*pr)){r.setPixelRatio(pr);r.setSize(w,h,false);cam.aspect=w/h;cam.position.z=dist*Math.max(1,minAspect/(w/h));cam.updateProjectionMatrix();}return [w,h];};
    return {r,scene,cam,size};
  }
  /* anima solo cuando la escena está a la vista */
  function whenVisible(node,frame){
    let on=false,id=0;const loop=t=>{if(!on)return;frame(t/1000);id=requestAnimationFrame(loop);};
    new IntersectionObserver(es=>{const v=es[es.length-1].isIntersecting;if(v&&!on){on=true;id=requestAnimationFrame(loop);}else if(!v){on=false;cancelAnimationFrame(id);}}).observe(node);
  }
  function dragRotate(canvas,state){
    let px=0;
    canvas.addEventListener("pointerdown",e=>{state.drag=true;px=e.clientX;state.moved=0;canvas.setPointerCapture(e.pointerId);});
    canvas.addEventListener("pointermove",e=>{if(!state.drag)return;const dx=e.clientX-px;px=e.clientX;state.moved+=Math.abs(dx);state.rot+=dx*.01;state.vel=dx*.01;});
    const up=()=>state.drag=false;canvas.addEventListener("pointerup",up);canvas.addEventListener("pointercancel",up);
  }

  /* ---------- khipu ---------- */
  (function(){
    const canvas=$("#k3d"),s=setup(canvas,12.5);
    const CORDS=[
      {v:13,c:0xE5322D,k:["Consultorías","Consultancies"]},
      {v:35,c:0xFFFFFF,k:["Entrevistas","Interviews"]},
      {v:15,c:0xBDBDB6,k:["Torneos","Tournaments"]},
      {v:240,c:0xE5322D,k:["Horas QLAB","QLAB hours"]}];
    let cur=0;
    const words=v=>{const h=Math.floor(v/100),t=Math.floor(v/10)%10,u=v%10,L=LANG==="en",out=[];
      const sk=n=>L?`${n} single knot${n>1?"s":""}`:`${n} nudo${n>1?"s":""} simple${n>1?"s":""}`;
      if(h)out.push(`${L?"hundreds":"centenas"}: ${sk(h)}`);if(t)out.push(`${L?"tens":"decenas"}: ${sk(t)}`);
      if(u)out.push(`${L?"units":"unidades"}: ${u===1?(L?"figure-eight knot":"nudo en ocho"):(L?`long knot with ${u} turns`:`nudo largo de ${u} vueltas`)}`);
      return out.join(" · ")||(L?"no knots (zero)":"sin nudos (cero)");};
    const input=$("#k-input");
    function ui(){
      const box=$("#k-cords");keepFocus(box,()=>{box.innerHTML="";CORDS.forEach((o,i)=>box.appendChild(chip(`${T(o.k)} · ${o.v}`,i===cur,()=>{cur=i;ui();})));});
      if(document.activeElement!==input)input.value=CORDS[cur].v;
      $("#k-read").innerHTML=`<b>${CORDS[cur].v}</b> → ${words(CORDS[cur].v)}`;
      $("#k-sum").textContent=(LANG==="en"?"Top cord adds up the four: ":"El cordón superior suma los cuatro: ")+CORDS.reduce((a,o)=>a+o.v,0);
    }
    paint(ui);ui();
    if(!s){input.oninput=()=>{CORDS[cur].v=Math.max(0,Math.min(999,parseInt(input.value)||0));ui();};return;}

    const root=new THREE.Group();s.scene.add(root);
    const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.75});
    const tube=(pts,rad,m,seg)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),seg||48,rad,8,false),m);
    /* cuerda principal */
    root.add(tube([V(-4.6,2.5,0),V(-2,2.32,.1),V(0,2.28,0),V(2,2.32,-.1),V(4.6,2.5,0)],.13,mat(0x9b937c),80));
    function knot(y,m){const g=new THREE.Group();
      const a=new THREE.Mesh(new THREE.TorusKnotGeometry(.105,.05,64,8,2,3),m);a.rotation.x=Math.PI/2;g.add(a);g.position.y=y;return g;}
    function longKnot(y,turns,m){const pts=[],H=.11*turns;
      for(let i=0;i<=turns*16;i++){const a=i/16*Math.PI*2;pts.push(V(Math.cos(a)*.12,H/2-i/(turns*16)*H,Math.sin(a)*.12));}
      const g=tube(pts,.045,m,turns*24);g.position.y=y;return g;}
    function eight(y,m){const g=new THREE.Group();[-.09,.09].forEach((o,i)=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.11,.048,8,24),m);t.position.y=o;t.rotation.set(Math.PI/2+(i?-.6:.6),0,0);g.add(t);});g.position.y=y;return g;}
    const LEN=4.6;
    function build(i){
      const o=CORDS[i],p=o.group;
      p.children.slice().forEach(c=>{p.remove(c);c.traverse(n=>n.geometry&&n.geometry.dispose());});
      const m=o.mat;
      p.add(tube([V(0,0,0),V(.02,-LEN*.33,.03),V(-.02,-LEN*.66,-.03),V(0,-LEN,0)],.055,m));
      p.add(new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),m));p.children[1].position.y=-LEN;
      const h=Math.floor(o.v/100),t=Math.floor(o.v/10)%10,u=o.v%10,knots=[];
      for(let k=0;k<h;k++)knots.push(knot(-.4-k*.14,m));
      for(let k=0;k<t;k++)knots.push(knot(-1.85-k*.14,m));
      if(u===1)knots.push(eight(-3.65,m));else if(u>1)knots.push(longKnot(-3.75,u,m));
      knots.forEach((n,k)=>{n.userData.born=performance.now()/1000+k*.09;n.scale.setScalar(calm?1:.001);p.add(n);});
      o.knots=knots;
    }
    const xs=[-2.7,-.9,.9,2.7];
    CORDS.forEach((o,i)=>{o.mat=mat(o.c);o.group=new THREE.Group();o.group.position.set(xs[i],2.3+Math.abs(xs[i])*.02,0);o.group.userData.i=i;root.add(o.group);o.swing=0;o.sv=0;build(i);});
    /* cordón superior (suma) */
    let topG=new THREE.Group();topG.position.set(0,2.3,0);root.add(topG);const topM=mat(0xffffff);
    function buildTop(){topG.children.slice().forEach(c=>{topG.remove(c);c.geometry.dispose();});
      const sum=CORDS.reduce((a,o)=>a+o.v,0),d=String(sum).split("").map(Number);
      topG.add(tube([V(0,0,0),V(.1,.6,0),V(0,1.25,0)],.045,topM,24));
      d.forEach((n,j)=>{const base=1.05-j*(.9/d.length);for(let k=0;k<n;k++){const q=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),topM);q.position.set(.07,base-k*.032,0);topG.add(q);}});}
    buildTop();
    input.oninput=()=>{const v=Math.max(0,Math.min(999,parseInt(input.value)||0));CORDS[cur].v=v;build(cur);buildTop();CORDS[cur].sv+=.05;ui();};
    input.onchange=()=>{input.value=CORDS[cur].v;};

    const st={rot:-.25,vel:0,drag:false,moved:0};dragRotate(canvas,st);
    const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
    canvas.addEventListener("click",e=>{if(st.moved>6)return;const b=canvas.getBoundingClientRect();
      mouse.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(mouse,s.cam);
      let best=null,bd=1e9;
      CORDS.forEach((o,i)=>{const top=o.group.getWorldPosition(V(0,0,0)),end=o.group.localToWorld(V(0,-LEN,0));const d=ray.ray.distanceSqToSegment(top,end);if(d<bd){bd=d;best=i;}});
      if(bd<.4){cur=best;CORDS[cur].sv+=.04;ui();}});
    s.cam.position.set(0,.3,12.5);
    whenVisible(canvas,t=>{
      s.size(.95);
      if(!st.drag){st.rot+=st.vel;st.vel*=.94;if(!calm&&Math.abs(st.vel)<.002)st.rot+=(Math.sin(t*.35)*.35-st.rot)*.004;}
      root.rotation.y=st.rot;
      const push=st.drag?st.vel:st.vel*.5;
      CORDS.forEach((o,i)=>{
        o.sv+=-o.swing*.025-push*.012*(1+i*.12);o.sv*=.965;o.swing+=o.sv;
        o.group.rotation.z=calm?0:o.swing+Math.sin(t*1.1+i)*.018;
        o.group.rotation.x=calm?0:Math.sin(t*.8+i*1.7)*.025;
        const sel=i===cur;o.group.position.z+=((sel?.55:0)-o.group.position.z)*.1;
        o.mat.emissive.setHex(o.c);o.mat.emissiveIntensity=sel?.18:0;
        o.knots.forEach(n=>{if(calm)return;const a=Math.min(1,Math.max(0,(performance.now()/1000-n.userData.born)*4));const k=a<1?a*(1.6-.6*a):1;n.scale.setScalar(Math.max(.001,k)*(sel?1.18:1));});
      });
      s.r.render(s.scene,s.cam);
    });
  })();
})();
