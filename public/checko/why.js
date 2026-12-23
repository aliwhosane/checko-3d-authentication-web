/* The comparison. One panel, one column per technology: each label stands directly over its own name and weakness.
   Scrolling brings the Checko label down from the leak into its empty place, then tilts every label where it stands.
   The conventional ones stay flat; the Checko pattern rises as a relief built from the height map of the real layer. */
window.initCheckoWhy=function(root,opts={}){
  const $=k=>root.querySelector(`[data-ckc="${k}"]`),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
  const seg=(p,a,b)=>clamp((p-a)/(b-a)),ease=t=>t*t*(3-2*t),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const motion=!matchMedia("(prefers-reduced-motion: reduce)").matches,small=matchMedia("(max-width:899px)");
  const MAX=60,HDR=100,offs=[],on=(t,e,f,o)=>{t.addEventListener(e,f,o);offs.push(()=>t.removeEventListener(e,f,o));};
  let dead=false,raf=0,last=performance.now(),sm=0,kf=0,first=true,pinned=false,top=0,run=0,ox=0,oy=0,tx=0,ty=0;
  const panel=$("panel"),face=$("meface"),relief=$("relief"),tag=window.tagHTML();
  const art={holo:window.holoLabel(),qrbar:window.qrBarLabel(),seal:window.sealLabel(),ink:window.inkLabel()};
  root.querySelectorAll("[data-art]").forEach(el=>{el.innerHTML=art[el.dataset.art];});
  face.querySelectorAll(".ly").forEach(el=>el.remove());face.querySelector(".sh").insertAdjacentHTML("afterend",tag);const pattern=face.querySelector(".l5");

  // the relief, and the profile line under the Checko name (a real row of the pattern)
  const RL=window.CK_RELIEF,n=RL.rows,m=RL.cols,RAW=Array.from({length:n},(_,j)=>Array.from({length:m},(_,i)=>+RL.h.substr((j*m+i)*2,2)/99));
  // keep only the tallest, well separated peaks and round them off, so it reads as a few low ridges
  const PEAKS=6,RISE=.3,cand=[],keep=[];RAW.forEach((r,j)=>r.forEach((v,i)=>{if(i>6&&i<m-7&&j>7&&j<n-8)cand.push([v,i,j]);}));cand.sort((a,b)=>b[0]-a[0]);
  for(const c of cand){if(keep.length>=PEAKS)break;if(keep.every(k=>Math.hypot(k[1]-c[1],(k[2]-c[2])*.95)>14+keep.length%3*2))keep.push(c);}
  const F=RAW.map((r,j)=>r.map((_,i)=>{let h=0;keep.forEach((k,q)=>{const d=Math.hypot(i-k[1],(j-k[2])*.9)/(4.6+(q*2)%5*.75);h=Math.max(h,(.55+.45*((q*5)%7)/6)*Math.exp(-d*d*1.5));});
    let s=0,c=0;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const v=(RAW[j+y]||[])[i+x];if(v!==undefined){s+=v;c++;}}return h<.04?0:h*(.86+.14*s/c);}));
  relief.innerHTML=F.map(r=>{const p="M0 30"+r.map((v,i)=>` L${(i/(m-1)*100).toFixed(1)} ${(30-v*30).toFixed(1)}`).join("");
    return `<div class="st"><svg viewBox="0 0 100 30" preserveAspectRatio="none"><path d="${p} L100 30 Z" fill="url(#ckrg)"/><path d="${p}" fill="none" stroke="#e9f4ee" stroke-width="1.1" vector-effect="non-scaling-stroke" opacity=".85"/></svg></div>`;}).join("")
    +`<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="ckrg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#050908"/><stop offset=".55" stop-color="#26332e"/><stop offset="1" stop-color="#b9cfc4"/></linearGradient></defs></svg>`;
  const strips=[...relief.querySelectorAll(".st")];
  $("meprof").setAttribute("d","M0 26 "+F[keep.slice().sort((a,b)=>Math.abs(a[2]-n/2)-Math.abs(b[2]-n/2))[0][2]].map((v,i)=>`L${(i/(m-1)*200).toFixed(1)} ${(26-v*24).toFixed(1)}`).join(" "));
  const lines=[...root.querySelectorAll(".pr .ln")];lines.forEach(p=>{p.setAttribute("pathLength","1");p.style.strokeDasharray="1 1";});

  const src=opts.from||null,scene=src?src.closest(".ckl"):null,hint=scene&&scene.querySelector('[data-ckl="hint"]');
  const fly=document.createElement("div");fly.className="ckc-fly";fly.innerHTML=tag;document.body.appendChild(fly);offs.push(()=>fly.remove());
  const show=(el,v)=>{if(el)el.style.visibility=v?"":"hidden";};

  function fit(){
    const h=relief.clientHeight,sh=Math.max(10,relief.clientWidth*RISE);strips.forEach((s,j)=>{s.style.top=j/(n-1)*h-sh+"px";s.style.height=sh+"px";});
    const ph=panel.offsetHeight;pinned=!small.matches&&motion&&ph+HDR+16<=innerHeight;
    run=Math.round(innerHeight*.85);top=Math.round(HDR+(innerHeight-HDR-ph)/2);
    root.classList.toggle("pinned",pinned);root.style.setProperty("--ph",ph+"px");root.style.setProperty("--run",run+"px");root.style.setProperty("--top",top+"px");
  }
  const ro=new ResizeObserver(fit);ro.observe(panel);offs.push(()=>ro.disconnect());on(window,"resize",fit);
  on(panel,"pointermove",e=>{if(e.pointerType==="touch")return;const r=panel.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;});
  on(panel,"pointerleave",()=>{tx=ty=0;});

  function frame(now){
    if(dead)return;raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;
    const r=root.getBoundingClientRect();if(!first&&(r.top>innerHeight*1.6||r.bottom<-innerHeight*.6)&&sm===(r.top>0?0:1))return;
    const travel=pinned&&!!src;
    const p=pinned?clamp((top-r.top)/run):clamp((innerHeight*.72-r.top)/(innerHeight*.55));
    sm=motion&&!first?sm+(p-sm)*(1-Math.exp(-dt*10)):p;if(Math.abs(p-sm)<.0005)sm=p;
    ox+=(tx-ox)*(1-Math.exp(-dt*6));oy+=(ty-oy)*(1-Math.exp(-dt*6));
    const t=pinned?ease(seg(sm,.08,.72)):ease(sm),rs=pinned?ease(seg(sm,.24,.84)):ease(seg(sm,.3,1));
    const st=panel.style;st.setProperty("--t",t.toFixed(4));st.setProperty("--tilt",(t*MAX).toFixed(2)+"deg");st.setProperty("--ox",(ox*14).toFixed(2)+"deg");st.setProperty("--oy",(-oy*9).toFixed(2)+"deg");
    relief.style.setProperty("--r",rs.toFixed(3));pattern.style.opacity=(1-.55*rs).toFixed(3);
    lines.forEach(l=>{l.style.strokeDashoffset=(1-rs).toFixed(3);l.style.opacity=rs>.01?1:0;});
    panel.classList.toggle("side",t>.5);

    // the label's way down: it leaves once the leak starts to scroll away and lands as the panel settles
    let k=1;if(travel){const from=Math.min(innerHeight*.74,HDR-30+(r.top-scene.getBoundingClientRect().top)),q=seg(from-r.top,0,Math.max(160,from-top));k=q;}
    kf=first?k:kf+(k-kf)*(1-Math.exp(-dt*12));if(Math.abs(k-kf)<.002)kf=k;first=false;
    if(!travel){fly.style.display="none";panel.classList.remove("await");show(src,true);show(hint,true);if(scene)scene.dataset.away="";return;}
    const away=kf>0;scene.dataset.away=away?"1":"";show(src,!away);show(hint,!away);panel.classList.toggle("await",kf<1);
    if(kf<=0||kf>=1){fly.style.display="none";return;}
    const a=src.getBoundingClientRect(),b=face.getBoundingClientRect(),e=eio(kf),w=lerp(a.width,b.width,e),h=w*582/650;
    const x=lerp(a.left+a.width/2,b.left+b.width/2,e),y=lerp(a.top+a.height/2,b.top+b.height/2,e);
    fly.style.display="block";fly.style.width=w.toFixed(1)+"px";fly.style.height=h.toFixed(1)+"px";
    fly.style.transform=`translate3d(${(x-w/2).toFixed(1)}px,${(y-h/2).toFixed(1)}px,0) rotate(${(Math.sin(e*Math.PI)*-5).toFixed(2)}deg)`;
  }
  fit();if(document.fonts)document.fonts.ready.then(()=>{if(!dead)fit();});raf=requestAnimationFrame(frame);
  return()=>{dead=true;cancelAnimationFrame(raf);offs.forEach(f=>f());show(src,true);show(hint,true);if(scene)scene.dataset.away="";};
};
