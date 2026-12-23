/* Checko solutions section: four animated panels.
   mountCheckoSolution(el, kind, {base, logo}) -> {play, pause, seek, destroy}
   kind: "auth" | "engage" | "trace" | "insights" */
(function(){
"use strict";
const REL="00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001626333324000000291900000000000000000000000000000000000000000000000000002942515866674831272921001711001023374544210800000016262519232400000000000000124672838792928060361613232033392414183757605136284050646852343532000000000000002462828683889394887865533929485732000000225662585765717575727068410000000000000036708171466283989991848078766958290000001438281623424437425457544314000000000000497883673260808884746573828363310000000014180000000000000008000000100000000000135878796969788576513413346070491205000000003321001223200013232028352100000000001644453656687276725130293745431521230000224564656036213034130015263841000000000019141326231625416056300000000712382332344050617173686158440000000000170000000000231821000000000034340800000000273135300000001447707563433516000000000000000000002837270000000009444439130032504726340000000000165361350000003633221400000000000026493612000000001826213047596966563416161100000033503515001748302500000000000000162500154441201100001630273342515656594121210000003346290930492723000000000000001420000045533837353214001333383040626554172215000000100020556032360000000000000000080000416963423225002053623920434049685845523113210000426974706219000000000000000000004168562100101936697765585938517880725826353820274854566364320000000000000000000040512200001346658088816350194465655231314525332400000017383600000000000000000032443700000000326575767455382336331618356058424400000000001629000000000000000000244745090000072127272838475760523726364864736951190000000026210000000000000000000023282737413323000000000028523500000000516549232424000018483300000000000000000030180000162532250000000000003726000000255343140017432400275841000000000000000000311700000000002923000000002751472400153137120000244416001753350000000000001512002321120000002249492831385164603626232728240000233930000000472900000000000018292822332700003564746146537384857254403738494309002039432100223019000000000000124448293312000038708171625970808586827470706538000000002439535025160000000000000025452933000000215464432212254366797560484652320000000000174762581700000000000000244930412700000021494425000000425942140000233527200000000030585317000000000000004266645338243439556960433733353427000000000026484325171123403725000000000000000054645632001336506573654112161943411843423731455635122741625927380000000000000011535957531700000030627770504051575334293857677360204040496870685700000000000000001740586246152022336079868784654021000000325577766566441945586757100000000000000022002654503223110028598094926834000000001447799085734800000032501700000000000000412817163300000000003669899073594425364459758887755121000000273214000000000000005045353327312826263559778475533627232735608091815718001335433922150000000000000051473423224354464153586773653517000000003870888463353457675023402800000000000000200000000000435840000013304523251800001448738681625058788068636330000000000000001600000000002243250000000043382343322854697469523762798172524649360000000000000041321911000000100000000028513831382748677055280039697667451600182900000000000000484330222100000000214562747449485839193435200000517064321927313420000000000000003936363425190000005377868984716663492813000034434756551731545838300000000000000025110039344435223360808074634737250034272233495130192211002749625100000000000000203326516560524234475542301500000017453414001438463433280000386351000000002535343541245875663600264020243034200014332915000000124756443718405343380000000031545242200045707360252443485250464143524828353536312538341330547065434200000000002752561900004569725528192724121927365439193334262930120016536776777341000000000000305235000041718682685347545959535667654931354540191517002031506871410000000000000026221931517388939184837861412427526775726345211221261220252124353700000000000000233324131443708178737576644819000039706840374445290027474029212328080000000000004756350000175253342631393127210705135869522112313939485546432631281300000000000055592700000033381700000000000000214974857965555044384053463312352818000000000000495619000000283525341200000000003463859696886943384038281642615826311500000000003446301300225162553000000000001241576979878664173741283554677365495217000000000000001741434760706641120000000700000021406065510051584036494751667360170000000000060000363100214562532934352622000000000021200000425854472600004667561600000000002017001700000020322000305544180000000034271400003465725612000021483800000000000029262520000000000000003661480000000015432336302742606846000024222117000000000000211720384440363216000028554100000000316055382400002145420017442818000000000000000018557164333040250000264130291922385360552100000000244120154850210000000000000000276273654841331200003854303645567068455122000000000034483526240000000000000000001134352100162834454761716245435170706464544122140000123740120000000000000000000000000000001446606565656560504438373328353945170000000000201700000000000000000000000000000000162727271916000000000000000000252116141810000000000000000000000000000000000000000000000000000000000000000000000010121414090000000000000000", WORLD="0000003006f0fffff8001000000001c0000000,0000000607e00ffff000000018007fe0030000,0000007f9dfc03fff0000000106fffffe1e000,007fc7cfdc7f03ffe000078000fffffffffe10,0fffffffffffffffffffe00280100000000000,0ffffffffffffffffffffffffffffffffffffe,00fffffffe00c0e00001fbffffffffffffffff,00fefffff80f00000001f3fffffffffffff8f0,001807fffc07e000001031fffffffffffe0380,000003ffff8ff0000030c7fffffffffff80700,000001ffffeffc000059ffffffffffffff8200,000001fffffff8000037fffffffffffffe0000,0000007fffffce00001ffffffffffffffe8000,0000007fffffe000000fffafbffffffffc0000,0000007fffff0000007f6f83bffffffff8c000,0000007ffffc00000078b7ff9fffffffe10000,0000003ffffc0000007812ff9ffffffc610000,0000003ffff80000002f803ffffffffe660000,0000000ffff00000003fc00ffffffffe1c0000,0000000fffe0000000ffe75ffffffffe000000,00000007f820000000ffffffbfffffff000000,00000005f020000001ffffef9ffffffe000000,00000000f000000003fffff7f87ffffd000000,00000000f010000007fffff7f87fdff0000000,000000007981000003fffffbf81f8fa0000000,000000001f00000003fffffbe01e0f81000000,0000000001c0000003fffffdc00c03e1000000,0000000000c2000003fffffe000c05c0800000,000000000067f00001ffffffc0040040800000,00000000000ff00001ffffff80020201800000,000000000007fe000079ffff80000506000000,00000000000ffe000000ffff0000051c000000,00000000000fff0000007ffe0000033ca00000,00000000001fffc00000fffc0000013a1e0000,00000000001ffffc00003ff80000008007c800,00000000001ffffc00003ff80000006003c000,00000000000ffffc00003ffc00000000002000,00000000000ffff800003ff800000000100000,000000000007fff800003ffc400000005c8000,000000000003fff000007ff980000000fd8000,000000000000fff800003ff1c0000000ffc000,000000000001fff000003fe18000000fffe040,000000000000ffc000001ff18000000ffff000,000000000001ff0000001fc00000000ffff000,000000000001ff8000000fc000000007fff800,000000000001fe0000000f8000000007fff000,000000000001fe0000000f000000000787f000,000000000003f800000000000000000003e000,000000000003f800000000000000000000e002,000000000003e0000000000000000000000004,000000000003c0000000000000000000002008,00000000000780000000000000000000000030,000000000003c0000000000000000000000000,00000000000700000000000000000000000000,00000000000380000000000000000000000000,00000000000180000000000000000000000000".split(",");
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x, sg=(t,a,b)=>cl((t-a)/(b-a)), io=x=>x<.5?2*x*x:1-(2-2*x)**2/2, eo=x=>1-(1-x)**3, bk=x=>x<=0?0:x>=1?1:1+2.2*(x-1)**3+1.2*(x-1)**2, mix=(a,b,k)=>a+(b-a)*k;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const op=(e,v)=>{e.style.opacity=v;e.style.visibility=v<.01?"hidden":"visible"};
const tick='<svg viewBox="0 0 48 48" fill="none" stroke="#2f8f3e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" stroke-dasharray="1" d="m11 25 9 9 18-20"/></svg>';
const inr=n=>Math.round(n).toLocaleString("en-US");

/* ---------- 01 Authenticate ---------- */
function auth(s,o){
  s.innerHTML=`<div class="sv-labsh"></div><div class="sv-lab"><img src="${o.base}label.webp" alt=""></div><canvas></canvas>
  <div class="sv-ph"><div class="sv-sc">
    <div class="sv-pg sv-cam"><img class="sv-lg" src="${o.logoDark}" alt=""><div class="sv-view"><img src="${o.base}label.webp" alt=""><i></i><i></i><i></i><i></i><div class="sv-beam"></div></div><p>Scanning</p><div class="sv-prog"><em></em></div></div>
    <div class="sv-pg sv-ok"><div class="sv-okh"><img class="sv-lg" src="${o.logo}" alt=""><div class="sv-tick">${tick}</div><b>Genuine</b><div class="sv-card"><img src="${o.base}label.webp" alt=""></div></div></div>
  </div></div>`;
  const $=q=>s.querySelector(q),cv=$("canvas"),lab=$(".sv-lab"),sh=$(".sv-labsh"),cam=$(".sv-cam"),beam=$(".sv-beam"),pr=$(".sv-prog em"),ok=$(".sv-ok"),tk=$(".sv-tick"),tp=$(".sv-tick path"),ttl=$(".sv-okh b"),card=$(".sv-card");
  const R=64,C=40,H=[];for(let i=0;i<R*C;i++)H.push(+REL.substr(i*2,2)/99);
  const LW=250,LH=LW*582/650,U0=.169,U1=.388,V0=.172,V1=.833,D=1100;
  return{len:10.5,still:7,from:1.5,draw(t,g){
    const up=io(sg(t,.7,2.4))*(1-io(sg(t,9.5,10.4))),wob=Math.sin(t*2*Math.PI/10.5),rx=(54+2*wob)*Math.PI/180,rz=(-24+5*wob)*Math.PI/180;
    lab.style.transform=`perspective(${D}px) rotateX(${rx}rad) rotateZ(${rz}rad)`;sh.style.transform=`translate(6px,26px) ${lab.style.transform}`;
    const cx=lab.offsetLeft+LW/2,cy=lab.offsetTop+LH/2,cX=Math.cos(rx),sX=Math.sin(rx),cZ=Math.cos(rz),sZ=Math.sin(rz);
    const P=(x,y,z)=>{const a=x*cZ-y*sZ,b=x*sZ+y*cZ,Y=b*cX-z*sX,Z=b*sX+z*cX,k=D/(D-Z);return[cx+a*k,cy+Y*k,Z]};
    const sc=mix(1,1.62,up),lift=mix(1,182,up),wx=(U0+U1)/2-.5,wy=(V0+V1)/2-.5,ox=mix(wx*LW,-24,up),oy=mix(wy*LH,6,up),ww=(U1-U0)*LW*sc*mix(1,1.25,up),hh=(V1-V0)*LH*sc,amp=mix(0,10,up);
    const Q=(c,r,h)=>P(ox+(c/(C-1)-.5)*ww,oy+(r/(R-1)-.5)*hh,lift+h*amp);
    if(up>.02){
      const a=[[U0,V0],[U1,V0],[U1,V1],[U0,V1]].map(([u,v])=>P((u-.5)*LW,(v-.5)*LH,1)),b=[Q(0,0,0),Q(C-1,0,0),Q(C-1,R-1,0),Q(0,R-1,0)];
      g.lineWidth=1.2;for(let i=0;i<4;i++){const q=g.createLinearGradient(a[i][0],a[i][1],b[i][0],b[i][1]);q.addColorStop(0,`rgba(98,205,120,${up})`);q.addColorStop(1,`rgba(98,205,120,${.15*up})`);g.strokeStyle=q;g.beginPath();g.moveTo(a[i][0],a[i][1]);g.lineTo(b[i][0],b[i][1]);g.stroke()}
      g.fillStyle=`rgba(5,40,26,${.62*up})`;g.strokeStyle=`rgba(143,240,189,${.75*up})`;g.beginPath();b.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.stroke();
      g.strokeStyle=`rgba(98,205,120,${up})`;g.lineWidth=2;g.beginPath();a.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke();
      const scan=t<4.6?sg(t,2.3,4.1)*1.1:2,pts=[];for(let r=0;r<R;r++)for(let c=0;c<C;c++)pts.push(Q(c,r,H[r*C+c]));
      g.lineWidth=.6;
      const cells=[];for(let r=0;r<R-1;r++)for(let c=0;c<C-1;c++){const i=r*C+c;cells.push(i)}
      const fw=cZ>0;cells.sort((a,b)=>pts[a][2]-pts[b][2]);
      for(const i of cells){const h=(H[i]+H[i+1]+H[i+C]+H[i+C+1])/4;if(h<.07)continue;const r=(i/C|0)/(R-1),dx=H[i+1]-H[i],dy=H[i+C]-H[i];let l=cl(.42+h*.45-dx*1.5-dy*1.1,.08,1.15);const hit=r<scan,edge=Math.exp(-(((r-scan)/.035)**2));
        const A=hit?[mix(14,205,l),mix(74,255,l),mix(52,205,l)]:[mix(20,120,l),mix(48,150,l),mix(40,138,l)],gold=hit&&h>.7?(h-.7)*2.4:0;
        const f=(a,b)=>Math.min(255,mix(a,b,gold)+edge*150)|0;g.fillStyle=g.strokeStyle=`rgba(${f(A[0],255)},${f(A[1],214)},${f(A[2],110)},${up})`;
        const p=pts[i],q=pts[i+1],u=pts[i+C+1],v=pts[i+C];g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.lineTo(u[0],u[1]);g.lineTo(v[0],v[1]);g.closePath();g.fill();g.stroke()}
      if(scan<1.05){const p=Q(0,scan*(R-1),1.1),q=Q(C-1,scan*(R-1),1.1);g.strokeStyle="#b8ffd2";g.lineWidth=2.4;g.shadowColor="#6fe39b";g.shadowBlur=12;g.beginPath();g.moveTo(p[0]-5,p[1]);g.lineTo(q[0]+5,q[1]);g.stroke();g.shadowBlur=0}
    }
    const k=sg(t,2.3,4.1);
    const v=sg(t,4.35,4.6)*(1-sg(t,10.1,10.45));op(cam,1);beam.style.transform=`translateY(${-20+165*(.5-.5*Math.cos(t*2.6))}px)`;pr.style.transform=`scaleX(${k})`;
    op(ok,v);ok.style.transform=`translateY(${(1-eo(sg(t,4.35,4.75)))*40}px)`;
    tk.style.transform=`scale(${bk(sg(t,4.5,5.1))})`;tp.style.strokeDashoffset=1-eo(sg(t,4.85,5.3));const rp=((t-5)%2.4)/1.3;tk.style.setProperty("--r",1+cl(rp)*.55);tk.style.setProperty("--ro",t>5&&rp<1?(1-rp)*.7:0);
    op(ttl,sg(t,5,5.35));{const q=eo(sg(t,5.3,5.8));card.style.opacity=q;card.style.transform=`translateY(${(1-q)*16}px)`}
  }}
}

/* ---------- 02 Engage ---------- */
function engage(s,o){
  const img=`<img src="${o.base}cooker.webp" alt="">`,lg=`<img class="sv-lg" src="${o.logo}" alt="">`;
  const N=["Warranty","Loyalty","Product demo","Offers"];
  s.innerHTML=`<div class="sv-tabs">${N.map(n=>`<button type="button">${n}</button>`).join("")}</div>`+[
  `<div class="sv-pg">${lg}<div class="sv-t" style="margin-top:14px">Register warranty</div><div class="sv-hero">${img}</div><div class="sv-fld"><span>Asha Mehta</span></div><div class="sv-fld"><span>23 Dec 2026</span></div><div class="sv-btn">Register</div></div><div class="sv-cert"><svg viewBox="0 0 92 104"><path d="M46 3 87 17v34c0 25-17 42-41 50C22 93 5 76 5 51V17Z" fill="#4eab47"/><path d="m27 52 13 13 26-28" pathLength="1" stroke-dasharray="1" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><strong>2 years</strong><em>Warranty active</em></div>`,
  `<div class="sv-pg">${lg}<div class="sv-t" style="margin-top:14px;text-align:center">Your rewards</div><div class="sv-ring"><svg viewBox="0 0 156 156" fill="none" stroke-width="13" stroke-linecap="round"><circle cx="78" cy="78" r="66" stroke="#e8ecdf"/><circle cx="78" cy="78" r="66" stroke="#d9a62e" pathLength="1" stroke-dasharray="1 1"/></svg><div><strong>0</strong><small>points</small></div></div><div class="sv-plus">+250 points</div><div class="sv-btn" style="background:#8f6316">Redeem</div></div>`,
  `<div class="sv-pg">${lg}<div class="sv-t" style="margin-top:14px">How to use</div><div class="sv-vid">${img}<div class="sv-bar"><em></em></div><div class="sv-play"><svg viewBox="0 0 22 22"><path d="M3 1.500v19L20 11z" fill="#0b5a63"/></svg></div></div><div class="sv-st"><i>1</i>Fill</div><div class="sv-st"><i>2</i>Lock</div><div class="sv-st"><i>3</i>Cook</div></div>`,
  `<div class="sv-pg">${lg}<div class="sv-t" style="margin-top:14px;text-align:center">Your offer</div><div class="sv-cp">${img}<strong>20% off</strong></div><div class="sv-btn m"><span>Use now</span></div></div>`
  ].map(h=>`<div class="sv-ph"><div class="sv-sc">${h}</div><div class="sv-dim"></div></div>`).join("");
  const ph=[...s.querySelectorAll(".sv-ph")],bt=[...s.querySelectorAll(".sv-tabs button")],dm=ph.map(p=>p.querySelector(".sv-dim")),q=(i,x)=>ph[i].querySelector(x),qa=(i,x)=>[...ph[i].querySelectorAll(x)];
  const T=4.4,fl=qa(0,".sv-fld span"),cert=q(0,".sv-cert"),cp=q(0,".sv-cert path+path"),cs=q(0,".sv-cert svg"),b0=q(0,".sv-btn"),ring=q(1,"circle+circle"),pts=q(1,".sv-ring strong"),plus=q(1,".sv-plus"),play=q(2,".sv-play"),bar=q(2,".sv-bar em"),vi=q(2,".sv-vid>img"),st=qa(2,".sv-st"),cpn=q(3,".sv-cp"),b3=q(3,".sv-btn"),b3t=q(3,".sv-btn span");
  const press=(e,u,a)=>e.style.transform=`scale(${1-.07*Math.sin(Math.PI*sg(u,a,a+.3))})`;
  const api={len:T*4,still:3.6,draw(t){
    const n=Math.floor(t/T)%4,u=t-n*T,pos=n+io(sg(u,T-.6,T)),act=Math.round(pos)%4;
    ph.forEach((p,i)=>{let d=i-pos;d-=4*Math.round(d/4);const a=Math.abs(d);p.style.transform=`translateX(${d*(198-14*cl(a-1))}px) scale(${1-.19*Math.min(a,1.5)})`;p.style.zIndex=20-Math.round(a*8);p.style.opacity=cl((1.75-a)/.5);dm[i].style.opacity=cl(a)*.2;
      let v=i===n?u:(i===(n+1)%4?0:T);if(a>1.5)v=0;W[i](v)});
    bt.forEach((b,i)=>b.classList.toggle("on",i===act));
  }};
  const W=[u=>{fl.forEach((f,i)=>{const k=sg(u,.4+i*.5,.85+i*.5);f.style.clipPath=`inset(0 ${100-100*k}% 0 0)`});press(b0,u,1.55);const k=eo(sg(u,1.8,2.2));op(cert,k>0?1:0);cert.style.clipPath=`circle(${k*120}% at 50% 88%)`;cs.style.transform=`scale(${bk(sg(u,2,2.5))})`;cp.style.strokeDashoffset=1-eo(sg(u,2.3,2.7))},
    u=>{const k=eo(sg(u,.4,1.9));pts.textContent=inr(1000+250*k);ring.style.strokeDasharray=`${mix(.5,.72,k)} 1`;const b=bk(sg(u,.3,.7));plus.style.transform=`scale(${b})`},
    u=>{const k=sg(u,.8,4.2);press(play,u,.5);op(play,1-sg(u,.7,.95));bar.style.transform=`scaleX(${k})`;vi.style.transform=`translate(-50%,-50%) scale(${1+.22*io(k)}) rotate(${-2+4*io(k)}deg)`;const a=u<.8?-1:Math.min(2,k*3|0);st.forEach((e,i)=>e.classList.toggle("on",i===a))},
    u=>{const k=bk(sg(u,.1,.6));cpn.style.transform=`scale(${.86+.14*k})`;press(b3,u,1.9);const d=u>2.1;b3.classList.toggle("done",d);b3t.textContent=d?"✓ Applied":"Use now"}];
  bt.forEach((b,i)=>b.addEventListener("click",()=>api.seek(i*T)));
  return api;
}

/* ---------- 03 Trace ---------- */
const U=11,V=6.35,Zk=12.5,OX=312;let OY=262;
const M=(x,y,z=0)=>[OX+(x-y)*U,OY+(x+y)*V-z*Zk];
const pl=(a,f,x="")=>`<polygon points="${a.map(p=>M(...p).map(n=>n.toFixed(1)).join()).join(" ")}" fill="${f}" ${x}/>`;
const bx=(x,y,w,d,h,c,z=0)=>pl([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],c[1])+pl([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],c[2])+pl([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],c[0]);
const G1=["#3a8f73","#1f5b4b","#174639"],G2=["#2f7a62","#1d5546","#153f34"],WH=["#f1f6f2","#c9d7cf","#a9bcb2"],GR=["#1b5243","#11392e","#0b2a21"],OR=["#ffd879","#d9a62e","#b07f14"],RD=["#ffc2d0","#ff7c9c","#d24f70"],MN=["#ffffff","#c4efd6","#8fd9b1"];
const win=(x,y,n,z,h,s="l",c="#ffe9a8")=>Array.from({length:n},(_,i)=>s==="l"?pl([[x+i*.62,y,z],[x+i*.62+.36,y,z],[x+i*.62+.36,y,z+h],[x+i*.62,y,z+h]],c):pl([[x,y-i*.62,z],[x,y-i*.62-.36,z],[x,y-i*.62-.36,z+h],[x,y-i*.62,z+h]],c)).join("");
const truck=(ax,c)=>{const b=(x,y,w,d,h,k,z)=>ax?bx(y,x,d,w,h,k,z):bx(x,y,w,d,h,k,z);return`<ellipse cx="${OX}" cy="${OY+3}" rx="19" ry="10" fill="#00130f" opacity=".35"/>`+(ax===1?b(-1.05,-.42,.55,.84,.75,G2,.18)+b(-.45,-.45,1.5,.9,1.05,c,.18):b(-1.05,-.45,1.5,.9,1.05,c,.18)+b(.5,-.42,.55,.84,.75,G2,.18))};
const van=c=>`<ellipse cx="${OX}" cy="${OY+2}" rx="10" ry="5" fill="#00130f" opacity=".35"/>`+bx(-.36,-.36,.72,.72,.72,c,.05);
function trace(s,o){
  const A=[-17,0],B=[0,0],D=[0,-17],LX=s.parentNode.classList.contains("nw")?-111:-111,EX=s.parentNode.classList.contains("nw")?0:Math.max(0,s.offsetHeight-580)*.35;OY=262+EX;
  const plate=(c)=>bx(c[0]-4.3,c[1]-4.3,8.6,8.6,.5,GR,-.5);
  const road=(x,y,w,d)=>pl([[x,y],[x+w,y],[x+w,y+d],[x,y+d]],"#0a211b");
  const ln=(a,b,c="#ffffff55",d="5 6",w=1.4)=>{const p=M(...a),q=M(...b);return`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`};
  // tracking points: x,y,scan time,kind
  const PT=[[-17,-3.2,1,"n"],[-14,0,2.2,"n"],[-9.8,0,2.9,"m"],[-6.2,0,3.5,"m"],[-2.8,0,4.2,"n"],[0,3.1,6.1,"n"],[3.1,0,6.3,"n"],[0,-3,5.4,"n"],[0,-6.3,7.2,"m"],[0,-9.7,7.8,"m"],[0,-14.1,8.5,"n"],[3.1,-17,9.9,"n"],[-3.1,-17,10,"n"],[0,-20.1,10.2,"n"]];
  const pin=(p,i)=>{const q=M(p[0],p[1]),big=p[3]==="n",r=big?8:5.5,h=big?25:15;return`<g class="pt" transform="translate(${q[0]} ${q[1]})"><ellipse class="rp" rx="13" ry="7.500" fill="none" stroke="#7df0b6" stroke-width="2"/><ellipse rx="4" ry="2.300" fill="#00130f" opacity=".5"/><path d="M0 0V${-h+r}" stroke="#fff" stroke-width="2"/><circle class="hd" cy="${-h}" r="${r}" fill="#0c3a34" stroke="#cfe9dd" stroke-width="2"/>${big?`<path class="ck" d="M-3.600 ${-h+.2} l2.600 2.700 4.800-5.300" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>`:""}</g>`};
  const city=(x,y,n)=>{const p=M(x,y);const w=n.length*8.2+26;return`<text class="cy" x="${p[0]}" y="${p[1]}" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">${n}</text>`};
  const rl=(x,y,n)=>{const p=M(x,y);return`<text class="rt" x="${p[0]}" y="${p[1]}" text-anchor="middle" fill="#c9f3ea" font-size="12.500" font-weight="600">${n}</text>`};
  const b=(c,h)=>`<g>${h.map(f=>f(c[0],c[1])).join("")}</g>`;
  const back={A:b(A,[(x,y)=>bx(x-3.8,y-3.8,2.8,2.8,1.3,G1)+bx(x-3.5,y-3.5,.5,.5,2.5,WH,1.3)+bx(x-2.500,y-3.5,.5,.5,2,WH,1.3)+win(x-3.6,y-1,4,.45,.45),(x,y)=>bx(x+1,y-3.7,2.5,2.4,1.1,G2)+win(x+1.2,y-1.3,4,.4,.35),(x,y)=>bx(x-3.7,y+1.1,2.4,2.4,.9,G2)+win(x-3.5,y+3.5,4,.3,.35)]),
    B:b(B,[(x,y)=>bx(x-3.7,y-3.7,2.6,2.6,2.6,G1)+win(x-3.5,y-1.1,4,.5,.35)+win(x-3.5,y-1.1,4,1.2,.35)+win(x-3.5,y-1.1,4,1.9,.35),(x,y)=>bx(x+1.1,y-3.6,2.5,2.4,1.5,G2)+win(x+1.3,y-1.2,4,.4,.35)+win(x+1.3,y-1.2,4,.95,.3),(x,y)=>bx(x-3.7,y+1.1,2.5,2.4,1.2,G2)+win(x-3.5,y+3.5,4,.4,.4)]),
    D:b(D,[(x,y)=>bx(x-3.7,y-3.7,2.4,2.4,2,G2)+win(x-3.5,y-1.3,4,.5,.35)+win(x-3.5,y-1.3,4,1.2,.35),(x,y)=>bx(x+1.1,y-3.7,2.4,2.4,1.3,G1)+win(x+1.3,y-1.3,4,.4,.4),(x,y)=>bx(x-3.7,y+1.1,2.4,2.4,1.1,G1)+win(x-3.5,y+3.5,4,.35,.4)])};
  const awn=(x,y)=>[0,1,2,3,4].map(i=>pl([[x+i*.48,y,1],[x+i*.48+.48,y,1],[x+i*.48+.48,y+.5,.72],[x+i*.48,y+.5,.72]],i%2?"#fff":"#e0b23a")).join("");
  const front={A:bx(-15.800,1.2,2.3,2.2,.8,G1),B:bx(1.2,1.2,2.4,2.2,.9,G1)+awn(1.2,3.4),D:bx(1.2,-15.800,2.4,2.2,.9,G2)+awn(1.2,-13.600)};
  const hw=pl([[-13,-.75],[-4,-.75],[-4,.75],[-13,.75]],"#0a211b")+pl([[-.75,-13],[.75,-13],[.75,-4],[-.75,-4]],"#0a211b");
  const lcl=c=>road(c[0]-4.3,c[1]-.75,8.6,1.5)+road(c[0]-.75,c[1]-4.3,1.5,8.6)+ln([c[0]-4.2,c[1]],[c[0]+4.2,c[1]],"#ffffff40","3 5",1)+ln([c[0],c[1]-4.2],[c[0],c[1]+4.2],"#ffffff40","3 5",1);
  const z=M(0,10.8);
  // person, seen from behind, watching the laptop
  const person=`<g class="who"><path d="M-600 552h1900v80H-600z" fill="#0b5a63"/><path d="M-600 567h1900v80H-600z" fill="#02343a"/>
   <path d="M244 540h226l14 12H230z" fill="#c9d7d3"/><path d="M322 543h70l4 5h-78z" fill="#9fb3ad"/><rect x="250" y="388" width="214" height="152" rx="11" fill="#0c1814"/><rect x="257" y="395" width="200" height="134" rx="5" fill="#f4f8f6"/>
   <g class="scr"></g>
   <g transform="translate(596 552)"><path d="M-34-30h22v30h-22z" fill="#e0b23a"/><path d="M-12-24c10-2 10 17 0 15" fill="none" stroke="#e0b23a" stroke-width="4"/></g>
   <g class="arm"><path d="M462 540 C436 536 424 544 402 545 C396 545 394 553 402 555 L470 562Z" fill="#c98d62"/><path d="M516 508 C486 520 462 528 440 535 L450 562 L540 562Z" fill="#dfe9e4"/></g>
   <path d="M428 582 C430 530 440 502 474 490 C488 485 498 481 501 471 L539 471 C542 481 552 485 566 490 C600 502 610 530 612 582Z" fill="#f1f6f2"/><path d="M520 482v100" stroke="#d3e0d9" stroke-width="2"/><path d="M458 582c0-26 3-44 12-54M582 582c0-26-3-44-12-54" stroke="#cad9d1" stroke-width="2.500" fill="none"/>
   <path d="M498 488 C508 498 532 498 542 488 L539 470 H501Z" fill="#0d4d35"/>
   <g class="hd2"><path d="M503 446h34v30c-8 8-26 8-34 0z" fill="#b97d54"/><ellipse cx="484" cy="430" rx="6" ry="9" fill="#c98d62"/><ellipse cx="556" cy="430" rx="6" ry="9" fill="#c98d62"/><path d="M485 424c-3-34 14-52 36-52s38 18 35 52c-2 24-14 38-35 38s-34-14-36-38Z" fill="#1d1512"/><path d="M494 402c6-16 16-22 28-22" stroke="#4a362d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M482 420c-2-36 16-55 38.500-55S561 384 558 420" fill="none" stroke="#0b1f1a" stroke-width="5"/><rect x="474" y="416" width="13" height="26" rx="6" fill="#4eab47"/><rect x="553" y="416" width="13" height="26" rx="6" fill="#4eab47"/></g></g>`;
  s.innerHTML=`<svg class="full" viewBox="0 0 620 ${s.offsetHeight}"><defs><radialGradient id="svz"><stop stop-color="#ff7c9c" stop-opacity=".5"/><stop offset="1" stop-color="#ff7c9c" stop-opacity="0"/></radialGradient></defs>
   ${plate(D)}${plate(A)}${bx(-13,-1,9,2,.3,GR,-.3)}${bx(-1,-13,2,9,.3,GR,-.3)}${hw}
   ${lcl(D)}${lcl(A)}${ln([-13,0],[-4,0])}${ln([0,-13],[0,-4])}
   ${ln([0,4],[0,9.6],"#ff9db4","4 6",2)}${plate(B)}${lcl(B)}
   <ellipse cx="${z[0]}" cy="${z[1]}" rx="46" ry="27" fill="url(#svz)" class="zg"/><g class="zone"><ellipse cx="${z[0]}" cy="${z[1]}" rx="30" ry="17" fill="none" stroke="#ff9db4" stroke-width="2" stroke-dasharray="4 5"/><path d="M${z[0]} ${z[1]} c-17-19-14-37 0-37s17 18 0 37Z" fill="#ff5f84" stroke="#fff" stroke-width="2"/><path d="M${z[0]} ${z[1]-29}v9m0 5v.500" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/></g>
   <path class="t1" fill="none" stroke="#5fe0a0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path class="t2" fill="none" stroke="#5fe0a0" stroke-width="3" stroke-linecap="round"/>
   ${back.D}${back.A}${back.B}<g class="mv"></g>${front.D}${front.A}${front.B}
   ${PT.map(pin).join("")}
   ${city(-20.500,-3.5,"Pune").replace(/y="[\d.]+"/,`y="${62+EX}"`)}${city(-1,-1,"Mumbai").replace(/x="[\d.]+" y="[\d.]+"/,`x="312" y="${174+EX}"`)}${city(0,-21,"Delhi").replace(/x="[\d.]+" y="[\d.]+"/,`x="499" y="${76+EX}"`)}
   <g class="sig"></g><g class="low" transform="translate(${LX} ${s.offsetHeight-580})">${person}</g></svg>
   <div class="sv-chip"><i></i><span>Live tracking</span></div>`;
  const $=q=>s.querySelector(q),NS="http://www.w3.org/2000/svg",mv=$(".mv"),mk=h=>{const g=document.createElementNS(NS,"g");g.innerHTML=h;mv.appendChild(g);return g};
  const tk=mk(truck(0,MN)),tr=mk(truck(1,MN)),v0=mk(van(MN)),vs=[mk(van(OR)),mk(van(OR)),mk(van(OR))],bad=mk(van(RD)),b2=mk(van(OR));
  const pts=[...s.querySelectorAll(".pt")].map((g,i)=>({g,t:PT[i][2],h:g.querySelector(".hd"),c:g.querySelector(".ck"),r:g.querySelector(".rp")}));
  const chip=$(".sv-chip"),ct=$(".sv-chip span"),zone=$(".zone"),zg=$(".zg"),t1=$(".t1"),t2=$(".t2"),scr=$(".scr"),hd=$(".hd2"),arm=$(".arm"),sig=$(".sig");
  // laptop screen: small copy of the map
  const L=p=>{const q=M(p[0],p[1]);return[262+(q[0]-60)*.29,404+(q[1]-108-EX)*.42]};
  const LI=(a,b)=>{const p=L(a),q=L(b);return`<path d="M${p}L${q}" stroke="#a8c9c2" stroke-width="2.500"/>`};
  scr.innerHTML=`<g transform="translate(18 8)">${LI(A,B)+LI(B,D)+LI(A,[-17,-3])+LI(B,[3,0])+LI(D,[3,-17])+LI(D,[-3,-17])+LI(D,[0,-20])+LI(B,[0,13])}${PT.map(p=>{const q=L(p);return`<circle class="ld" cx="${q[0]}" cy="${q[1]}" r="${p[3]==="n"?4.6:3}" fill="#c3d4cd"/>`}).join("")}<circle class="lz" cx="${L([0,13])[0]}" cy="${L([0,13])[1]}" r="6" fill="#d0305a"/></g><g class="al" transform="translate(-16 0)"><path d="M421 487l15 27h-30z" fill="#d0305a" stroke="#d0305a" stroke-width="4" stroke-linejoin="round"/><path d="M421 496v9m0 4.500v.500" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
  const ld=[...scr.querySelectorAll(".ld")],lz=scr.querySelector(".lz"),al=scr.querySelector(".al");
  sig.innerHTML=PT.map(()=>'<circle r="4" fill="#c9ffe2"/>').join("")+'<circle r="5" fill="#ff7c9c"/>';const sd=[...sig.children],DY=s.offsetHeight-580;
  const at=(g,x,y,v)=>{const p=M(x,y);g.setAttribute("transform",`translate(${(p[0]-OX).toFixed(1)} ${(p[1]-OY).toFixed(1)})`);g.style.opacity=v;g.style.display=v<.01?"none":""};
  const path=(w,t)=>{for(let i=1;i<w.length;i++)if(t<w[i][2]){const a=w[i-1],b=w[i],k=io(sg(t,a[2],b[2]));return[mix(a[0],b[0],k),mix(a[1],b[1],k)]}return w[w.length-1]};
  const R0=[[-17,-3.2,.8],[-17,-3.2,1.2],[-17,0,1.7],[-14,0,2.2]],R1=[[-14,0,2.4],[-2.8,0,4.2],[-2.8,0,4.6],[0,0,5]],R2=[[0,0,5],[0,-3,5.4],[0,-3,6.4],[0,-14.1,8.5]];
  const tr1=(w,t)=>{let d="",last;for(let i=0;i<w.length;i++){if(w[i][2]>t)break;d+=(d?"L":"M")+M(w[i][0],w[i][1]).map(n=>n.toFixed(1));last=i}if(last===undefined)return"";const p=path(w,t);return d+"L"+M(p[0],p[1]).map(n=>n.toFixed(1))};
  return{len:15,still:12.5,from:.5,draw(t){
    const out=1-sg(t,14.4,14.95),all=[...R0,...R1.slice(1),...R2.slice(1)];
    t1.setAttribute("d",tr1(all,t)||"M0 0");t1.style.opacity=(t>.8?1:0)*out;
    t2.setAttribute("d",t>8.9?[[3.1,-17],[-3.1,-17],[0,-20.1]].map(e=>{const k=io(sg(t,9,10));return"M"+M(0,-14.1)+"L"+M(0,-17)+"L"+M(mix(0,e[0],k),mix(-17,e[1],k))}).join(""):"M0 0");t2.style.opacity=(t>8.9?1:0)*out;
    let p=path(R0,t);at(v0,p[0],p[1],sg(t,.4,.8)*(1-sg(t,2.2,2.4)));
    p=path(R1,t);at(tk,p[0],p[1],sg(t,2.2,2.4)*(1-sg(t,4.95,5.05)));
    p=path(R2,t);at(tr,p[0],p[1],sg(t,4.95,5.05)*(1-sg(t,8.7,8.9)));
    [[3.1,-17],[-3.1,-17],[0,-20.1]].forEach((e,i)=>{const w=[[0,-14.1,8.7],[0,-17,9.1],[e[0],e[1],9.9+i*.1]];p=path(w,t);at(vs[i],p[0],p[1],sg(t,8.7,8.85)*out)});
    p=path([[0,0,5.2],[3.1,0,6.2]],t);at(b2,p[0],p[1],sg(t,5.2,5.4)*out);
    p=path([[0,0,5.6],[0,3.1,6.1],[0,3.1,6.3],[0,10.8,7.8]],t);at(bad,p[0],p[1],sg(t,5.6,5.8)*(1-sg(t,7.8,8)));
    pts.forEach((q,i)=>{const on=t>=q.t&&out>.5,k=t-q.t;q.h.setAttribute("fill",on?"#12936a":"#0c3a34");q.h.setAttribute("stroke",on?"#fff":"#9cc9bf");if(q.c)q.c.style.opacity=on?1:0;const r=cl(k/.9);q.r.style.opacity=k>0&&k<.9?1-r:0;q.r.setAttribute("transform",`scale(${.6+r*1.6})`);q.h.style.transform=k>0&&k<.4?`scale(${1+.3*Math.sin(Math.PI*k/.4)})`:"";q.h.style.transformBox="fill-box";q.h.style.transformOrigin="50% 50%";
      ld[i].setAttribute("fill",t>q.t+.75&&out>.5?"#1b9d6d":"#c3d4cd");const a=M(PT[i][0],PT[i][1]),u=io(cl(k/.8)),l=L(PT[i]),e=[l[0]+18+LX,l[1]+8+DY];sd[i].style.opacity=k>0&&k<.8?Math.sin(Math.PI*cl(k/.8))*.95+.05:0;sd[i].setAttribute("cx",mix(a[0],e[0],u));sd[i].setAttribute("cy",mix(a[1]-25,e[1],u)-26*Math.sin(Math.PI*u))});
    const zb=t>7.8&&out>.5,zk=bk(sg(t,7.7,8.1))*out;op(zone,zk>0?1:0);zone.style.transformOrigin=`${z[0]}px ${z[1]}px`;zone.style.transform=`scale(${zk})`;op(zg,zb?.7+.3*Math.sin(t*5):0);
    {const k=t-7.8,u=io(cl(k/.8)),e=L([0,13]),n=sd[PT.length];n.style.opacity=k>0&&k<.8?1:0;n.setAttribute("cx",mix(z[0],e[0]+18+LX,u));n.setAttribute("cy",mix(z[1]-18,e[1]+8+DY,u)-20*Math.sin(Math.PI*u))}
    const ab=t>8.55&&out>.5;op(lz,ab?.65+.35*Math.sin(t*7):0);op(al,ab?1:0);
    const bd=t>7.8&&t<10.4;chip.classList.toggle("bad",bd);const m=t<.8?"Live tracking":t<2.4?"Within Pune":t<4.2?"Pune to Mumbai":t<6.4?"Within Mumbai":t<7.8?"Mumbai to Delhi":bd?"Diversion found":"Delivered";if(ct.textContent!==m)ct.textContent=m;
    const lk=io(sg(t,8,8.4))-io(sg(t,10.5,11.2));hd.setAttribute("transform",`rotate(${(Math.sin(t*.84)*1.6-5*lk).toFixed(2)} 520 474) translate(${(-2*lk).toFixed(1)} ${(2*lk).toFixed(1)})`);arm.setAttribute("transform",`translate(${(Math.sin(t*9)*(Math.sin(t*1.7)>0?1.5:0)).toFixed(2)} 0)`);
  }}
}

/* ---------- 04 Insights ---------- */
function insights(s,o){
  const hot=[["Mumbai",72.9,19,1],["Delhi",77.2,28.6,.85],["Dubai",55.3,25.2,.8],["London",-.1,51.5,.75],["Frankfurt",8.7,50.1,.6],["New York",-74,40.7,.85],["Los Angeles",-118,34,.65],["Mexico City",-99,19.4,.5],["Sao Paulo",-46.600,-23.500,.8],["Lagos",3.4,6.5,.65],["Nairobi",36.8,-1.300,.5],["Johannesburg",28,-26.200,.55],["Jakarta",106.800,-6.200,.7],["Singapore",103.800,1.3,.55],["Shanghai",121.500,31.2,.8],["Tokyo",139.700,35.700,.65],["Sydney",151.200,-33.900,.6]];
  s.innerHTML=`<canvas></canvas><div class="sv-chip"><i></i><span>Live worldwide</span></div>
  <div class="sv-pin pa"><b>Demand up 18%</b></div><div class="sv-pin r pb"><b>Same code, two places</b></div>
  <div class="sv-cards"><div class="sv-cd"><h4>Genuine scans</h4><strong>0</strong><svg viewBox="0 0 150 42" preserveAspectRatio="none"><path d="M0 34C14 30 22 35 36 29S58 22 74 25 98 17 112 15 134 6 150 4V42H0Z" fill="#4eab4726"/><path pathLength="1" stroke-dasharray="1" d="M0 34C14 30 22 35 36 29S58 22 74 25 98 17 112 15 134 6 150 4" fill="none" stroke="#4eab47" stroke-width="2.500" vector-effect="non-scaling-stroke"/></svg></div>
  <div class="sv-cd"><h4>Demand, Europe</h4><strong style="color:#2b7f3f">+18%</strong><div class="sv-bars"><div><i style="width:72%"></i></div><div><i class="n" style="width:92%"></i></div></div></div>
  <div class="sv-cd"><h4>Suspect scans</h4><strong style="color:#b3264a">12</strong><div class="sv-dots">${"<i></i>".repeat(12)}</div></div></div>`;
  const $=q=>s.querySelector(q),cds=[...s.querySelectorAll(".sv-cd")],num=$(".sv-cd strong"),sp=$(".sv-cd path+path"),bars=[...s.querySelectorAll(".sv-bars i")],pa=$(".pa"),pb=$(".pb"),chip=$(".sv-chip"),ct=$(".sv-chip span");
  const nw=s.offsetWidth<500,W=s.offsetWidth-(nw?16:28),X0=nw?8:14,EX=nw?0:Math.max(0,s.offsetHeight-580),Y0=nw?92:74+EX*.28,K=W/360,KY=K*(nw?1.6:1.5+EX*.0012);
  const XY=(lo,la)=>[X0+(lo+180)*K,Y0+(77-la)*KY];
  const dots=[];WORLD.forEach((h,r)=>{const b=BigInt("0x"+h);for(let c=0;c<150;c++)if(b>>BigInt(149-c)&1n){const lo=-180+(c+.5+(r%2?.5:0))*2.4,la=77-r*2.4,p=XY(lo,la);let v=0,m=0;hot.forEach((q,i)=>{const d=((lo-q[1])*Math.cos(la*Math.PI/180))**2+(la-q[2])**2,e=q[3]*Math.exp(-d/72);if(e>v){v=e;m=i}});const eu=Math.exp(-(((lo-6)/13)**2+((la-48)/8)**2));dots.push([p[0],p[1],v,m,eu])}});
  const ramp=[[0,[255,255,255,.26]],[.16,[255,255,255,.4]],[.32,[196,223,192,.92]],[.5,[127,190,106,1]],[.7,[224,161,58,1]],[1,[255,210,80,1]]],lut=Array.from({length:101},(_,i)=>{const v=i/100;let j=1;while(j<ramp.length-1&&ramp[j][0]<v)j++;const a=ramp[j-1],b=ramp[j],k=cl((v-a[0])/(b[0]-a[0]));return`rgba(${a[1].map((q,n)=>n<3?Math.round(mix(q,b[1][n],k)):mix(q,b[1][n],k).toFixed(2)).join()})`});
  const rr=rnd(11),pg=Array.from({length:46},()=>{const h=hot[rr()*hot.length|0];return[h,rr()*12,(rr()-.5)*10,(rr()-.5)*7]});
  const F=XY(3.4,6.5),J=XY(106.8,-6.2),eu=XY(4,53);pa.style.left=eu[0]+"px";pa.style.top=eu[1]-30+"px";pb.style.left=(F[0]+J[0])/2+"px";
  const cy=Math.min(F[1],J[1])-54;pb.style.top=(F[1]+J[1])/2+(nw?92:84)+"px";
  const Bz=k=>[(1-k)**2*F[0]+2*k*(1-k)*(F[0]+J[0])/2+k*k*J[0],(1-k)**2*F[1]+2*k*(1-k)*((F[1]+J[1])/2+76)+k*k*J[1]];
  return{len:12,still:9.5,draw(t,g){
    const out=1-sg(t,11.3,11.9),gr=i=>eo(sg(t,.3+i*.07,1.5+i*.07))*out,G=hot.map((h,i)=>gr(i)*(1+.07*Math.sin(t*2.6+i*1.9))),eb=io(sg(t,3.6,4.4))*(1-io(sg(t,6.6,7.2))),rd=sg(t,7.2,7.5)*out;
    const rad=K*.86;
    for(const d of dots){let v=d[2]*G[d[3]];v=Math.min(1,v+d[4]*.5*eb);const f=v<.16?0:v;g.fillStyle=lut[cl(v*100|0,0,100)];g.beginPath();g.arc(d[0],d[1]-f*f*15,rad*(1+.35*f),0,7);g.fill()}
    hot.forEach((h,i)=>{const p=XY(h[1],h[2]),k=G[i],H=(14+22*h[3])*k;if(k<.05)return;const y=p[1]-h[3]*h[3]*15*k,q=g.createLinearGradient(0,y,0,y-H);q.addColorStop(0,"#fff0");q.addColorStop(1,"#fff");g.strokeStyle=q;g.lineWidth=1.5;g.beginPath();g.moveTo(p[0],y);g.lineTo(p[0],y-H);g.stroke();g.fillStyle="#fff";g.beginPath();g.arc(p[0],y-H,2.300,0,7);g.fill()});
    pg.forEach(q=>{const k=(t-q[1])/1.3;if(k<0||k>1||t<1)return;const p=XY(q[0][1]+q[2],q[0][2]+q[3]);g.strokeStyle=`rgba(255,226,140,${(1-k)*.8*out})`;g.lineWidth=1.4;g.beginPath();g.ellipse(p[0],p[1],3+15*k,2+9*k,0,0,7);g.stroke()});
    if(rd>0){const k=io(sg(t,7.5,8.6));g.strokeStyle=`rgba(255,122,150,${rd})`;g.lineWidth=2.6;g.setLineDash([7,6]);g.lineDashOffset=-t*22;g.beginPath();for(let i=0;i<=40;i++){const p=Bz(k*i/40);i?g.lineTo(...p):g.moveTo(...p)}g.stroke();g.setLineDash([]);
      [[F,1],[J,sg(k,.96,1)]].forEach(([p,a])=>{if(!a)return;const w=(t*.9)%1;g.strokeStyle=`rgba(255,122,150,${(1-w)*rd})`;g.lineWidth=2;g.beginPath();g.ellipse(p[0],p[1],6+20*w,4+13*w,0,0,7);g.stroke();g.fillStyle=`rgba(255,72,112,${rd*a})`;g.strokeStyle=`rgba(255,255,255,${rd*a})`;g.beginPath();g.arc(p[0],p[1],6,0,7);g.fill();g.stroke()})}
    op(pa,eb);pa.style.transform=`translate(-50%,-100%) translateY(${(1-eb)*8}px)`;const b=sg(t,8.5,8.8)*out;op(pb,b);pb.style.transform=`translate(-50%,-100%) translateY(${(1-b)*8}px)`;
    const bad=t>8.5&&out>.5;chip.classList.toggle("bad",bad);const m=bad?"Suspect scans":"Live worldwide";if(ct.textContent!==m)ct.textContent=m;
    num.textContent=inr(48210*eo(sg(t,.4,3))+(t>3?(t-3)*9:0));sp.style.strokeDashoffset=1-io(sg(t,.4,2.6));bars.forEach((e,i)=>e.style.transform=`scaleX(${eo(sg(t,3.7+i*.4,4.5+i*.4))})`);
    [0,3.6,8.3].forEach((a,i)=>{const k=eo(sg(t,a,a+.5));cds[i].style.opacity=.3+.7*k;cds[i].style.transform=`translateY(${(1-k)*8}px)`});
  }}
}

const K={auth,engage,trace,insights},ALT={auth:"A phone reads the raised 3D pattern on a Checko label and shows that the product is genuine.",engage:"Four phone screens: warranty registration, loyalty points, a product demo and a personal offer.",trace:"Products tracked within and between Pune, Mumbai and Delhi while a person watches the whole chain on a laptop.",insights:"A world map of scans, showing rising demand in Europe and one code scanned in two countries."};
window.mountCheckoSolution=function(el,kind,opt){
  const o=Object.assign({base:"/checko-solutions/",logo:"/assets/checko.svg",logoDark:"/assets/checko-on-dark.svg"},opt),root=document.createElement("div");
  root.className="sv sv-"+kind;root.setAttribute("role",kind==="engage"?"group":"img");root.setAttribute("aria-label",ALT[kind]);
  el.appendChild(root);
  let st,api,g,cv,t=0,raf=0,prev=0,th=0,want=false,seen=true,mode;const calm=matchMedia("(prefers-reduced-motion: reduce)");
  const build=()=>{root.innerHTML="";st=document.createElement("div");st.className="sv-s";if(th)st.style.height=th+"px";root.classList.toggle("nw",mode);root.appendChild(st);api=K[kind](st,o);api.seek=x=>{t=x;draw()};cv=st.querySelector("canvas");g=cv&&cv.getContext("2d")};
  const draw=()=>{if(!api)return;if(g){const k=cv._k;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,st.offsetWidth,st.offsetHeight)}api.draw(t,g)};
  const size=()=>{const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;const n=w<470;const tall=!n&&(kind==="trace"||kind==="insights")?Math.round(cl(620*h/w,580,820)):0;if(n!==mode||Math.abs(tall-th)>6){mode=n;th=tall;build()}
    const W=st.offsetWidth,H=st.offsetHeight,k=Math.min(w/W,h/H,1.35);st.style.transform=`scale(${k}) translate(-50%,-50%)`;
    if(cv){cv._k=Math.min(3,Math.max(1,k)*Math.min(2,devicePixelRatio||1));cv.width=W*cv._k;cv.height=H*cv._k}
    if(calm.matches)t=api.still;draw()};
  const loop=n=>{raf=0;if(!want||!seen||calm.matches)return;const d=Math.min(.1,(n-prev)/1000);prev=n;t=(t+d)%api.len;draw();raf=requestAnimationFrame(loop)};
  const go=()=>{if(want&&seen&&!raf&&!calm.matches){prev=performance.now();raf=requestAnimationFrame(loop)}};
  const ro=new ResizeObserver(size);ro.observe(root);const ob=new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;go()});ob.observe(root);size();
  return root._sv={play(restart){if(restart!==false&&!want)t=api?(calm.matches?api.still:api.from||0):0;want=true;draw();go()},pause(){want=false},seek(x){want=false;t=x;draw()},destroy(){want=false;ro.disconnect();ob.disconnect();cancelAnimationFrame(raf);root.remove()}};
};
})();
