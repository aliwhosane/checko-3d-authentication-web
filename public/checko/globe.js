/* Problem hero.
   Value leaves the globe as coded packets: a short run of dashes and dots on a hairline, with the amount set above it in
   the currency of the city it left from. A packet is made of the globe's own dots. They draw into the city and leave with
   it, so the globe thins out as value leaves. Hover the Checko label and the line runs backwards: every packet returns to
   a city and its dots settle back into place. All packets ride one conveyor, so they never collide or overlap. */
(function(){
const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const ss=t=>{t=clamp(t);return t*t*(3-2*t);},eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)],rgb=a=>`${a[0]|0},${a[1]|0},${a[2]|0}`;
// loss and safe inks, each tuned for the dark globe (D) and for the light page (L)
const INK={lossD:[255,134,160],lossL:[196,62,92],safeD:[118,232,172],safeL:[34,124,74],land:[232,245,238],sea:[130,175,152]};
const RATE=14800;   // USD of counterfeit goods traded every second (USD 467bn a year)
const SPEED=140;    // px a second along the line
const BACK=-3;      // the line runs back three times as fast
const MAXP=6;       // packets kept waiting off screen; older ones are merged into these
const CAP=.42;      // the globe never loses more than this share of its land dots
const MONO=((window.CK_FONTS&&window.CK_FONTS.mono)?window.CK_FONTS.mono+',':'"IBM Plex Mono",')+'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
const F_SYM=`700 15px ${MONO}`,F_SYM2=`700 12px ${MONO}`,F_NUM=`500 13px ${MONO}`;
// lat, lon, currency, units per USD, number locale, rounding step
const CITIES=[[28.6,77.2,"₹",83,"en-IN"],[19.1,72.9,"₹",83,"en-IN"],[51.5,-.1,"£",.79],[48.9,2.35,"€",.92],[40.7,-74,"$",1],[37.8,-122.4,"$",1],
  [21.3,-157.9,"$",1],[-23.5,-46.6,"R$",5.2],[6.5,3.4,"₦",1500,"en-US",10],[25.2,55.3,"AED",3.67],[1.35,103.8,"S$",1.34],[22.3,114.2,"HK$",7.8],
  [31.2,121.5,"¥",7.2],[35.7,139.7,"¥",150,"en-US",10],[37.6,127,"₩",1350,"en-US",100],[-33.9,151.2,"A$",1.5],
  [19.4,-99.1,"MX$",17],[43.7,-79.4,"C$",1.36],[-36.8,174.8,"NZ$",1.63],[13.75,100.5,"฿",36],[14.6,121,"₱",56],[41,29,"₺",32],[47.4,8.5,"CHF",.88],[-26.2,28,"R",18.5]];
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function loadLand(){return new Promise(res=>{const im=new Image();im.onload=()=>{const c=document.createElement("canvas");c.width=im.width;c.height=im.height;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height).data,g=new Uint8Array(c.width*c.height);for(let i=0;i<g.length;i++)g[i]=d[i*4];res({g,w:c.width,h:c.height});};im.onerror=()=>res(null);im.src=window.CK_LAND;});}

