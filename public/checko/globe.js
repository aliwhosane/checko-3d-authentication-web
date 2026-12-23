/* The leak.
   The globe is made of dots. Value leaves it as those same dots: each one lifts off the surface, is drawn to a single
   opening on the edge, and pours out to the side of the screen as a turning ribbon, with the amounts lost riding on it.
   Much of it starts in the big trading cities, so currents show on the surface, and the land wears thin near the opening. Hover the
   Checko label and it stands in the opening: the ribbon runs back and every dot settles into the place it came from. */
(function(){
const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const ss=t=>{t=clamp(t);return t*t*(3-2*t);},eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)],css=(a,o)=>`rgba(${a[0]|0},${a[1]|0},${a[2]|0},${o.toFixed(3)})`;
const LAND=[226,242,234],LOSS_D=[255,120,148],LOSS_L=[190,48,80],SAFE_D=[126,240,180],SAFE_L=[38,128,78];
const RATE=14800;     // USD of counterfeit goods traded every second (USD 467bn a year)
const SPEED=135;      // px a second along the ribbon
const LIFT=1.7;       // seconds a dot takes from the surface to the opening
const LANES=27,EMIT=230,BACK=-2.8,MINUS="\u2212";
const MONO=((window.CK_FONTS&&window.CK_FONTS.mono)?window.CK_FONTS.mono+",":'"IBM Plex Mono",')+"ui-monospace,Menlo,monospace",FONT=`500 14px ${MONO}`;
// symbol, units per USD, locale, rounding step (sample amounts, shown in local currency)
const CUR=[["$",1],["₹",83,"en-IN"],["£",.79],["€",.92],["$",1],["¥",150,"en-US",10],["AED ",3.67],["₹",83,"en-IN"],["R$",5.2],["S$",1.34]];
const CITIES=[[28.6,77.2],[19.1,72.9],[51.5,-.1],[48.9,2.3],[40.7,-74],[37.8,-122.4],[-23.5,-46.6],[6.5,3.4],[25.2,55.3],[1.35,103.8],[31.2,121.5],[35.7,139.7],[-33.9,151.2],[41,29],[-26.2,28],[30,31.2],[-1.3,36.8]];
// distance along the ribbon after t seconds: fast through the opening, slower as it spreads
const run=t=>SPEED*t+95*(1-Math.exp(-1.5*t)),pace=d=>SPEED+140*Math.exp(-d/110);
const loadLand=()=>new Promise(res=>{const im=new Image();im.onload=()=>{const c=document.createElement("canvas");c.width=im.width;c.height=im.height;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height).data,g=new Uint8Array(c.width*c.height);for(let i=0;i<g.length;i++)g[i]=d[i*4];res({g,w:c.width,h:c.height});};im.onerror=()=>res(null);im.src=window.CK_LAND;});

window.initCheckoProblem=function(root){
  const $=k=>root.querySelector(`[data-ckl="${k}"]`);
  const motion=!matchMedia("(prefers-reduced-motion: reduce)").matches,narrow=matchMedia("(max-width:899px)");
  const offs=[],on=(t,e,f,o)=>{t.addEventListener(e,f,o);offs.push(()=>t.removeEventListener(e,f,o));};
  const cv=$("fx"),ctx=cv.getContext("2d"),scene=$("scene"),tag=$("tag"),slot=$("slot"),hint=$("hint"),cEl=$("count"),rEl=$("rec");
  $("tagin").innerHTML=window.tagHTML();
  if(matchMedia("(hover: none)").matches)hint.textContent="Tap the label";
  let dead=false,raf=0,vis=true,last=performance.now(),W=0,H=0,dpr=1,R=200,CX=0,CY=0,OX=0,OY=0,oy0=0,TW=0,TH=0,pX=0,pY=0,sprite=null,spriteK=-1;
  let D=null,rot=.72+11*.07,rotV=.07,v=motion?0:1,cu=0,lift=0,mode="flow",clock=0,emit=0,active=0,fakes=0,rec=0,start=1,fade=0;
  let hover=false,tapped=false,cT="",rT="",pillGap=60,pillN=0;
  const parts=[],pills=[],TILT=.3,cosT=Math.cos(TILT),sinT=Math.sin(TILT);
  const fmt=n=>"$"+Math.floor(n).toLocaleString("en-US"),want=()=>(hover||tapped)&&root.dataset.away!=="1";

  function build(land){
    const N=21000,X=[],Y=[],Z=[],L=[],S=[];
    for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.39996,lon=Math.atan2(Math.cos(th)*r,Math.sin(th)*r),lat=Math.asin(y);
      const u=Math.floor((lon+Math.PI)/TAU*land.w)%land.w,w=clamp(Math.floor((Math.PI/2-lat)/Math.PI*land.h),0,land.h-1),l=land.g[w*land.w+u]>127;
      if(!l&&i%14)continue;X.push(Math.cos(th)*r);Y.push(y);Z.push(Math.sin(th)*r);L.push(l?1:0);S.push(.85+Math.random()*.35);}
    const n=X.length;D={n,x:Float32Array.from(X),y:Float32Array.from(Y),z:Float32Array.from(Z),l:Uint8Array.from(L),s:Float32Array.from(S),
      gone:new Uint8Array(n),a:new Float32Array(n).fill(1),from:CITIES.map(c=>{const la=c[0]*Math.PI/180,lo=c[1]*Math.PI/180,x=Math.cos(la)*Math.sin(lo),y=Math.sin(la),z=Math.cos(la)*Math.cos(lo),o=[];for(let i=0;i<n;i++)if(L[i])o.push([X[i]*x+Y[i]*y+Z[i]*z,i]);return o.sort((a,b)=>b[0]-a[0]).slice(0,130).map(a=>a[1]);}),px:new Float32Array(n),py:new Float32Array(n),pz:new Float32Array(n)};
    project();
  }
  function project(){if(!D)return;const c=Math.cos(rot),s=Math.sin(rot);
    for(let i=0;i<D.n;i++){const x=D.x[i]*c-D.z[i]*s,z=D.z[i]*c+D.x[i]*s;D.pz[i]=D.y[i]*sinT+z*cosT;D.px[i]=CX+x*R;D.py[i]=CY-(D.y[i]*cosT-z*sinT)*R;}}
  function size(){
    const c=cv.getBoundingClientRect(),p=scene.getBoundingClientRect(),nr=narrow.matches;if(!c.width)return;
    dpr=Math.min(devicePixelRatio||1,2);W=c.width;H=c.height;oy0=c.top-p.top;
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
    const gut=parseFloat(getComputedStyle(root.querySelector(".ckl-head")).marginLeft)||20;
    if(nr){R=Math.min(124,W*.32);CX=Math.min(gut+R,R*.62);CY=H/2-6;}
    else{R=Math.min(p.height/2-6,W*.165);CX=gut+R;CY=-oy0+p.height/2;}
    OY=CY-R*(nr?.18:.46);OX=CX+Math.sqrt(R*R-(OY-CY)*(OY-CY));
    if(!nr)root.style.setProperty("--dnx",(CX+R+clamp(W*.036,28,56)).toFixed(1)+"px");
    TW=tag.offsetWidth;TH=tag.offsetHeight;const s=slot.getBoundingClientRect();pX=s.left-p.left;pY=s.top-p.top;
    hint.style.left=pX+TW/2+"px";hint.style.top=pY+TH+12+"px";sprite=null;project();
  }
  // the ribbon: a thin sheet, tight at the opening, that opens out and slowly turns over. rib() gives its height, turn() its depth
  const spread=()=>narrow.matches?50:Math.min(84,H*.155);
  const phase=d=>-.5+d*.0021+.4*Math.sin(clock*.26);
  const mid=d=>OY+ss(d/420)*12*Math.sin(d*.0046-clock*.4);
  const rib=(d,u)=>{const o=ss(d/360),f=phase(d)*o;return mid(d)+lerp(3.5,spread(),o)*(u*Math.cos(f)+.26*o*Math.sin(f*1.3+u*2.1+clock*.2));};
  const turn=(d,u)=>u*Math.sin(phase(d)*ss(d/360));

  function addPill(d){
    const c=CUR[Math.random()*CUR.length|0],usd=Math.exp(lerp(Math.log(240),Math.log(42000),Math.random())),st=c[3]||1,q=Math.round(usd*c[1]/st)*st;
    const num=c[0]+q.toLocaleString(c[2]||"en-US");ctx.font=FONT;const w=ctx.measureText(MINUS+num).width;
    pills.push({d,num,w,u:[-.62,.5,-.1,.72,-.45,.15][pillN++%6]});pillGap=w+lerp(46,96,Math.random());
  }
  function update(dt,warm){
    clock+=dt;const w=!warm&&want();
    if(w&&mode==="flow"){mode="back";start=Math.max(1,parts.length);rec=0;}
    if(!w&&mode==="back"){mode="flow";pillGap=60;}
    const f=mode==="flow";
    v+=((f?1:BACK)-v)*(1-Math.exp(-dt*(f?2.2:3)));cu+=((f?0:1)-cu)*(1-Math.exp(-dt*3));lift=clamp(lift+dt/.6*(w?1:-1));
    rotV+=((f?.07:.015)-rotV)*(1-Math.exp(-dt*2));rot-=rotV*dt;project();
    if(f&&!warm)active+=dt;fakes=RATE*active;
    if(!D)return;fade=Math.min(1,fade+dt/.8);
    // it leaves in surges; two dots in three come from a city, and the rest mostly from the land near the opening
    if(f&&v>.2){emit+=EMIT*dt*v*(narrow.matches?.6:1)*(1+.45*Math.sin(clock*1.9)+.25*Math.sin(clock*4.3));
      while(emit>=1){emit--;const city=Math.random()<.66?D.from[Math.random()*D.from.length|0]:null;
        for(let k=0;k<12;k++){const i=city?city[Math.random()**1.5*city.length|0]:Math.random()*D.n|0;if(!D.l[i]||D.gone[i]||D.pz[i]<.16||D.px[i]>OX-8)continue;
          if(!city&&Math.random()>Math.exp(-Math.hypot(D.px[i]-OX,D.py[i]-OY)/(R*.55)))continue;
          D.gone[i]=1;parts.push({i,t:0,u:((Math.random()*LANES|0)/(LANES-1)*2-1),k:.86+Math.random()*.28,s:.65+Math.random()**2*1.0,l:2+Math.random()**3*13});break;}}}
    for(let j=parts.length-1;j>=0;j--){const p=parts[j];p.t+=dt*v;const out=p.t>LIFT&&OX+run(p.t-LIFT)*p.k>W+16;
      if(p.t<0||(out&&v>0)){D.gone[p.i]=0;D.a[p.i]=p.t<0?1:0;parts[j]=parts[parts.length-1];parts.pop();}}
    for(let i=0;i<D.n;i++){if(D.gone[i])D.a[i]=0;else if(D.a[i]<1)D.a[i]=Math.min(1,D.a[i]+dt*.8);}
    let near=1e9;for(let j=pills.length-1;j>=0;j--){const p=pills[j];p.d+=dt*v*pace(Math.max(0,p.d));if(p.d<-10||p.d>W-OX+160)pills.splice(j,1);else near=Math.min(near,p.d-p.w/2);}
    if(f&&v>.4&&near>pillGap)addPill(0);
    if(!f){const g=fakes*(1-parts.length/start);rec+=(g-rec)*(1-Math.exp(-dt*6));if(!parts.length&&fakes-rec<2)rec=fakes;}
  }

  function globe(){
    const q=Math.round(cu*16);if(sprite&&q===spriteK)return sprite;spriteK=q;const t=q/16,o=R+80,c=sprite||document.createElement("canvas");
    c.width=c.height=Math.ceil(o*2*dpr);const x=c.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);
    const sh=x.createRadialGradient(o,o+R*.86,0,o,o+R*.86,R*.95);sh.addColorStop(0,"rgba(11,31,26,.34)");sh.addColorStop(1,"rgba(11,31,26,0)");
    x.save();x.translate(0,(o+R*.96)*.86);x.scale(1,.14);x.translate(0,-(o+R*.86)+o*.96);x.fillStyle=sh;x.fillRect(0,-o*4,o*2,o*10);x.restore();
    const g=x.createRadialGradient(o-R*.42,o-R*.5,R*.05,o,o,R*1.04);
    g.addColorStop(0,css(mix([30,88,70],[36,122,84],t),1));g.addColorStop(.5,css(mix([13,48,38],[15,68,47],t),1));g.addColorStop(1,css(mix([7,22,18],[8,34,24],t),1));
    x.fillStyle=g;x.beginPath();x.arc(o,o,R,0,TAU);x.fill();
    const e=x.createRadialGradient(o,o,R*.86,o,o,R);e.addColorStop(0,"rgba(190,235,212,0)");e.addColorStop(1,"rgba(190,235,212,.2)");x.fillStyle=e;x.beginPath();x.arc(o,o,R,0,TAU);x.fill();
    return sprite=c;
  }
  function pill(x,y,w,h){ctx.beginPath();ctx.roundRect(x,y,w,h,h/2);}
  function render(){
    if(!W)return;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    const e=eio(lift),stopped=mode!=="flow";
    const gx=Math.min(OX+(narrow.matches?18:44),W-TW-12),gy=OY+oy0-TH/2;
    tag.style.transform=`translate3d(${lerp(pX,gx,e).toFixed(1)}px,${lerp(pY,gy,e).toFixed(1)}px,0) scale(${lerp(1,1.06,e).toFixed(3)})`;
    if(root.classList.contains("stopped")!==stopped){root.classList.toggle("stopped",stopped);tag.setAttribute("aria-pressed",String(stopped));}
    let t=MINUS+fmt(fakes);if(t!==cT)cEl.textContent=cT=t;t=fmt(rec);if(t!==rT)rEl.textContent=rT=t;

    // the ribbon's threads, stronger where they turn towards the viewer
    const onL=mix(LOSS_L,SAFE_L,cu),onD=mix(LOSS_D,SAFE_D,cu),flowA=stopped?clamp(parts.length/160):1,far=W-OX;
    const g=ctx.createLinearGradient(OX,0,W,0);g.addColorStop(0,css(onL,.5));g.addColorStop(.4,css(onL,.24));g.addColorStop(1,css(onL,0));
    ctx.strokeStyle=g;ctx.lineWidth=.8;
    for(let l=0;l<LANES;l+=2){const u=l/(LANES-1)*2-1;ctx.globalAlpha=flowA*(.55+.45*turn(far*.35,u));ctx.beginPath();for(let d=0;d<=far;d+=12){const y=rib(d,u);d?ctx.lineTo(OX+d,y):ctx.moveTo(OX,y);}ctx.stroke();}
    ctx.globalAlpha=1;

    // value: dots lifting off the globe (with a short tail), then streaks along the ribbon in 3 depths x 6 fades
    const A=[0,1,2,3].map(()=>new Path2D()),T=[0,1,2,3].map(()=>new Path2D()),B=Array.from({length:18},()=>new Path2D()),big=R>150?1.15:1;
    for(const p of parts){
      if(p.t<LIFT){const a=clamp(p.t/LIFT),x0=D.px[p.i],y0=D.py[p.i],z=D.pz[p.i];if(z<0&&a<.45)continue;
        const nx=(x0-CX)/R,ny=(y0-CY)/R,x1=lerp(x0,OX,.52)+nx*R*.06,y1=lerp(y0,OY,.9)+ny*R*.1;
        const at=b=>{const q=b*b*(1.6-.6*b),n=1-q;return[n*n*x0+2*n*q*x1+q*q*OX,n*n*y0+2*n*q*y1+q*q*(OY+p.u*3.5)];};
        const c=at(a),e2=at(Math.max(0,a-.05)),k=Math.min(3,a*4.4|0),s=p.s*big*(.8+.35*Math.sin(a*Math.PI));A[k].moveTo(c[0]+s,c[1]);A[k].arc(c[0],c[1],s,0,TAU);T[k].moveTo(e2[0],e2[1]);T[k].lineTo(c[0],c[1]);}
      else{const d=run(p.t-LIFT)*p.k,x=OX+d;if(x>W+16)continue;const z=turn(d,p.u),dep=z<-.25?0:z<.3?1:2,fd=1-ss((d-far*.3)/(far*.7)),b=Math.min(5,fd*6|0),d0=Math.max(0,d-p.l*(1+.7*Math.exp(-d/130)));
        const P=B[dep*6+b];P.moveTo(OX+d0,rib(d0,p.u));P.lineTo(x+.1,rib(d,p.u));}}
    ctx.lineCap="round";
    B.forEach((P,i)=>{const dep=i/6|0;ctx.strokeStyle=css(mix(onL,[247,245,240],[.45,.16,0][dep]),((i%6)+.5)/6*.95);ctx.lineWidth=[1.2,1.8,2.5][dep]*(big>1?1:.85);ctx.stroke(P);});

    // globe
    const o=R+80;ctx.drawImage(globe(),CX-o,CY-o,o*2,o*2);
    if(D){const bins=Array.from({length:6},()=>new Path2D()),sea=new Path2D(),gh=new Path2D(),k=R/200*.5+.55;ctx.globalAlpha=ss(fade);
      for(let i=0;i<D.n;i++){const z=D.pz[i];if(z<=.02)continue;const s=D.s[i]*k*(.75+.75*z),x=D.px[i]-s,y=D.py[i]-s;
        if(!D.l[i]){sea.rect(x+s*.4,y+s*.4,s*1.2,s*1.2);continue;}
        const a=D.a[i];if(a<.1){gh.rect(x,y,s*2,s*2);continue;}bins[Math.min(5,a*(.25+z)*5|0)].rect(x,y,s*2,s*2);}
      ctx.fillStyle="rgba(150,195,174,.26)";ctx.fill(sea);ctx.fillStyle=css(onD,.2);ctx.fill(gh);
      const lc=mix(LAND,SAFE_D,cu*.35);bins.forEach((P,i)=>{ctx.fillStyle=css(lc,.2+i*.155);ctx.fill(P);});
      ctx.lineWidth=1.3;T.forEach((P,i)=>{ctx.strokeStyle=css(onD,.28+i*.12);ctx.stroke(P);});
      A.forEach((P,i)=>{ctx.fillStyle=css(mix(LAND,onD,ss((i+.8)/2.2)),1);ctx.fill(P);});ctx.globalAlpha=1;}
    // once everything is back, the globe holds a quiet green ring
    if(stopped&&D){const q=(clock%2.8)/2.8,al=(1-clamp(parts.length/60))*(1-q);if(al>.01){ctx.strokeStyle=css(SAFE_L,al*.4);ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(CX,CY,R+3+q*20,0,TAU);ctx.stroke();}}
    // the opening
    const h=ctx.createRadialGradient(OX,OY,0,OX,OY,30);h.addColorStop(0,css(onD,.6*flowA));h.addColorStop(1,css(onD,0));ctx.fillStyle=h;ctx.beginPath();ctx.arc(OX,OY,30,0,TAU);ctx.fill();

    // amounts
    ctx.font=FONT;ctx.textBaseline="middle";ctx.textAlign="center";
    for(const p of pills){const x=OX+p.d,nr=narrow.matches,al=ss(nr?(p.d-6)/22:(p.d-p.w*.5-8)/50)*(1-ss((x-(W-(nr?74:190)))/(nr?44:130)));if(al<.01)continue;const y=rib(p.d,p.u*.9),w=p.w+24,ht=30;
      ctx.globalAlpha=al*.07;ctx.fillStyle="#0b1f1a";pill(x-w/2-1,y-ht/2+4,w+2,ht);ctx.fill();
      ctx.globalAlpha=al;ctx.fillStyle="#fff";pill(x-w/2,y-ht/2,w,ht);ctx.fill();ctx.strokeStyle=css(onL,.28);ctx.lineWidth=1;ctx.stroke();
      ctx.fillStyle=css(onL,1);ctx.fillText((cu<.5?MINUS:"")+p.num,x,y+1);}
    ctx.globalAlpha=1;
  }
  function frame(now){if(dead)return;raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(!vis)return;
    if(motion)update(dt);else{const w=want();mode=w?"back":"flow";cu=lift=w?1:0;if(!w)active+=dt;fakes=RATE*active;rec=fakes;}
    render();}

  // hover or tap to stop the leak; leaving the scene, or a second tap, lets it start again
  on(tag,"pointerenter",e=>{if(e.pointerType!=="touch")hover=true;});
  on(root,"pointerleave",e=>{if(e.pointerType!=="touch")hover=false;});
  const toggle=()=>{if(want()){hover=tapped=false;}else tapped=true;};
  on(tag,"click",toggle);on(tag,"keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle();}});on(tag,"blur",()=>{tapped=false;});
  const ro=new ResizeObserver(size);ro.observe(scene);offs.push(()=>ro.disconnect());
  const io=new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;},{rootMargin:"80px"});io.observe(root);offs.push(()=>io.disconnect());
  size();
  loadLand().then(l=>{if(dead||!l)return;build(l);v=1;const n=Math.min(500,Math.ceil(((W-OX)/SPEED+LIFT+4)*30));for(let i=0;i<n;i++)update(1/30,true);fade=motion?0:1;});
  if(document.fonts)document.fonts.ready.then(()=>{if(!dead){size();ctx.font=FONT;pills.forEach(p=>p.w=ctx.measureText(MINUS+p.num).width);}});
  raf=requestAnimationFrame(frame);
  return()=>{dead=true;cancelAnimationFrame(raf);offs.forEach(f=>f());};
};
})();