window.initCheckoProblem=function(root){
  const $=k=>root.querySelector(`[data-ckp="${k}"]`);
  const motion=!matchMedia("(prefers-reduced-motion: reduce)").matches,narrowMQ=matchMedia("(max-width:899px)");
  const offs=[];let raf=0,dead=false,vis=true,paused=false;
  const on=(t,ev,fn,o)=>{t.addEventListener(ev,fn,o);offs.push(()=>t.removeEventListener(ev,fn,o));};
  $("tagsvg").innerHTML=window.tagHTML();
  const cv=$("fx"),ctx=cv.getContext("2d"),pn=$("pn"),tagEl=$("tag"),hintEl=$("hint"),slot=$("slot"),countEl=$("count"),recEl=$("rec");
  if(matchMedia("(hover: none)").matches)hintEl.textContent="Tap the label";

  let W=0,H=0,dpr=1,R=150,CX=0,CY=0,PX=0,GX=0,TW=0,TH=0,parkX=0,parkY=0,D=null,landN=0,lost=0,sphere=null,sphereKey=-1;
  const TILT=.3,cT=Math.cos(TILT),sT=Math.sin(TILT);
  const nodes=CITIES.map((c,i)=>{const la=c[0]*Math.PI/180,lo=c[1]*Math.PI/180;return{i,ux:Math.cos(la)*Math.sin(lo),uy:Math.sin(la),uz:Math.cos(la)*Math.cos(lo),sym:c[2],rate:c[3],loc:c[4]||"en-US",step:c[5]||1,x:0,y:0,z:0,flash:0,gflash:0};});
  const live=[],stack=[],act=[],fl=[];
  let rot=.72+11*.07,rotV=.07,v=1,odo=0,mode="flow",modeT=0,cu=0,kLin=0,dIn=0,active=0,fakes=0,recShown=0,totalOut=0,returned=0;
  let nextArr=120,cand=null,lastNode=null,pk=0,seedC=1,hover=false,tapped=false,dismissed=false,last=performance.now(),lastCount="",lastRec="";
  const fmt=n=>"$"+Math.floor(n).toLocaleString("en-US");
  const userOn=()=>(hover||tapped)&&root.dataset.away!=="1";
  const want=()=>userOn()||(root.dataset.protect==="1"&&!dismissed);

  /* ---------- the globe's dots ---------- */
  function buildDots(land){
    const N=19000,xs=[],ys=[],zs=[],lf=[],sz=[],tn=[];
    for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.39996,lon=Math.atan2(Math.cos(th)*r,Math.sin(th)*r),lat=Math.asin(y);
      const u=Math.floor((lon+Math.PI)/TAU*land.w)%land.w,w=clamp(Math.floor((Math.PI/2-lat)/Math.PI*land.h),0,land.h-1),isLand=land.g[w*land.w+u]>127;
      if(!isLand&&Math.random()>.06)continue;
      xs.push(Math.cos(th)*r);ys.push(y);zs.push(Math.sin(th)*r);lf.push(isLand?1:0);sz.push(.7+Math.random()*.6);tn.push(Math.random());if(isLand)landN++;}
    const n=xs.length;
    D={n,x:Float32Array.from(xs),y:Float32Array.from(ys),z:Float32Array.from(zs),lf:Uint8Array.from(lf),sz:Float32Array.from(sz),tn:Float32Array.from(tn),
       lo:new Float32Array(n),tg:new Uint8Array(n),own:new Int8Array(n).fill(-1),ac:new Uint8Array(n)};
  }
  const wake=i=>{if(!D.ac[i]){D.ac[i]=1;act.push(i);}};
  // a packet leaving a city takes the nearest dots with it
  function take(node,k){
    if(!D||k<=0)return 0;
    const capN=landN*CAP;k=Math.round(k*(1-lost/capN));if(k<=0)return 0;
    const rho=.5,cmin=Math.cos(rho*1.7),cnd=[];
    for(let i=0;i<D.n;i++){if(!D.lf[i]||D.tg[i]||D.lo[i]>0)continue;const dp=D.x[i]*node.ux+D.y[i]*node.uy+D.z[i]*node.uz;if(dp<cmin)continue;const a=Math.acos(Math.min(1,dp));cnd.push([a/rho+Math.random()*.7,i,a]);}
    cnd.sort((a,b)=>a[0]-b[0]);const m=Math.min(k,cnd.length);
    for(let j=0;j<m;j++){const i=cnd[j][1];D.tg[i]=1;D.own[i]=node.i;D.lo[i]=-(cnd[j][2]/rho)*.4-Math.random()*.14;wake(i);}
    lost+=m;return m;
  }
  // a packet landing in a city puts dots back, nearest first
  function restore(node,k,all){
    if(!D||(!all&&k<=0))return;
    const cnd=[];
    for(let i=0;i<D.n;i++){if(!D.tg[i])continue;const dp=node?D.x[i]*node.ux+D.y[i]*node.uy+D.z[i]*node.uz:0;cnd.push([all?Math.random():-dp,i,dp]);}
    cnd.sort((a,b)=>a[0]-b[0]);const m=all?cnd.length:Math.min(k,cnd.length);
    for(let j=0;j<m;j++){const i=cnd[j][1],a=Math.acos(clamp(cnd[j][2],-1,1)),near=!!node&&!all&&a<.8&&node.z>0;
      D.tg[i]=0;
      if(D.lo[i]<1){if(D.lo[i]<0)D.lo[i]=0;}            // still on its way out: it simply turns round
      else{D.own[i]=near?node.i:-1;D.lo[i]=1+(near?(a/.5)*.32+Math.random()*.1:Math.random()*.7);}
      wake(i);}
    lost-=m;
  }

  /* ---------- layout ---------- */
  function size(){
    dpr=Math.min(devicePixelRatio||1,2);
    const r=cv.getBoundingClientRect(),p=pn.getBoundingClientRect(),narrow=narrowMQ.matches;
    if(!r.width||!r.height)return;
    W=r.width;H=narrow?r.height:p.height;
    const cw=Math.round(r.width*dpr),ch=Math.round(r.height*dpr);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;}
    TW=tagEl.offsetWidth;TH=tagEl.offsetHeight;
    if(narrow){R=Math.min(clamp(W*.2,60,92),H/2-16);CX=R+18;CY=Math.round(H/2)+.5;}
    else{const gut=Math.max(24,(W-1190)/2);const off=H<300?22:30;      // the label and its hint must fit between the line and the table below
      R=clamp(Math.min(H*.4,W*.12),56,150);CY=Math.min(H*.45,H-(off+TH+26));R=Math.min(R,CY-8);CY=Math.round(CY)+.5;CX=gut+R+4;
      root.style.setProperty("--dnx",(CX+R+40).toFixed(1)+"px");root.style.setProperty("--dny",(CY+off).toFixed(1)+"px");}
    PX=CX+R;
    const s=slot.getBoundingClientRect();parkX=s.left-p.left;parkY=s.top-p.top;
    GX=narrow?PX+(W-PX)*.5:parkX+TW/2;
    hintEl.style.left=(parkX+TW/2)+"px";hintEl.style.top=(parkY+TH+11)+"px";
    sphere=null;project();for(const n of live){n.lut=null;geom(n,0);}
  }
  function project(){const cr=Math.cos(rot),sr=Math.sin(rot);for(const n of nodes){const x=n.ux*cr-n.uz*sr,z0=n.uz*cr+n.ux*sr;n.z=n.uy*sT+z0*cT;n.x=CX+x*R;n.y=CY-(n.uy*cT-z0*sT)*R;}}

  /* ---------- packets ---------- */
  // the route: a quadratic from the city that runs into the port level, so it joins the line without a kink
  function geom(n,dt){
    if(!n.frozen){const k=dt>0?1-Math.exp(-dt*22):1;n.x0+=(n.node.x-n.x0)*k;n.y0+=(n.node.y-n.y0)*k;n.lut=null;}
    if(n.lut)return;
    const N=24,l=n.buf||(n.buf=new Float32Array((N+1)*3)),x1=(n.x0+PX)/2;let px=n.x0,py=n.y0,acc=0;
    for(let i=0;i<=N;i++){const t=i/N,u=1-t,x=u*u*n.x0+2*u*t*x1+t*t*PX,y=u*u*n.y0+(1-u*u)*CY;if(i)acc+=Math.hypot(x-px,y-py);l[i*3]=x;l[i*3+1]=y;l[i*3+2]=acc;px=x;py=y;}
    n.lut=l;n.Lb=acc;
  }
  const qlen=(x0,y0)=>{const x1=(x0+PX)/2;let px=x0,py=y0,acc=0;for(let i=1;i<=10;i++){const t=i/10,u=1-t,x=u*u*x0+2*u*t*x1+t*t*PX,y=u*u*y0+(1-u*u)*CY;acc+=Math.hypot(x-px,y-py);px=x;py=y;}return acc;};
  function at(n,s){
    if(s>=n.Lb)return[PX+(s-n.Lb),CY];
    if(s<=0)return[n.x0,n.y0];
    const l=n.lut;let i=1;while(l[i*3+2]<s)i++;
    const a=l[(i-1)*3+2],b=l[i*3+2],f=(s-a)/((b-a)||1);
    return[lerp(l[(i-1)*3],l[i*3],f),lerp(l[(i-1)*3+1],l[i*3+1],f)];
  }
  function measure(n){
    ctx.font=n.sym.length>1?F_SYM2:F_SYM;n.sw=ctx.measureText(n.sym).width;ctx.font=F_NUM;n.nw=ctx.measureText(n.num).width;
    n.tw=n.sw+5+n.nw;n.len=Math.max(52,Math.round(n.tw));
    // the code under the amount: dashes and dots, as wide as the amount itself
    const r=rng(n.seed),m=[];let x=0;
    while(x<n.len-1){const b=x+(r()<.52?6+r()*7:0);m.push(x,b);x=b+4.6+r()*2.6;}
    const f=n.len/m[m.length-1];for(let j=0;j<m.length;j++)m[j]*=f;
    n.marks=m;
  }
  function make(node,usd){
    const n={node,usd,seed:seedC++*7919,o:0,dots:0,frozen:false,bloom:false,re:false,x0:node.x,y0:node.y,lut:null,Lb:0};
    const q=Math.max(node.step,Math.round(usd*node.rate/node.step)*node.step);
    n.sym=node.sym;n.num=q.toLocaleString(node.loc);measure(n);return n;
  }
  const landable=n=>n.z>.3&&n.x>CX-R*.7&&PX-n.x>.45*Math.abs(n.y-CY)+18;
  const eligible=n=>n.z>.32&&n.x>CX-R*.62&&PX-n.x>.45*Math.abs(n.y-CY)+22;
  function pick(loose){
    let c=nodes.filter(loose?landable:eligible);if(!c.length)c=nodes.filter(n=>n.z>.2&&PX-n.x>.45*Math.abs(n.y-CY)+18);
    if(c.length>1&&lastNode)c=c.filter(n=>n!==lastNode);
    return c.length?c[(Math.random()*c.length)|0]:null;
  }
  const gap=()=>Math.random()<.16?34:Math.min(300,40-Math.log(1-Math.random())*74);
  function spawn(node,warm){
    const usd=Math.exp(lerp(Math.log(90),Math.log(42000),Math.pow(Math.random(),1.15))),n=make(node,usd);
    n.o=odo;geom(n,0);
    if(!warm){n.dots=take(node,Math.round(22+70*clamp(Math.log(usd/90)/Math.log(467))));node.flash=1;}
    live.push(n);lastNode=node;nextArr=odo+n.Lb+n.len+gap();
  }
  function park(n){if(stack.length<MAXP)stack.push({node:n.node,usd:n.usd,dots:n.dots});else{const s=stack[pk++%MAXP];s.usd+=n.usd;s.dots+=n.dots;}}

  /* ---------- one step of the simulation ---------- */
  function update(dt,warm){
    if(!W)return;
    if(!motion){     // reduced motion: the scene holds still and only the figures change
      const w=want();mode=w?"back":"flow";cu=w?1:0;kLin=w&&userOn()?1:0;dIn=1;project();
      if(!w&&!warm)active+=dt;fakes=RATE*active;recShown=fakes;
      if(warm)stepFlow(dt,true);
      return;
    }
    modeT+=dt;
    if(root.dataset.protect!=="1"&&!hover&&!tapped)dismissed=false;
    const w=!warm&&want();
    if(w&&mode==="flow"){mode="stop";modeT=0;totalOut=0;for(const n of live)totalOut+=n.usd;for(const s of stack)totalOut+=s.usd;returned=0;recShown=0;}
    else if(!w&&mode!=="flow"){mode="flow";modeT=0;cand=null;let m=odo+40;for(const n of live)m=Math.max(m,n.o+n.Lb+n.len+36);nextArr=m+gap()*.5;}
    if(mode==="stop"&&modeT>(userOn()?.6:.4)){mode="back";modeT=0;}
    const vT=mode==="flow"?1:mode==="stop"?0:BACK,kv=mode==="flow"?2.4:mode==="stop"?7:2.6;
    v+=(vT-v)*(1-Math.exp(-dt*kv));if(Math.abs(vT-v)<.002)v=vT;
    cu+=((mode==="flow"?0:1)-cu)*(1-Math.exp(-dt*2.4));
    rotV+=((mode==="flow"?.07:.01)-rotV)*(1-Math.exp(-dt*2));rot-=rotV*dt;
    kLin=clamp(kLin+dt/.55*(mode!=="flow"&&userOn()?1:-1));
    if(mode==="flow"&&!warm)active+=dt*clamp(v);
    stepFlow(dt,warm);
    fakes=RATE*active;
    if(mode!=="flow"){const all=mode==="back"&&!live.length&&!stack.length,tgt=all?fakes:fakes*(totalOut>0?clamp(returned/totalOut):1);
      recShown+=(tgt-recShown)*(1-Math.exp(-dt*5));if(all&&fakes-recShown<1)recShown=fakes;}
  }
  function stepFlow(dt,warm){
    odo+=v*SPEED*dt;project();
    for(const nd of nodes){nd.flash=Math.max(0,nd.flash-dt*1.8);nd.gflash=Math.max(0,nd.gflash-dt*1.5);}
    for(let i=live.length-1;i>=0;i--){const n=live[i];let d=odo-n.o;
      if(v>=0){
        if(n.bloom){n.bloom=false;n.dots=warm?0:take(n.node,n.dots);}     // it had begun to land and leaves again
        n.re=false;if(!n.frozen&&d-n.len>=0)n.frozen=true;                // its tail has left the city
      }else{
        if(!n.re&&d-n.len<n.Lb+50){n.re=true;                             // about to leave the line: it needs a city to land in
          if(d-n.len>=n.Lb){if(!landable(n.node)){const nn=pick(true);if(nn)n.node=nn;}
            const L0=n.Lb;n.x0=n.node.x;n.y0=n.node.y;n.frozen=false;geom(n,0);n.o+=L0-n.Lb;d=odo-n.o;}
          else n.frozen=false;}
        if(!n.bloom&&d-n.len<=0){n.bloom=true;restore(n.node,n.dots);n.node.gflash=1;returned+=n.usd;}
        if(d<=0){live.splice(i,1);continue;}
      }
      geom(n,dt);
      if(v>0&&PX+(d-n.len-n.Lb)>W+8){park(n);live.splice(i,1);}
    }
    if(mode==="flow"){
      if(live.length<18){
        if(!cand||!eligible(cand))cand=pick();
        if(cand&&odo>=nextArr-qlen(cand.x,cand.y)){spawn(cand,warm);cand=null;}
      }
    }else if(mode==="back"){
      if(stack.length){let rm=-1e9;for(const n of live){const x=PX+(odo-n.o-n.Lb);if(x>rm)rm=x;}
        if(rm<W-36){const s=stack.pop(),n=make(s.node,s.usd);n.dots=s.dots;n.frozen=true;geom(n,0);n.o=odo-(n.Lb+W+10-PX+n.len);live.push(n);}}
      else if(!live.length&&lost>0)restore(null,lost,true);
    }
    // dots fade in once the map is ready; some are on their way out or back
    if(D)dIn=Math.min(1,dIn+dt/.7);
    if(D)for(let j=act.length-1;j>=0;j--){const i=act[j];let L=D.lo[i],done=false;
      if(D.tg[i]){L+=dt/.8;if(L>=1){L=1;done=true;}}else{L-=dt/.9;if(L<=0){L=0;done=true;}}
      D.lo[i]=L;if(done){D.ac[i]=0;act[j]=act[act.length-1];act.pop();}}
  }

  /* ---------- drawing ---------- */
  function sphereSprite(){
    const key=Math.round(cu*20);if(sphere&&key===sphereKey)return sphere;
    const q=key/20,pad=96,o=R+pad,S=Math.ceil(o*2*dpr),c=sphere||document.createElement("canvas");c.width=c.height=S;
    const x=c.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);
    x.save();x.shadowColor="rgba(11,31,26,.3)";x.shadowBlur=46*dpr;x.shadowOffsetY=24*dpr;
    const bg=x.createRadialGradient(o-R*.4,o-R*.45,R*.05,o,o,R*1.05);
    bg.addColorStop(0,`rgb(${rgb(mix([28,84,66],[34,120,82],q))})`);bg.addColorStop(.55,`rgb(${rgb(mix([13,46,37],[14,66,45],q))})`);bg.addColorStop(1,`rgb(${rgb(mix([6,19,15],[7,32,22],q))})`);
    x.fillStyle=bg;x.beginPath();x.arc(o,o,R,0,TAU);x.fill();x.restore();
    sphere=c;sphereKey=key;return c;
  }
  function render(){
    if(!W)return;
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,cv.height/dpr);
    const e=eio(kLin);
    // the label: parked beside the counter, or standing on the line where it stops the leak
    const tx=lerp(parkX,GX-TW/2,e),ty=lerp(parkY,CY-TH/2,e);
    tagEl.style.transform=`translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${lerp(1,1.08,e).toFixed(3)})`;
    const stopped=mode!=="flow";
    if(root.classList.contains("stopped")!==stopped){root.classList.toggle("stopped",stopped);tagEl.setAttribute("aria-pressed",stopped?"true":"false");}
    tagEl.classList.toggle("on",e>.55);
    let t=fmt(fakes);if(t!==lastCount)countEl.textContent=lastCount=t;
    t=fmt(recShown);if(t!==lastRec)recEl.textContent=lastRec=t;

    // globe
    const sp=sphereSprite(),o=R+96;ctx.drawImage(sp,CX-o,CY-o,o*2,o*2);
    if(D){const cr=Math.cos(rot),sr=Math.sin(rot),kR=R/190*.55+.6,bins=[[],[]],AL=[.1,.4,.7,.95],ghost=new Path2D();
      for(let c=0;c<2;c++)for(let a=0;a<4;a++)bins[c].push(new Path2D());
      fl.length=0;ctx.globalAlpha=ss(dIn);
      for(let i=0;i<D.n;i++){
        const x=D.x[i]*cr-D.z[i]*sr,z0=D.z[i]*cr+D.x[i]*sr,z=D.y[i]*sT+z0*cT,front=z>0;
        if(!front&&(!D.lf[i]||D.tn[i]>.2))continue;
        const px=CX+x*R,py=CY-(D.y[i]*cT-z0*sT)*R,s=D.sz[i]*(.8+.6*(front?z:0))*kR,L=D.lo[i];
        if(L>0){if(!front)continue;if(L>=1)ghost.rect(px-s/2,py-s/2,s,s);else fl.push(i,px,py,s,z);continue;}
        bins[D.lf[i]?0:1][front?Math.min(3,1+(z*3.2|0)):0].rect(px-s/2,py-s/2,s,s);
      }
      for(let c=0;c<2;c++)for(let a=0;a<4;a++){ctx.fillStyle=`rgba(${rgb(c?INK.sea:INK.land)},${c?AL[a]*.5:AL[a]})`;ctx.fill(bins[c][a]);}
      // where a dot is missing, its place stays faintly marked
      const gcol=rgb(mix(INK.lossD,INK.safeD,cu));ctx.fillStyle=`rgba(${gcol},.2)`;ctx.fill(ghost);
      for(let j=0;j<fl.length;j+=5){const i=fl[j],px=fl[j+1],py=fl[j+2],s=fl[j+3],z=fl[j+4],L=D.lo[i],out=D.tg[i]===1,nd=D.own[i]>=0?nodes[D.own[i]]:null,base=.4+.55*Math.min(1,z*1.6);
        ctx.fillStyle=`rgba(${gcol},${(.2*L).toFixed(3)})`;ctx.fillRect(px-s/2,py-s/2,s,s);
        if(nd&&nd.z>.05){const q=L*L,k=s*(1-.25*q),a=base*(1-ss((L-.7)/.3));
          ctx.fillStyle=`rgba(${rgb(mix(INK.land,out?INK.lossD:INK.safeD,ss((L-.25)/.6)))},${a.toFixed(3)})`;ctx.fillRect(px+(nd.x-px)*q-k/2,py+(nd.y-py)*q-k/2,k,k);}
        else{ctx.fillStyle=`rgba(${rgb(INK.land)},${(base*(1-L)).toFixed(3)})`;ctx.fillRect(px-s/2,py-s/2,s,s);}
      }
      ctx.globalAlpha=1;
    }
    ctx.lineWidth=1.2;ctx.strokeStyle=`rgba(${rgb(mix([255,255,255],INK.safeD,cu))},.2)`;ctx.beginPath();ctx.arc(CX,CY,R-.6,0,TAU);ctx.stroke();
    for(const nd of nodes){if(nd.z<.12)continue;const a=clamp((nd.z-.12)/.25),f=Math.max(nd.flash,nd.gflash),c=nd.gflash>nd.flash?INK.safeD:mix(INK.lossD,INK.safeD,cu);
      ctx.fillStyle=`rgba(${rgb(c)},${((.5+.5*f)*a).toFixed(3)})`;ctx.beginPath();ctx.arc(nd.x,nd.y,1.9+ss(f)*1.3,0,TAU);ctx.fill();}

    // the line out of the globe
    const lc=rgb(mix(INK.lossL,INK.safeL,cu)),la=(.36+.2*cu).toFixed(3),g=ctx.createLinearGradient(PX,0,W,0);
    g.addColorStop(0,`rgba(${lc},${la})`);g.addColorStop(.86,`rgba(${lc},${la})`);g.addColorStop(1,`rgba(${lc},0)`);
    ctx.strokeStyle=g;ctx.lineWidth=1;ctx.lineCap="butt";ctx.beginPath();ctx.moveTo(PX,CY);ctx.lineTo(W,CY);ctx.stroke();
    ctx.fillStyle=`rgb(${lc})`;ctx.beginPath();ctx.arc(PX,CY,2.6,0,TAU);ctx.fill();

    // packets
    const lead=clamp(Math.abs(v)),fwd=v>=0;
    ctx.lineCap="round";ctx.lineJoin="round";
    for(const n of live){const d=odo-n.o;if(d<=0)continue;const tail=d-n.len,m=n.marks;
      for(let j=0;j<m.length;j+=2){let s0=tail+m[j];const s1=tail+m[j+1];if(s1<=0)continue;if(s0<0)s0=0;
        const x=at(n,(s0+s1)/2)[0];if(x>W+6)continue;
        const onL=ss((x-(PX-8))/12),u=(m[j]+m[j+1])/2/n.len;
        const col=mix(mix(INK.lossD,INK.safeD,cu),mix(INK.lossL,INK.safeL,cu),onL),al=lerp(.82,lerp(.42,1,fwd?u:1-u),lead)*(1-ss((x-(W-150))/130));
        ctx.strokeStyle=`rgba(${rgb(col)},${al.toFixed(3)})`;ctx.lineWidth=lerp(1.7,2,onL);ctx.beginPath();
        if(s0>=n.Lb){ctx.moveTo(PX+s0-n.Lb,CY);ctx.lineTo(PX+s1-n.Lb+.01,CY);}
        else{const p0=at(n,s0);ctx.moveTo(p0[0],p0[1]);const st=Math.max(1,Math.ceil((s1-s0)/4));for(let q=1;q<=st;q++){const p=at(n,s0+(s1-s0)*q/st);ctx.lineTo(p[0]+.01,p[1]);}}
        ctx.stroke();
      }
      // the amount rides above its code and comes out from behind the edge of the globe
      const xt=PX+tail-n.Lb;
      if(xt+n.tw>PX&&xt<W){const al=1-ss((xt+n.tw/2-(W-150))/130);
        ctx.save();if(xt<PX+2){ctx.beginPath();ctx.rect(PX+2,CY-32,W,28);ctx.clip();}
        ctx.textBaseline="alphabetic";ctx.textAlign="left";ctx.fillStyle=`rgb(${lc})`;
        ctx.globalAlpha=al;ctx.font=n.sym.length>1?F_SYM2:F_SYM;ctx.fillText(n.sym,xt,CY-9);
        ctx.globalAlpha=al*.86;ctx.font=F_NUM;ctx.fillText(n.num,xt+n.sw+5,CY-9);
        ctx.restore();}
    }
  }

  function frame(now){
    if(dead)return;raf=requestAnimationFrame(frame);
    const dt=Math.min(.05,(now-last)/1000);last=now;
    if(!vis||paused)return;
    update(dt);render();
  }

  /* ---------- input ---------- */
  // hover or tap the label to stop the leak; tap or click it again and it goes back to its place and the leak resumes
  const toggle=()=>{if(want()){hover=false;tapped=false;dismissed=true;}else{tapped=true;dismissed=false;}};
  on(tagEl,"pointerenter",e=>{if(e.pointerType!=="touch"){hover=true;dismissed=false;}});
  on(root,"pointerleave",e=>{if(e.pointerType!=="touch")hover=false;});
  on(tagEl,"click",toggle);
  on(tagEl,"keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle();}});
  on(tagEl,"blur",()=>{tapped=false;});

  const ro=new ResizeObserver(size);ro.observe(pn);offs.push(()=>ro.disconnect());
  if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting;});io.observe(root);offs.push(()=>io.disconnect());}
  size();
  if(W){const m=motion;for(let i=0;i<330;i++)update(1/30,true);if(!m)v=0;}      // start with the line already carrying value
  loadLand().then(l=>{if(dead||!l)return;buildDots(l);if(!motion)dIn=1;render();});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(!dead)live.forEach(measure);});
  raf=requestAnimationFrame(frame);
  return()=>{dead=true;cancelAnimationFrame(raf);offs.forEach(f=>f());};
};
})();
