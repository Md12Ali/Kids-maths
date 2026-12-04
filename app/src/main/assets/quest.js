/* Maths Quest — Year 2 to Year 5 (UK National Curriculum style)
   Levels must be passed (8/10 right first time) to unlock the next.
   Each year ends with a Challenge that unlocks the next year. */
(function(){
// ---------------- helpers ----------------
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[Math.floor(Math.random()*a.length)];
const SH=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const N=n=>Number(n).toLocaleString('en-GB',{maximumFractionDigits:3});
const dec=(x,dp=3)=>String(Math.round(x*10**dp)/10**dp);
const FR=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
const MIX=(w,n,d)=>`${w}${n?' '+FR(n,d):''}`;
const NAMES={2:'half',3:'third',4:'quarter',5:'fifth',6:'sixth',7:'seventh',8:'eighth',9:'ninth',10:'tenth',12:'twelfth',100:'hundredth'};
const fracWord=(n,d)=>{const w=NAMES[d]||(d+'th');return n+' '+(n==1?w:(w==='half'?'halves':w+'s'))};
const PAD=(ans,prompt,scene='',how=[])=>({type:'pad',ans:String(ans),prompt,scene,how});
const MC=(ans,opts,prompt,scene='',how=[])=>({type:'mc',ans:String(ans),opts:SH([...new Set([String(ans),...opts.map(String)])].slice(0,4)),prompt,scene,how});
function numDistract(a,spread){const s=new Set();let g=0;while(s.size<3&&g++<60){const v=a+P([-1,1])*R(1,spread);if(v!==a&&v>=0)s.add(v)}return [...s]}
const NAMES_P=['Sam','Aisha','Zayn','Lily','Omar','Ella','Yusuf','Mia','Adam','Sara'];
const ITEMS=['stickers','marbles','sweets','cards','pencils','books','apples','stamps'];

// --------- column method explanations ---------
function colAdd(a,b){const s=[],A=String(a).split('').reverse(),B=String(b).split('').reverse(),pl=['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'];let c=0;
  for(let i=0;i<Math.max(A.length,B.length);i++){const x=+(A[i]||0),y=+(B[i]||0),t=x+y+c;s.push(`${pl[i]}: ${x} + ${y}${c?' + 1 carried':''} = ${t}${t>9?` → write ${t%10}, carry 1`:''}`);c=t>9?1:0}
  if(c)s.push('write the last carried 1 at the front');s.push(`answer: ${N(a+b)}`);return s}
function colSub(a,b){const s=[],A=String(a).split('').reverse().map(Number),B=String(b).split('').reverse(),pl=['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'];
  for(let i=0;i<A.length;i++){let x=A[i];const y=+(B[i]||0);if(x<y){let j=i+1;while(A[j]===0){A[j]=9;j++}A[j]--;x+=10;s.push(`${pl[i]}: ${x-10} is smaller than ${y}, so exchange 1 from the next column → ${x} − ${y} = ${x-y}`)}else s.push(`${pl[i]}: ${x} − ${y} = ${x-y}`)}
  s.push(`answer: ${N(a-b)}`);return s}
function partMul(a,b){const d=String(a).split('').map(Number),L=d.length,parts=d.map((x,i)=>x*10**(L-1-i)).filter(x=>x);
  return [`split ${N(a)} into ${parts.map(N).join(' + ')}`,...parts.map(p=>`${N(p)} × ${b} = ${N(p*b)}`),`add them: ${parts.map(p=>N(p*b)).join(' + ')} = ${N(a*b)}`]}

// ---------------- pictures (SVG) ----------------
function pie(k,d){let s='';const r=70,c=80;for(let i=0;i<d;i++){const a1=(i/d)*2*Math.PI-Math.PI/2,a2=((i+1)/d)*2*Math.PI-Math.PI/2;
  const x1=c+r*Math.cos(a1),y1=c+r*Math.sin(a1),x2=c+r*Math.cos(a2),y2=c+r*Math.sin(a2);
  s+=`<path d="M${c},${c} L${x1},${y1} A${r},${r} 0 ${d===1?1:0} 1 ${x2},${y2} Z" fill="${i<k?'#FF8FAB':'#fff'}" stroke="#2B2D42" stroke-width="3"/>`}
  return `<svg width="160" height="160" viewBox="0 0 160 160">${s}</svg>`}
function bar(k,d){let s='';const w=240/d;for(let i=0;i<d;i++)s+=`<rect x="${10+i*w}" y="10" width="${w}" height="60" fill="${i<k?'#6EC6FF':'#fff'}" stroke="#2B2D42" stroke-width="3"/>`;
  return `<svg width="260" height="80" viewBox="0 0 260 80">${s}</svg>`}
const ROM=n=>{const m=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let s='';for(const [v,r] of m)while(n>=v){s+=r;n-=v}return s};
function clock(h,m,roman){let s='<circle cx="100" cy="100" r="92" fill="#fff" stroke="#2B2D42" stroke-width="6"/>';
  for(let i=1;i<=12;i++){const a=i*Math.PI/6-Math.PI/2;s+=`<text x="${100+72*Math.cos(a)}" y="${100+72*Math.sin(a)+7}" font-size="${roman?15:20}" text-anchor="middle" font-family="sans-serif" fill="#2B2D42">${roman?ROM(i):i}</text>`}
  for(let i=0;i<60;i++){const a=i*Math.PI/30;const r1=i%5?86:82;s+=`<line x1="${100+r1*Math.cos(a)}" y1="${100+r1*Math.sin(a)}" x2="${100+90*Math.cos(a)}" y2="${100+90*Math.sin(a)}" stroke="#2B2D42" stroke-width="${i%5?1:3}"/>`}
  const ha=((h%12)+m/60)*Math.PI/6-Math.PI/2,ma=m*Math.PI/30-Math.PI/2;
  s+=`<line x1="100" y1="100" x2="${100+45*Math.cos(ha)}" y2="${100+45*Math.sin(ha)}" stroke="#E63946" stroke-width="8" stroke-linecap="round"/>`;
  s+=`<line x1="100" y1="100" x2="${100+68*Math.cos(ma)}" y2="${100+68*Math.sin(ma)}" stroke="#3A86FF" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#2B2D42"/>`;
  return `<svg width="200" height="200" viewBox="0 0 200 200">${s}</svg>`}
function timeWords(h,m){const n=h%12||12,nx=(h%12)+1;
  if(m===0)return `${n} o'clock`;if(m===30)return `half past ${n}`;if(m===15)return `quarter past ${n}`;if(m===45)return `quarter to ${nx}`;
  return m<30?`${m} minutes past ${n}`:`${60-m} minutes to ${nx}`}
function coinSVG(v){const gold=v>=100,copper=v<=2;const lab=v>=100?'£'+v/100:v+'p';const r=v>=100?30:v>=20?28:v>=5?24:20;
  return `<svg width="${r*2+6}" height="${r*2+6}" viewBox="0 0 ${r*2+6} ${r*2+6}"><circle cx="${r+3}" cy="${r+3}" r="${r}" fill="${gold?'#F4C542':copper?'#C87533':'#C9CED6'}" stroke="#2B2D42" stroke-width="2"/><text x="${r+3}" y="${r+9}" text-anchor="middle" font-size="${r*0.7}" font-weight="bold" font-family="sans-serif" fill="#2B2D42">${lab}</text></svg>`}
function rectSVG(w,h,unit,grid){const sc=Math.min(200/w,120/h,24),W=w*sc,H=h*sc;let s=`<rect x="40" y="20" width="${W}" height="${H}" fill="#EAF6FF" stroke="#2B2D42" stroke-width="3"/>`;
  if(grid){for(let i=1;i<w;i++)s+=`<line x1="${40+i*sc}" y1="20" x2="${40+i*sc}" y2="${20+H}" stroke="#9BC8EE"/>`;for(let j=1;j<h;j++)s+=`<line x1="40" y1="${20+j*sc}" x2="${40+W}" y2="${20+j*sc}" stroke="#9BC8EE"/>`}
  else{s+=`<text x="${40+W/2}" y="${H+44}" text-anchor="middle" font-size="16" font-family="sans-serif">${w} ${unit}</text><text x="${W+46}" y="${20+H/2+5}" font-size="16" font-family="sans-serif">${h} ${unit}</text>`}
  return `<svg width="${W+110}" height="${H+60}" viewBox="0 0 ${W+110} ${H+60}">${s}</svg>`}
function angleSVG(deg,label){const c=[110,110],r=90,a=-deg*Math.PI/180;const x=c[0]+r*Math.cos(a),y=c[1]+r*Math.sin(a);
  const ar=28,ax=c[0]+ar*Math.cos(a),ay=c[1]+ar*Math.sin(a);
  return `<svg width="230" height="${deg>180?230:130}" viewBox="0 0 230 ${deg>180?230:130}"><line x1="${c[0]}" y1="${c[1]}" x2="${c[0]+r}" y2="${c[1]}" stroke="#2B2D42" stroke-width="4"/><line x1="${c[0]}" y1="${c[1]}" x2="${x}" y2="${y}" stroke="#2B2D42" stroke-width="4"/><path d="M${c[0]+ar},${c[1]} A${ar},${ar} 0 ${deg>180?1:0} 0 ${ax},${ay}" fill="none" stroke="#FF9F45" stroke-width="3"/>${label?`<text x="${c[0]+45}" y="${c[1]-12}" font-size="16" font-family="sans-serif">${label}</text>`:''}</svg>`}
function straightLine(a){const r=90,c=[120,100],t=-(180-a)*Math.PI/180;const x=c[0]+r*Math.cos(t),y=c[1]+r*Math.sin(t);
  return `<svg width="250" height="120" viewBox="0 0 250 120"><line x1="20" y1="100" x2="220" y2="100" stroke="#2B2D42" stroke-width="4"/><line x1="${c[0]}" y1="${c[1]}" x2="${x}" y2="${y}" stroke="#2B2D42" stroke-width="4"/><text x="${c[0]-58}" y="90" font-size="18" font-family="sans-serif" fill="#E63946">${a}°</text><text x="${c[0]+40}" y="90" font-size="20" font-family="sans-serif" fill="#3A86FF">x</text></svg>`}
function gridPoint(x,y){let s='';const g=26,o=30;for(let i=0;i<=8;i++){s+=`<line x1="${o+i*g}" y1="${o}" x2="${o+i*g}" y2="${o+8*g}" stroke="#ddd"/><line x1="${o}" y1="${o+i*g}" x2="${o+8*g}" y2="${o+i*g}" stroke="#ddd"/>`;
  s+=`<text x="${o+i*g}" y="${o+8*g+18}" font-size="12" text-anchor="middle" font-family="sans-serif">${i}</text><text x="${o-12}" y="${o+(8-i)*g+4}" font-size="12" text-anchor="middle" font-family="sans-serif">${i}</text>`}
  s+=`<line x1="${o}" y1="${o+8*g}" x2="${o+8*g}" y2="${o+8*g}" stroke="#2B2D42" stroke-width="2"/><line x1="${o}" y1="${o}" x2="${o}" y2="${o+8*g}" stroke="#2B2D42" stroke-width="2"/><circle cx="${o+x*g}" cy="${o+(8-y)*g}" r="7" fill="#E63946"/>`;
  return `<svg width="${o*2+8*g}" height="${o*2+8*g}" viewBox="0 0 ${o*2+8*g} ${o*2+8*g}">${s}</svg>`}
function barChart(labels,vals,step){const max=Math.ceil(Math.max(...vals)/step)*step,H=150,W=60,o=40;let s='';
  for(let v=0;v<=max;v+=step){const y=10+H-(v/max)*H;s+=`<line x1="${o}" y1="${y}" x2="${o+labels.length*W+10}" y2="${y}" stroke="#eee"/><text x="${o-6}" y="${y+4}" font-size="12" text-anchor="end" font-family="sans-serif">${v}</text>`}
  labels.forEach((l,i)=>{const h=(vals[i]/max)*H;s+=`<rect x="${o+10+i*W}" y="${10+H-h}" width="${W-18}" height="${h}" fill="${['#FF8FAB','#6EC6FF','#7BD389','#FFC93C'][i]}"/><text x="${o+10+i*W+(W-18)/2}" y="${H+30}" font-size="20" text-anchor="middle">${l}</text>`});
  return `<svg width="${o+labels.length*W+20}" height="${H+40}" viewBox="0 0 ${o+labels.length*W+20} ${H+40}">${s}</svg>`}

// ---------------- question generators ----------------
const G={
  pv:p=>{const n=R(p.min||10,p.max-1),s=String(n),i=R(0,s.length-1);const d=+s[i];if(!d)return G.pv(p);const v=d*10**(s.length-1-i);
    const names=['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'];
    if(Math.random()<.5)return PAD(v,`What is the value of the <b>${d}</b> in <b>${N(n)}</b>?`,'',[`${N(n)}: the ${d} is in the ${names[s.length-1-i]} column`,`so it is worth ${N(v)}`]);
    const parts=s.split('').map((x,k)=>+x*10**(s.length-1-k)).filter(x=>x);
    return PAD(n,`What number is ${parts.map(N).join(' + ')}?`,'',[`put each part in its column`,`answer: ${N(n)}`])},
  seq:p=>{const st=P(p.steps),start=p.neg?R(-30,10):st*R(0,p.from||10),len=4,miss=R(0,len-1);const arr=Array.from({length:len},(_,i)=>start+i*st*(p.down?-1:1));
    const ans=arr[miss];return PAD(ans,`Fill in the missing number`,`<div style="font-size:30px">${arr.map((v,i)=>i===miss?'<b style="color:#FF9F45">?</b>':N(v)).join(' , ')}</div>`,[`the numbers go ${p.down?'down':'up'} in ${st}s`,`answer: ${N(ans)}`])},
  compare:p=>{let a=R(p.min||1,p.max),b=Math.random()<.2?a:R(p.min||1,p.max);const ans=a<b?'<':a>b?'>':'=';
    return MC(ans,['<','>','='],`Choose <, > or =`,`<div style="font-size:40px">${N(a)} <b style="color:#FF9F45">?</b> ${N(b)}</div>`,[`${N(a)} ${ans==='<'?'is less than':ans==='>'?'is more than':'is equal to'} ${N(b)}`])},
  bonds:p=>{const t=P(p.targets);let a=t===100&&p.tens?10*R(1,9):R(1,t-1);if(t===1000)a=R(1,99)*10;return PAD(t-a,`${N(a)} + ? = ${N(t)}`,'',[`think: what do I add to ${N(a)} to reach ${N(t)}?`,`${N(t)} − ${N(a)} = ${N(t-a)}`])},
  add:p=>{const a=R(...p.a),b=R(...p.b);return PAD(a+b,`${N(a)} + ${N(b)} = ?`,'',colAdd(a,b))},
  sub:p=>{let a=R(...p.a),b=R(...p.b);if(b>a)[a,b]=[b,a];if(a===b)a+=R(1,9);return PAD(a-b,`${N(a)} − ${N(b)} = ?`,'',colSub(a,b))},
  missing:p=>{const a=R(...p.r),b=R(...p.r);const t=R(0,3);
    if(t===0)return PAD(b,`${a} + ? = ${a+b}`,'',[`use the inverse: ${a+b} − ${a} = ${b}`]);
    if(t===1)return PAD(a+b,`? − ${b} = ${a}`,'',[`use the inverse: ${a} + ${b} = ${a+b}`]);
    if(t===2)return PAD(a,`? + ${b} = ${a+b}`,'',[`${a+b} − ${b} = ${a}`]);
    return PAD(b,`${a+b} − ? = ${a}`,'',[`${a+b} − ${a} = ${b}`])},
  times:p=>{const t=P(p.tables),m=R(p.lo||1,p.hi||12);
    if(Math.random()<.3)return PAD(m,`? × ${t} = ${t*m}`,'',[`count in ${t}s until you reach ${t*m}`,`${m} × ${t} = ${t*m}`]);
    return PAD(t*m,`${m} × ${t} = ?`,'',[`${m} lots of ${t}`,`count in ${t}s: ${Array.from({length:m},(_,i)=>t*(i+1)).join(', ')}`])},
  divide:p=>{const t=P(p.tables),m=R(p.lo||1,p.hi||12);return PAD(m,`${t*m} ÷ ${t} = ?`,'',[`think: what × ${t} = ${t*m}?`,`${m} × ${t} = ${t*m}, so ${t*m} ÷ ${t} = ${m}`])},
  mulBig:p=>{const a=R(...p.a),b=R(...p.b);
    if(b>12){const t=Math.floor(b/10)*10,o=b%10;return PAD(a*b,`${N(a)} × ${b} = ?`,'',[`split ${b} into ${t} + ${o}`,`${N(a)} × ${t} = ${N(a*t)}`,`${N(a)} × ${o} = ${N(a*o)}`,`${N(a*t)} + ${N(a*o)} = ${N(a*b)}`])}
    return PAD(a*b,`${N(a)} × ${b} = ?`,'',partMul(a,b))},
  divRem:p=>{const b=R(...p.b),q=R(...p.q),r=R(0,b-1),a=b*q+r;const ans=`${q} r ${r}`;
    return MC(ans,[`${q} r ${(r+1)%b}`,`${q+1} r ${r}`,`${Math.max(1,q-1)} r ${r}`,`${q} r ${r+b}`],`${N(a)} ÷ ${b} = ?`,'',[`how many ${b}s fit in ${N(a)}? ${q} × ${b} = ${N(q*b)}`,`left over: ${N(a)} − ${N(q*b)} = ${r}`,`answer: ${q} remainder ${r}`])},
  fracShape:p=>{const d=P(p.dens),k=R(1,d-1);const pic=Math.random()<.5?pie(k,d):bar(k,d);const g=gcd(k,d);
    const opts=[FR(d-k,d),FR(k,d+1),FR(d,k)];return MC(FR(k,d),opts,`What fraction is shaded?`,pic,[`there are ${d} equal parts`,`${k} are shaded, so it is ${k}/${d}`])},
  fracOf:p=>{const d=P(p.dens),n=p.nonUnit?R(1,d-1):1,w=d*R(...p.mult);
    return PAD(w/d*n,`${FR(n,d)} of ${w} = ?`,'',[`find 1/${d}: ${w} ÷ ${d} = ${w/d}`,...(n>1?[`then × ${n}: ${w/d} × ${n} = ${w/d*n}`]:[])])},
  fracAddSame:p=>{const d=P(p.dens);const sub=Math.random()<.5;let a,b;if(sub){a=R(2,d-1);b=R(1,a-1)}else{a=R(1,d-2);b=R(1,d-1-a)}const r=sub?a-b:a+b;
    return MC(FR(r,d),[FR(r,d*2),FR(sub?a+b:Math.abs(a-b)||1,d),FR(r+1,d)],`${FR(a,d)} ${sub?'−':'+'} ${FR(b,d)} = ?`,'',[`the bottom numbers are the same, so keep ${d}`,`${a} ${sub?'−':'+'} ${b} = ${r}`,`answer: ${r}/${d}`])},
  equiv:p=>{const d=P(p.dens),n=R(1,d-1),k=R(2,p.k||5);return PAD(n*k,`${FR(n,d)} = ${FR('?',d*k)}`,'',[`${d} × ${k} = ${d*k}, so the bottom was multiplied by ${k}`,`do the same to the top: ${n} × ${k} = ${n*k}`])},
  fracCompare:p=>{const d1=P(p.dens),d2=P(p.dens);const a=R(1,d1-1),b=R(1,d2-1);const v=a/d1-b/d2;const ans=Math.abs(v)<1e-9?'=':v<0?'<':'>';
    return MC(ans,['<','>','='],`Choose <, > or =`,`<div style="font-size:34px">${FR(a,d1)} <b style="color:#FF9F45">?</b> ${FR(b,d2)}</div>`,[`change to the same bottom number: ${d1*d2}`,`${a*d2}/${d1*d2} and ${b*d1}/${d1*d2}`,`so ${a}/${d1} ${ans} ${b}/${d2}`])},
  fracAddRelated:p=>{const d=P([2,3,4,5]),m=P([2,3]),D=d*m;const a=R(1,d-1),b=R(1,D-1);const sub=Math.random()<.4&&a*m>b;const top=sub?a*m-b:a*m+b;
    const g=gcd(top,D);const ans=top>=D?(top%D?MIX(Math.floor(top/D),(top%D)/gcd(top%D,D),D/gcd(top%D,D)):String(top/D)):FR(top/g,D/g);
    return MC(ans,[FR(sub?a-b:a+b,d+D),FR(top+1,D),FR(Math.max(1,top-1),D)],`${FR(a,d)} ${sub?'−':'+'} ${FR(b,D)} = ?`,'',[`make the bottoms the same: ${a}/${d} = ${a*m}/${D}`,`${a*m} ${sub?'−':'+'} ${b} = ${top}, so ${top}/${D}`,`simplify: answer shown above`])},
  mixed:p=>{const d=P([2,3,4,5,6,8]),w=R(1,4);let n=R(1,d-1);while(gcd(n,d)>1)n=R(1,d-1);const imp=w*d+n;
    if(Math.random()<.5)return MC(MIX(w,n,d),[MIX(w+1,n,d),MIX(w,Math.max(1,d-n),d),MIX(n,w,d)],`Write ${FR(imp,d)} as a mixed number`,'',[`how many whole ${d}s in ${imp}? ${w} (that is ${w*d})`,`${imp} − ${w*d} = ${n} left over → ${w} and ${n}/${d}`]);
    return PAD(imp,`${MIX(w,n,d)} = ${FR('?',d)}`,'',[`${w} wholes = ${w*d}/${d}`,`${w*d} + ${n} = ${imp}`])},
  fracWhole:p=>{const d=P([3,4,5,6,8]),n=R(1,d-1),w=R(2,6),top=n*w;const g=gcd(top,d);
    const ans=top%d===0?String(top/d):top>d?MIX(Math.floor(top/d),(top%d)/gcd(top%d,d),d/gcd(top%d,d)):FR(top/g,d/g);
    return MC(ans,[FR(n*w,d*w),FR(n+w,d),FR(top+1,d)],`${FR(n,d)} × ${w} = ?`,'',[`multiply the top only: ${n} × ${w} = ${top}`,`so ${top}/${d}, then simplify`])},
  decimals:p=>{const t=R(0,p.hard?5:3);
    if(t===0){const n=R(1,9);return PAD('0.'+n,`Write ${FR(n,10)} as a decimal`,'',[`tenths go in the first place after the point`,`0.${n}`])}
    if(t===1){const n=R(1,99);return PAD(dec(n/100),`Write ${FR(n,100)} as a decimal`,'',[`hundredths: 2 places after the point`,`${dec(n/100)}`])}
    if(t===2){const a=R(1,9)/10,b=R(1,9)/10;return PAD(dec(a+b),`${a} + ${b} = ?`,'',[`${a*10} tenths + ${b*10} tenths = ${Math.round((a+b)*10)} tenths`,`= ${dec(a+b)}`])}
    if(t===3){const a=R(11,99)/10;return PAD(dec(a*10),`${a} × 10 = ?`,'',[`× 10: every digit moves one place to the left`,`${dec(a*10)}`])}
    if(t===4){const a=R(101,999)/100,dp=P([0,1]);const v=dp?Math.round(a*10)/10:Math.round(a);return PAD(dec(v),`Round ${a} to the nearest ${dp?'tenth (1 decimal place)':'whole number'}`,'',[`look at the next digit: 5 or more rounds up`,`${dec(v)}`])}
    const a=R(1,999)/1000,b=R(1,999)/1000;const ans=a>b?dec(a):dec(b);return MC(ans,[ans===dec(a)?dec(b):dec(a)],`Which is bigger?`,'',[`compare tenths first, then hundredths, then thousandths`])},
  tenHundred:p=>{const f=P(p.f),op=P(p.ops),n=op==='÷'?R(1,999):R(1,99)/(P([1,10]));const v=op==='÷'?n/f:n*f;
    return PAD(dec(v),`${N(n)} ${op} ${N(f)} = ?`,'',[`${op==='×'?'×':'÷'} ${N(f)}: digits move ${String(f).length-1} place${f>10?'s':''} to the ${op==='×'?'left':'right'}`,`answer: ${dec(v)}`])},
  round:p=>{const to=P(p.to),n=R(p.min||to,p.max);const v=Math.round(n/to)*to;
    return PAD(v,`Round ${N(n)} to the nearest ${N(to)}`,'',[`${N(n)} is between ${N(Math.floor(n/to)*to)} and ${N(Math.floor(n/to)*to+to)}`,`look at the ${to===10?'ones':to===100?'tens':to===1000?'hundreds':'next'} digit: 5 or more rounds up`,`answer: ${N(v)}`])},
  negative:p=>{const t=R(0,2);
    if(t===0){const a=R(-10,5),b=R(2,12);const up=Math.random()<.5;const v=up?a+b:a-b;return PAD(v,`${a} ${up?'+':'−'} ${b} = ?`,'',[`start at ${a} on a number line`,`count ${up?'up':'down'} ${b}`,`you land on ${v}`])}
    if(t===1){const a=R(-5,8),f=R(a+3,a+15);const v=a-f;return PAD(v,`It is ${a}°C. The temperature falls by ${f}°C. What is it now?`,'',[`${a} − ${f}`,`= ${v}°C`])}
    const a=R(-12,-1),b=R(1,10);return PAD(b-a,`How many degrees from ${a}°C up to ${b}°C?`,'',[`${a} up to 0 is ${-a}`,`0 up to ${b} is ${b}`,`${-a} + ${b} = ${b-a}`])},
  roman:p=>{const n=R(1,p.max);if(Math.random()<.5)return PAD(n,`What number is <b>${ROM(n)}</b>?`,'',[`I=1, V=5, X=10, L=50, C=100, D=500, M=1000`,`a smaller letter before a bigger one is taken away`,`${ROM(n)} = ${n}`]);
    return MC(ROM(n),[ROM(Math.min(p.max,n+1)),ROM(Math.max(1,n-1)),ROM(Math.min(p.max,n+10)),ROM(Math.max(1,n-10))],`Which is ${n} in Roman numerals?`,'',[`I=1, V=5, X=10, L=50, C=100, D=500, M=1000`,`${n} = ${ROM(n)}`])},
  coins:p=>{const set=p.big?[5,10,20,50,100,200]:[1,2,5,10,20,50];const cs=Array.from({length:R(3,p.big?6:5)},()=>P(set)).sort((a,b)=>b-a);const t=cs.reduce((a,b)=>a+b,0);
    const ans=p.big?'£'+(t/100).toFixed(2):t;const q=p.big?MC(ans,['£'+((t+10)/100).toFixed(2),'£'+((t-5)/100).toFixed(2),'£'+((t+100)/100).toFixed(2)],'How much money is here?'):PAD(t,'How much money is here? (in p)');
    q.scene=`<div class="row">${cs.map(coinSVG).join('')}</div>`;q.how=[`add the biggest coins first`,cs.map(c=>c>=100?'£'+c/100:c+'p').join(' + ')+` = ${p.big?ans:t+'p'}`];return q},
  change:p=>{const price=p.pounds?R(101,1999)/100:R(5,95),paid=p.pounds?P([5,10,20]).toString():'£1';
    if(p.pounds){const ch=+(+paid-price).toFixed(2);if(ch<=0)return G.change(p);return PAD(ch.toFixed(2),`You buy something for £${price.toFixed(2)} and pay with a £${paid} note. How much change? (£)`,'',[`£${paid} − £${price.toFixed(2)}`,`= £${ch.toFixed(2)}`])}
    return PAD(100-price,`A toy costs ${price}p. You pay with £1. How much change? (p)`,'',[`£1 = 100p`,`100 − ${price} = ${100-price}p`])},
  time:p=>{const h=R(1,12);const m=p.five?5*R(0,11):p.half?P([0,30]):P([0,15,30,45]);const ans=timeWords(h,m);
    const d=new Set();const add=(hh,mm)=>{mm=((mm%60)+60)%60;hh=((hh-1+12)%12)+1;const w=timeWords(hh,mm);if(w!==ans)d.add(w)};
    add(h,m+(p.five?5:p.half?30:15));add(h+1,m);add(h-1,m);add(Math.round(m/5)||12,h*5%60);add(h,m-(p.five?10:30));
    return MC(ans,[...d],`What time does the clock show?`,clock(h,m,p.roman),[`the short red hand shows the hour`,`the long blue hand shows the minutes (each number = 5 minutes)`,`answer: ${ans}`])},
  clock24:p=>{const h=R(0,23),m=5*R(0,11);const h12=h%12||12,ap=h<12?'am':'pm';const ans=`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
    if(Math.random()<.5)return MC(ans,[`${String((h+12)%24).padStart(2,'0')}:${String(m).padStart(2,'0')}`,`${String(h12).padStart(2,'0')}:${String(m).padStart(2,'0')}`,`${String(h).padStart(2,'0')}:${String((m+15)%60).padStart(2,'0')}`],`Write ${h12}:${String(m).padStart(2,'0')} ${ap} in 24-hour time`,'',[ap==='pm'?`pm: add 12 to the hour (${h12} + 12 = ${h})`:`am: keep the hour${h===0?' (12 am is 00)':''}`,ans]);
    const ans2=`${h12}:${String(m).padStart(2,'0')} ${ap}`;return MC(ans2,[`${h12}:${String(m).padStart(2,'0')} ${ap==='am'?'pm':'am'}`,`${(h12%12)+1}:${String(m).padStart(2,'0')} ${ap}`,`${h12}:${String((m+30)%60).padStart(2,'0')} ${ap}`],`What is ${ans} in 12-hour time?`,'',[h>=12?`over 12: take away 12 and use pm`:`under 12: use am`,ans2])},
  timeConv:p=>{const t=R(0,3);
    if(t===0){const h=R(2,9);return PAD(h*60,`How many minutes in ${h} hours?`,'',[`1 hour = 60 minutes`,`${h} × 60 = ${h*60}`])}
    if(t===1){const h=R(1,4),m=5*R(1,11);return PAD(h*60+m,`${h} hour${h>1?'s':''} ${m} minutes = ? minutes`,'',[`${h} × 60 = ${h*60}`,`${h*60} + ${m} = ${h*60+m}`])}
    if(t===2){const s=R(2,6);return PAD(s*60,`How many seconds in ${s} minutes?`,'',[`1 minute = 60 seconds`,`${s} × 60 = ${s*60}`])}
    const h1=R(8,15),m1=5*R(0,11),dur=5*R(5,30);const e=h1*60+m1+dur;return PAD(dur,`A film starts at ${h1}:${String(m1).padStart(2,'0')} and ends at ${Math.floor(e/60)}:${String(e%60).padStart(2,'0')}. How many minutes long is it?`,'',[`count on from the start time to the next hour, then to the end`,`${dur} minutes`])},
  measure:p=>{const C=p.hard?[['km','m',1000],['m','cm',100],['kg','g',1000],['l','ml',1000],['cm','mm',10]]:[['m','cm',100],['cm','mm',10],['kg','g',1000],['l','ml',1000]];const [big,small,f]=P(C);
    if(p.hard&&Math.random()<.5){const v=R(1,99)*f/10;return PAD(dec(v/f),`${N(v)} ${small} = ? ${big}`,'',[`1 ${big} = ${N(f)} ${small}`,`${N(v)} ÷ ${N(f)} = ${dec(v/f)}`])}
    const v=p.hard?R(11,95)/10:R(1,9);return PAD(dec(v*f),`${v} ${big} = ? ${small}`,'',[`1 ${big} = ${N(f)} ${small}`,`${v} × ${N(f)} = ${N(v*f)}`])},
  perimeter:p=>{const w=R(2,p.max||12),h=R(2,p.max||10);if(p.area&&Math.random()<.5)return PAD(w*h,`What is the area? (cm²)`,rectSVG(w,h,'cm'),[`area = length × width`,`${w} × ${h} = ${w*h} cm²`]);
    if(p.reverse&&Math.random()<.4){const per=2*(w+h);return PAD(h,`A rectangle has a perimeter of ${per} cm. One side is ${w} cm. How long is the other side?`,'',[`two sides of ${w}: ${2*w} cm`,`${per} − ${2*w} = ${per-2*w}, half of that is ${h}`])}
    return PAD(2*(w+h),`What is the perimeter? (cm)`,rectSVG(w,h,'cm'),[`add all 4 sides`,`${w} + ${h} + ${w} + ${h} = ${2*(w+h)} cm`])},
  areaGrid:p=>{const w=R(2,8),h=R(2,6);return PAD(w*h,`Each square is 1 cm². What is the area? (cm²)`,rectSVG(w,h,'',true),[`count the squares: ${h} rows of ${w}`,`${h} × ${w} = ${w*h} cm²`])},
  angleType:p=>{const t=P(p.reflex?['acute','right','obtuse','reflex']:['acute','right','obtuse']);const deg=t==='acute'?R(20,75):t==='right'?90:t==='obtuse'?R(105,165):R(200,320);
    return MC(t+' angle',['acute angle','right angle','obtuse angle',...(p.reflex?['reflex angle']:[])],`What type of angle is this?`,angleSVG(deg),[`acute: less than a right angle (90°)`,`obtuse: between 90° and 180°`,...(p.reflex?['reflex: more than 180°']:[]),`this is ${t}`])},
  missingAngle:p=>{if(Math.random()<.5||!p.point){const a=R(25,155);return PAD(180-a,`Angles on a straight line add up to 180°. What is x?`,straightLine(a),[`180 − ${a} = ${180-a}`,`x = ${180-a}°`])}
    const a=R(40,140),b=R(40,150);return PAD(360-a-b,`Angles around a point add up to 360°. Two angles are ${a}° and ${b}°. What is the third?`,'',[`${a} + ${b} = ${a+b}`,`360 − ${a+b} = ${360-a-b}°`])},
  shapes2d:p=>{const S=[['triangle',3],['square',4],['rectangle',4],['pentagon',5],['hexagon',6],['octagon',8],...(p.hard?[['heptagon',7],['decagon',10]]:[])];const [s,n]=P(S);
    return PAD(n,`How many ${P(['sides','corners (vertices)'])} does a ${s} have?`,'',[`a ${s} has ${n} sides and ${n} corners`])},
  factors:p=>{const t=R(0,3);
    if(t===0){const n=P([12,16,18,20,24,28,30,36,40,42,48]);const fs=[];for(let i=2;i<n;i++)if(n%i===0)fs.push(i);const f=P(fs);const nf=[];for(let i=2;i<n;i++)if(n%i)nf.push(i);
      return MC(f,SH(nf).slice(0,3),`Which is a factor of ${n}?`,'',[`a factor divides exactly with nothing left over`,`${n} ÷ ${f} = ${n/f}`])}
    if(t===1){const pr=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47],np=[4,6,8,9,10,12,14,15,16,18,21,22,25,27,33,35,39,45,49,51];const a=P(pr);
      return MC(a,SH(np).slice(0,3),`Which number is prime?`,'',[`a prime number has exactly 2 factors: 1 and itself`,`${a} is prime`])}
    if(t===2){const m=R(3,9),k=R(3,12);return MC(m*k,[m*k+1,m*k+m-1,m*k-2].filter(x=>x%m),`Which is a multiple of ${m}?`,'',[`multiples of ${m} are in the ${m} times table`,`${k} × ${m} = ${m*k}`])}
    const a=R(10,30),b=R(10,30);const lo=Math.min(a,b),hi=Math.max(a,b)+R(5,12);let c=0;for(let i=lo;i<=hi;i++){let pr=i>1;for(let j=2;j*j<=i;j++)if(i%j===0)pr=false;if(pr)c++}
    return PAD(c,`How many prime numbers are there from ${lo} to ${hi}?`,'',[`check each number for factors other than 1 and itself`,`there are ${c}`])},
  powers:p=>{if(Math.random()<.65){const n=R(2,12);return PAD(n*n,`${n}² = ?`,'',[`${n}² means ${n} × ${n}`,`= ${n*n}`])}const n=R(2,5);return PAD(n**3,`${n}³ = ?`,'',[`${n}³ means ${n} × ${n} × ${n}`,`${n} × ${n} = ${n*n}, × ${n} = ${n**3}`])},
  percent:p=>{const t=R(0,3);
    if(t===0){const pc=P([10,20,25,50,75]),w=P([20,40,60,80,100,120,200,360,400]);return PAD(w*pc/100,`${pc}% of ${w} = ?`,'',[pc===50?`50% is half`:pc===25?`25% is a quarter`:pc===75?`75% is three quarters`:`10% means ÷ 10`,`${pc}% of ${w} = ${w*pc/100}`])}
    if(t===1){const n=R(1,99);return PAD(n,`Write ${dec(n/100)} as a percentage (%)`,'',[`per cent means out of 100`,`${dec(n/100)} = ${n}/100 = ${n}%`])}
    if(t===2){const pc=P([10,20,25,50,75]),g=gcd(pc,100);return MC(FR(pc/g,100/g),[FR(pc,10),FR(1,pc),FR(pc/g+1,100/g)],`Write ${pc}% as a fraction in simplest form`,'',[`${pc}% = ${pc}/100`,`simplify: ${pc/g}/${100/g}`])}
    const s=R(5,20)*10,pc=P([10,20,50]);return PAD(s-s*pc/100,`A coat costs £${s}. It has ${pc}% off. What is the new price? (£)`,'',[`${pc}% of ${s} = ${s*pc/100}`,`${s} − ${s*pc/100} = ${s-s*pc/100}`])},
  coord:p=>{const x=R(0,8),y=R(0,8);const ans=`(${x}, ${y})`;return MC(ans,[`(${y}, ${x})`,`(${x+1}, ${y})`,`(${x}, ${Math.max(0,y-1)})`],`What are the coordinates of the red dot?`,gridPoint(x,y),[`go along the bottom first (x = ${x})`,`then up (y = ${y})`,`(${x}, ${y})`])},
  chart:p=>{const lab=SH(['🍎','🍌','🍇','🍓','🍊','🍐']).slice(0,4),step=p.step||1,vals=lab.map(()=>step*R(1,p.max||8));const t=R(0,2);const i=R(0,3);let j=R(0,3);while(j===i)j=R(0,3);
    const sc=barChart(lab,vals,step*(p.max>8?2:1));
    if(t===0)return PAD(vals[i],`How many children chose ${lab[i]}?`,sc,[`read across from the top of the ${lab[i]} bar`,`${vals[i]}`]);
    if(t===1)return PAD(Math.abs(vals[i]-vals[j]),`How many more chose ${vals[i]>=vals[j]?lab[i]:lab[j]} than ${vals[i]>=vals[j]?lab[j]:lab[i]}?`,sc,[`${Math.max(vals[i],vals[j])} − ${Math.min(vals[i],vals[j])} = ${Math.abs(vals[i]-vals[j])}`]);
    const tot=vals.reduce((a,b)=>a+b,0);return PAD(tot,`How many children were asked altogether?`,sc,[`add all the bars: ${vals.join(' + ')} = ${tot}`])},
  word:p=>{const nm=P(NAMES_P),it=P(ITEMS),lv=p.lv;const t=R(0,lv>=4?5:3);
    if(t===0){const a=lv===1?R(2,12):R(lv*8,lv*60),b=lv===1?R(1,8):R(lv*5,lv*40);return PAD(a+b,`${nm} has ${N(a)} ${it}. ${nm} gets ${N(b)} more. How many now?`,'',[`more means add`,`${N(a)} + ${N(b)} = ${N(a+b)}`])}
    if(t===1){const a=lv===1?R(5,20):R(lv*10,lv*70),b=lv===1?R(1,a-1):R(lv*2,a-1);return PAD(a-b,`${nm} had ${N(a)} ${it} and gave away ${N(b)}. How many are left?`,'',[`gave away means take away`,`${N(a)} − ${N(b)} = ${N(a-b)}`])}
    if(t===2){const b=R(2,lv>=3?12:5),c=R(2,lv>=3?12:10);return PAD(b*c,`There are ${b} bags with ${c} ${it} in each. How many ${it} altogether?`,'',[`${b} lots of ${c}`,`${b} × ${c} = ${b*c}`])}
    if(t===3){const b=R(2,lv>=3?12:5),c=R(2,lv>=3?12:10);return PAD(c,`${b*c} ${it} are shared equally between ${b} children. How many each?`,'',[`share means divide`,`${b*c} ÷ ${b} = ${c}`])}
    if(t===4){const a=R(20,90),b=R(3,9),c=R(2,6);return PAD(a-b*c,`${nm} has £${a}. ${nm} buys ${c} books at £${b} each. How much is left? (£)`,'',[`step 1: ${c} × £${b} = £${b*c}`,`step 2: £${a} − £${b*c} = £${a-b*c}`])}
    const a=R(3,9),b=R(10,40),c=R(2,5);return PAD((a*b)*c,`A box holds ${a} rows of ${b} ${it}. How many ${it} in ${c} boxes?`,'',[`step 1: one box = ${a} × ${b} = ${a*b}`,`step 2: ${c} boxes = ${a*b} × ${c} = ${a*b*c}`])},
  // ---- Year 1 ----
  countPics:p=>{const n=R(p.min||5,p.max||20),e=P(['🍎','⭐','🐟','🚗','🎈','🐞']);let h='';for(let i=0;i<n;i+=5)h+=`<div class="row" style="font-size:34px">${e.repeat(Math.min(5,n-i))}</div>`;
    return PAD(n,`How many are there?`,`<div>${h}</div>`,[`count in rows of 5: 5, 10, 15…`,`then count on the rest`,`there are ${n}`])},
  oneMoreLess:p=>{const n=R(1,p.max),more=Math.random()<.5;const step=p.ten?10:1;if(!more&&n<=step)return G.oneMoreLess(p);
    return PAD(more?n+step:n-step,`What is ${step===10?'10':'1'} ${more?'more':'less'} than ${n}?`,'',[`${more?'count on':'count back'} ${step}`,`${n} ${more?'+':'−'} ${step} = ${more?n+step:n-step}`])},
  doubleHalf:p=>{const n=R(1,p.max||10);if(Math.random()<.5)return PAD(n*2,`Double ${n} = ?`,'',[`double means two lots: ${n} + ${n}`,`= ${n*2}`]);
    return PAD(n,`Half of ${n*2} = ?`,'',[`share ${n*2} into 2 equal groups`,`each group has ${n}`])},
  // ---- Year 6 ----
  bodmas:p=>{const t=R(0,3),a=R(2,9),b=R(2,9),c=R(2,9);
    if(t===0)return PAD(a+b*c,`${a} + ${b} × ${c} = ?`,'',[`multiply before adding`,`${b} × ${c} = ${b*c}`,`${a} + ${b*c} = ${a+b*c}`]);
    if(t===1)return PAD((a+b)*c,`(${a} + ${b}) × ${c} = ?`,'',[`brackets first: ${a} + ${b} = ${a+b}`,`${a+b} × ${c} = ${(a+b)*c}`]);
    if(t===2){const x=b*c+R(1,20);return PAD(x-b*c,`${x} − ${b} × ${c} = ?`,'',[`multiply first: ${b} × ${c} = ${b*c}`,`${x} − ${b*c} = ${x-b*c}`])}
    const d=P([2,3,4,5]),q=R(2,9);return PAD(a*b+d*q/d,`${a} × ${b} + ${d*q} ÷ ${d} = ?`,'',[`× and ÷ before +`,`${a} × ${b} = ${a*b}`,`${d*q} ÷ ${d} = ${q}`,`${a*b} + ${q} = ${a*b+q}`])},
  longDiv:p=>{const b=R(11,25),q=R(12,99);return PAD(q,`${N(b*q)} ÷ ${b} = ?`,'',[`how many ${b}s fit into the first digits?`,`work digit by digit, carrying the remainder`,`check: ${q} × ${b} = ${N(b*q)}`])},
  fracMul:p=>{const a=R(1,4),b=P([2,3,4,5]),c=R(1,4),d=P([2,3,4,5,6]);if(a>=b||c>=d||gcd(a,b)>1||gcd(c,d)>1)return G.fracMul(p);const top=a*c,bot=b*d,g=gcd(top,bot);
    return MC(FR(top/g,bot/g),[FR(a+c,b+d),FR(a*d,b*c),FR(top/g+1,bot/g)],`${FR(a,b)} × ${FR(c,d)} = ?`,'',[`multiply the tops: ${a} × ${c} = ${top}`,`multiply the bottoms: ${b} × ${d} = ${bot}`,`${top}/${bot}${g>1?` = ${top/g}/${bot/g}`:''}`])},
  fracDiv:p=>{const a=1,b=P([2,3,4,5]),w=R(2,4);return MC(FR(1,b*w),[FR(w,b),FR(1,b+w),FR(b,w)],`${FR(a,b)} ÷ ${w} = ?`,'',[`dividing by ${w} makes each part ${w} times smaller`,`multiply the bottom by ${w}: ${b} × ${w} = ${b*w}`,`1/${b*w}`])},
  fracDec:p=>{const L=[[1,2,'0.5'],[1,4,'0.25'],[3,4,'0.75'],[1,5,'0.2'],[2,5,'0.4'],[3,5,'0.6'],[1,8,'0.125'],[3,8,'0.375'],[5,8,'0.625'],[7,10,'0.7'],[9,20,'0.45'],[3,20,'0.15']];const [n,d,v]=P(L);
    return PAD(v,`Write ${FR(n,d)} as a decimal`,'',[`a fraction means top ÷ bottom`,`${n} ÷ ${d} = ${v}`])},
  ratio:p=>{const t=R(0,2);
    if(t===0){const a=R(1,4),b=R(1,5),k=R(2,8);return PAD(b*k,`For every ${a} red beads there are ${b} blue beads. There are ${a*k} red beads. How many blue?`,'',[`${a*k} ÷ ${a} = ${k} groups`,`${k} × ${b} = ${b*k} blue`])}
    if(t===1){const a=R(1,4),b=R(1,5),k=R(2,10),tot=(a+b)*k;if(a===b)return G.ratio(p);const bigger=Math.random()<.5;return PAD(bigger?b*k:a*k,`Share ${tot} sweets in the ratio ${a} : ${b}. How many does the ${bigger?'second':'first'} person get?`,'',[`total parts: ${a} + ${b} = ${a+b}`,`one part: ${tot} ÷ ${a+b} = ${k}`,`${bigger?b:a} parts × ${k} = ${(bigger?b:a)*k}`])}
    const g=R(2,6),a=R(1,5),b=R(1,6);if(gcd(a,b)>1||a===b)return G.ratio(p);return MC(`${a} : ${b}`,[`${a*g} : ${b}`,`${b} : ${a}`,`${a+1} : ${b}`],`Simplify the ratio ${a*g} : ${b*g}`,'',[`divide both sides by ${g}`,`${a} : ${b}`])},
  algebra:p=>{const t=R(0,3),a=R(2,9),x=R(2,12),b=R(1,20);
    if(t===0)return PAD(a*x+b,`If n = ${x}, what is ${a}n + ${b}?`,'',[`${a}n means ${a} × n`,`${a} × ${x} = ${a*x}`,`${a*x} + ${b} = ${a*x+b}`]);
    if(t===1)return PAD(x,`Solve: ${a}x + ${b} = ${a*x+b}`,'',[`take away ${b} from both sides: ${a}x = ${a*x}`,`divide by ${a}: x = ${x}`]);
    if(t===2)return PAD(x,`Solve: ${a}x − ${b} = ${a*x-b}`,'',[`add ${b} to both sides: ${a}x = ${a*x}`,`divide by ${a}: x = ${x}`]);
    const s=R(5,20);return PAD(s-x,`a + b = ${s}. If a = ${x}, what is b?`,'',[`${s} − ${x} = ${s-x}`])},
  areaShapes:p=>{const t=R(0,2),b=R(2,14),h=R(2,12);
    if(t===0){const bb=b%2?b+1:b;return PAD(bb*h/2,`A triangle has base ${bb} cm and height ${h} cm. What is its area? (cm²)`,'',[`area of a triangle = ½ × base × height`,`${bb} × ${h} = ${bb*h}`,`half of ${bb*h} = ${bb*h/2} cm²`])}
    if(t===1)return PAD(b*h,`A parallelogram has base ${b} cm and height ${h} cm. What is its area? (cm²)`,'',[`area = base × height`,`${b} × ${h} = ${b*h} cm²`]);
    const l=R(2,10),w=R(2,8),d=R(2,6);return PAD(l*w*d,`A cuboid is ${l} cm long, ${w} cm wide and ${d} cm high. What is its volume? (cm³)`,'',[`volume = length × width × height`,`${l} × ${w} = ${l*w}`,`${l*w} × ${d} = ${l*w*d} cm³`])},
  mean:p=>{const n=R(3,p.hard?6:5),m=R(3,p.hard?30:12);let v=Array.from({length:n},()=>R(1,m*2));const s=v.reduce((a,b)=>a+b,0),r=s%n;v[0]+=r?n-r:0;const tot=v.reduce((a,b)=>a+b,0),mean=tot/n;
    if(!p.hard||Math.random()<.4)return PAD(mean,`Find the mean of: ${v.join(', ')}`,'',[`add them: ${v.join(' + ')} = ${tot}`,`÷ ${n} (how many numbers) = ${mean}`]);
    const sv=[...v].sort((a,b)=>a-b),t=R(0,1);
    if(t===0){const range=sv[n-1]-sv[0];return PAD(range,`Find the range of: ${v.join(', ')}`,'',[`biggest − smallest`,`${sv[n-1]} − ${sv[0]} = ${range}`])}
    const odd=n%2?v:v.slice(0,n-1),so=[...odd].sort((a,b)=>a-b),med=so[(so.length-1)/2];return PAD(med,`Find the median of: ${odd.join(', ')}`,'',[`put them in order: ${so.join(', ')}`,`the middle one is ${med}`])},
  triAngle:p=>{const a=R(25,90),b=R(25,150-a);return PAD(180-a-b,`Two angles of a triangle are ${a}° and ${b}°. What is the third angle?`,'',[`angles in a triangle add up to 180°`,`${a} + ${b} = ${a+b}`,`180 − ${a+b} = ${180-a-b}°`])},
  circle:p=>{const r=R(2,30);return Math.random()<.5?PAD(2*r,`A circle has a radius of ${r} cm. What is its diameter? (cm)`,'',[`diameter = 2 × radius`,`2 × ${r} = ${2*r} cm`]):PAD(r,`A circle has a diameter of ${2*r} cm. What is its radius? (cm)`,'',[`radius = half the diameter`,`${2*r} ÷ 2 = ${r} cm`])},
  miles:p=>{const k=R(1,12);return Math.random()<.5?PAD(8*k,`5 miles ≈ 8 km. How many km is ${5*k} miles?`,'',[`${5*k} ÷ 5 = ${k}`,`${k} × 8 = ${8*k} km`]):PAD(5*k,`5 miles ≈ 8 km. How many miles is ${8*k} km?`,'',[`${8*k} ÷ 8 = ${k}`,`${k} × 5 = ${5*k} miles`])},
  decMul:p=>{const a=R(1,9)/(P([10,100])),b=R(2,9);return PAD(dec(a*b),`${a} × ${b} = ?`,'',[`work out ${Math.round(a*(a<.1?100:10))} × ${b} = ${Math.round(a*(a<.1?100:10))*b}`,`put the decimal point back: ${dec(a*b)}`])},
  // ---- Year 7 ----
  integers:p=>{const a=R(-12,12)||3,b=P([-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]),t=R(0,3);const f=x=>x<0?`(${x})`:x;
    if(t===0)return PAD(a*b,`${f(a)} × ${f(b)} = ?`,'',[`same signs → positive, different signs → negative`,`${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(a*b)}`,`answer: ${a*b}`]);
    if(t===1)return PAD(a,`${f(a*b)} ÷ ${f(b)} = ?`,'',[`same signs → positive, different signs → negative`,`answer: ${a}`]);
    if(t===2)return PAD(a-b,`${f(a)} − ${f(b)} = ?`,'',[`subtracting a negative is the same as adding`,`answer: ${a-b}`]);
    return PAD(a+b,`${f(a)} + ${f(b)} = ?`,'',[`use a number line from ${a}`,`answer: ${a+b}`])},
  roots:p=>{const t=R(0,2);if(t===0){const n=R(2,15);return PAD(n,`√${n*n} = ?`,'',[`which number times itself makes ${n*n}?`,`${n} × ${n} = ${n*n}`])}
    if(t===1){const n=R(2,5);return PAD(n,`∛${n**3} = ?`,'',[`which number × itself × itself makes ${n**3}?`,`${n} × ${n} × ${n} = ${n**3}`])}
    const b=R(2,5),e=R(2,b===2?6:3);return PAD(b**e,`${b}<sup>${e}</sup> = ?`,'',[`${Array(e).fill(b).join(' × ')}`,`= ${b**e}`])},
  primeFac:p=>{const pr=[2,3,5,7];let fs=Array.from({length:R(2,4)},()=>P(pr)).sort((a,b)=>a-b);const n=fs.reduce((a,b)=>a*b,1);if(n>200)return G.primeFac(p);
    const fmt=a=>a.join(' × ');const w1=[...fs];w1[w1.length-1]=w1[w1.length-1]===2?3:2;const w2=[...fs,2];const w3=fs.length>2?[fs[0],fs.slice(1).reduce((a,b)=>a*b,1)]:[1,n];
    return MC(fmt(fs),[fmt(w1.sort((a,b)=>a-b)),fmt(w2),fmt(w3)],`Which is ${n} as a product of prime factors?`,'',[`keep dividing by primes: 2, 3, 5, 7`,`${n} = ${fmt(fs)}`])},
  hcf:p=>{const g=R(2,12),a=R(2,7),b=R(2,7);if(gcd(a,b)!==1||a===b)return G.hcf(p);const x=g*a,y=g*b;
    if(Math.random()<.5)return PAD(g,`What is the highest common factor (HCF) of ${x} and ${y}?`,'',[`list factors of both`,`the biggest one they share is ${g}`]);
    const l=x*y/gcd(x,y);return PAD(l,`What is the lowest common multiple (LCM) of ${x} and ${y}?`,'',[`list multiples of ${x}: ${x}, ${2*x}, ${3*x}…`,`the first one that is also a multiple of ${y} is ${l}`])},
  simplify:p=>{const L='abcxyz',v=L[R(0,5)],w=L[(L.indexOf(v)+R(1,5))%6];const a=R(2,9),b=R(1,9),c=R(1,8),d=R(1,9);const sgn=Math.random()<.4;
    const A=sgn?a-b:a+b;if(A<=0)return G.simplify(p);const t=x=>x===1?'':x;
    const ans=`${t(A)}${v} + ${t(c+d)}${w}`;
    return MC(ans,[`${t(A+c)}${v} + ${t(d)}${w}`,`${t(a)}${v} + ${t(b+c+d)}${w}`,`${A+c+d}${v}${w}`],`Simplify: ${a}${v} + ${t(c)}${w} ${sgn?'−':'+'} ${t(b)}${v} + ${t(d)}${w}`,'',[`collect the ${v} terms: ${a} ${sgn?'−':'+'} ${b} = ${A}`,`collect the ${w} terms: ${c} + ${d} = ${c+d}`,ans])},
  expand:p=>{const a=R(2,9),b=R(1,9),v=P(['x','y','n']);const neg=Math.random()<.4;const ans=`${a}${v} ${neg?'−':'+'} ${a*b}`;
    return MC(ans,[`${a}${v} ${neg?'−':'+'} ${b}`,`${a+b}${v}`,`${a}${v} ${neg?'+':'−'} ${a*b}`],`Expand: ${a}(${v} ${neg?'−':'+'} ${b})`,'',[`multiply everything inside the bracket by ${a}`,`${a} × ${v} = ${a}${v}, ${a} × ${b} = ${a*b}`,ans])},
  equations:p=>{const t=R(0,2),a=R(2,9),x=R(-5,12),b=R(1,30);
    if(t===0)return PAD(x,`Solve: ${a}x + ${b} = ${a*x+b}`,'',[`− ${b} from both sides: ${a}x = ${a*x}`,`÷ ${a}: x = ${x}`]);
    if(t===1){const c=R(1,a-1);return PAD(x,`Solve: ${a}x + ${b} = ${c}x + ${b+(a-c)*x}`,'',[`take ${c}x from both sides: ${a-c}x + ${b} = ${b+(a-c)*x}`,`− ${b}: ${a-c}x = ${(a-c)*x}`,`÷ ${a-c}: x = ${x}`])}
    const k=R(2,6),y=R(1,10);return PAD(k*y,`Solve: x ÷ ${k} = ${y}`,'',[`multiply both sides by ${k}`,`x = ${k*y}`])},
  nth:p=>{const a=R(2,9)*P([1,1,-1]),b=R(-6,10);const seq=[1,2,3,4].map(n=>a*n+b);const t=x=>x===0?'':x>0?` + ${x}`:` − ${-x}`;
    if(Math.random()<.5)return MC(`${a}n${t(b)}`,[`${b}n${t(a)}`,`n${t(a)}`,`${a}n${t(b+1)}`],`What is the nth term of: ${seq.join(', ')}, …?`,'',[`the difference is ${a}, so start with ${a}n`,`${a} × 1 = ${a}; the first term is ${seq[0]}, so adjust by ${b}`,`${a}n${t(b)}`]);
    const k=R(10,30);return PAD(a*k+b,`The nth term is ${a}n${t(b)}. What is the ${k}th term?`,'',[`put n = ${k}`,`${a} × ${k}${t(b)} = ${a*k+b}`])},
  fdp:p=>{const L=[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[3,10],[7,10],[1,20],[3,20],[1,25],[1,8],[3,8]];const [n,d]=P(L);const v=n/d;const t=R(0,2);
    if(t===0)return PAD(dec(v*100),`Write ${FR(n,d)} as a percentage (%)`,'',[`${n} ÷ ${d} = ${dec(v)}`,`× 100 = ${dec(v*100)}%`]);
    if(t===1)return PAD(dec(v),`Write ${dec(v*100)}% as a decimal`,'',[`÷ 100`,`${dec(v)}`]);
    return MC(FR(n,d),[FR(d,n),FR(n,d*10),FR(n+1,d)],`Write ${dec(v)} as a fraction in simplest form`,'',[`${dec(v)} = ${dec(v*100)}/100`,`simplify: ${n}/${d}`])},
  pctChange:p=>{const a=R(2,30)*10,pc=P([5,10,15,20,25,30,40,50]),up=Math.random()<.5;const v=up?a*(100+pc)/100:a*(100-pc)/100;
    return PAD(dec(v),`${up?'Increase':'Decrease'} £${a} by ${pc}%. (£)`,'',[`${pc}% of ${a} = ${dec(a*pc/100)}`,`${a} ${up?'+':'−'} ${dec(a*pc/100)} = ${dec(v)}`])},
  prob:p=>{const r=R(1,6),b=R(1,6),g=R(0,5),tot=r+b+g;const pick=P([['red',r],['blue',b],...(g?[['green',g]]:[])]);const gg=gcd(pick[1],tot);
    if(Math.random()<.3){const t=R(1,6);return MC(FR(1,6),[FR(t,6)===FR(1,6)?FR(2,6):FR(t,6),FR(1,2),FR(6,1)],`What is the probability of rolling a ${t} on a fair dice?`,'',[`there are 6 equally likely outcomes`,`only one is a ${t}: 1/6`])}
    return MC(FR(pick[1]/gg,tot/gg),[FR(pick[1],tot+1),FR(tot-pick[1]||1,tot),FR(1,pick[1]+1)],`A bag has ${r} red, ${b} blue${g?` and ${g} green`:''} balls. What is the probability of picking ${pick[0]}?`,'',[`total balls: ${tot}`,`${pick[0]} balls: ${pick[1]}`,`probability = ${pick[1]}/${tot}${gg>1?` = ${pick[1]/gg}/${tot/gg}`:''}`])},
  polygon:p=>{const n=R(3,10),names={3:'triangle',4:'quadrilateral',5:'pentagon',6:'hexagon',7:'heptagon',8:'octagon',9:'nonagon',10:'decagon'};
    if(Math.random()<.5)return PAD((n-2)*180,`What do the interior angles of a ${names[n]} add up to? (°)`.replace(' a o',' an o'),'',[`(sides − 2) × 180°`,`(${n} − 2) × 180 = ${(n-2)*180}°`]);
    const a=R(40,140),b=R(40,180-a-10),c=180-a-b;return PAD(c,`Three angles sit on a straight line: ${a}°, ${b}° and x. What is x?`,'',[`angles on a straight line add up to 180°`,`180 − ${a} − ${b} = ${c}°`])},
};

// ---------------- the levels ----------------
const S=(t,g,p={})=>({t,g,p});
const YEARS={
 1:[S('Count objects to 20','countPics',{min:5,max:20}),S('Count in 2s, 5s, 10s','seq',{steps:[2,5,10],from:5}),S('One more, one less','oneMoreLess',{max:50}),
    S('Compare numbers to 50','compare',{max:50}),S('Number bonds to 10 and 20','bonds',{targets:[10,20]}),S('Add within 20','add',{a:[1,12],b:[1,8]}),
    S('Subtract within 20','sub',{a:[5,20],b:[1,9]}),S('Doubles and halves','doubleHalf',{max:10}),S('Halves and quarters','fracShape',{dens:[2,4]}),
    S("O'clock and half past",'time',{half:true}),S('2D shapes','shapes2d',{}),S('Word problems','word',{lv:1})],
 2:[S('Tens and ones','pv',{max:100}),S('Count in 2s, 3s, 5s, 10s','seq',{steps:[2,3,5,10]}),S('Compare numbers to 100','compare',{max:100}),
    S('Number bonds to 20 and 100','bonds',{targets:[20,100],tens:true}),S('Add 2-digit numbers','add',{a:[10,70],b:[3,29]}),S('Subtract 2-digit numbers','sub',{a:[20,99],b:[3,39]}),
    S('Missing numbers','missing',{r:[3,40]}),S('2, 5 and 10 times tables','times',{tables:[2,5,10]}),S('Divide by 2, 5 and 10','divide',{tables:[2,5,10]}),
    S('Fractions of shapes','fracShape',{dens:[2,3,4]}),S('Fractions of amounts','fracOf',{dens:[2,3,4],mult:[1,6],nonUnit:false}),S('Count money','coins',{}),
    S('Tell the time','time',{}),S('2D shapes','shapes2d',{}),S('Bar charts','chart',{max:8}),S('Word problems','word',{lv:2})],
 3:[S('Place value to 1,000','pv',{min:100,max:1000}),S('Count in 4s, 8s, 50s, 100s','seq',{steps:[4,8,50,100]}),S('Add 3-digit numbers','add',{a:[100,699],b:[100,299]}),
    S('Subtract 3-digit numbers','sub',{a:[300,999],b:[100,299]}),S('3, 4 and 8 times tables','times',{tables:[3,4,8]}),S('Divide by 3, 4 and 8','divide',{tables:[3,4,8]}),
    S('2-digit × 1-digit','mulBig',{a:[12,49],b:[2,8]}),S('Fractions of amounts','fracOf',{dens:[2,3,4,5,8,10],mult:[2,10],nonUnit:true}),S('Add and subtract fractions','fracAddSame',{dens:[5,6,7,8,9,10]}),
    S('Equivalent fractions','equiv',{dens:[2,3,4],k:4}),S('Giving change','change',{}),S('Time to 5 minutes (Roman clock)','time',{five:true,roman:true}),
    S('Measures: m, cm, mm, kg, g, l, ml','measure',{}),S('Perimeter','perimeter',{max:12}),S('Angles','angleType',{}),S('Two-step word problems','word',{lv:3}),S('Bar charts','chart',{max:10,step:2})],
 4:[S('Place value to 10,000','pv',{min:1000,max:10000}),S('Rounding to 10, 100, 1,000','round',{to:[10,100,1000],min:100,max:9999}),S('Negative numbers','negative',{}),
    S('Roman numerals to 100','roman',{max:100}),S('Add 4-digit numbers','add',{a:[1000,6999],b:[100,2999]}),S('Subtract 4-digit numbers','sub',{a:[2000,9999],b:[100,1999]}),
    S('All times tables to 12 × 12','times',{tables:[6,7,8,9,11,12],lo:2,hi:12}),S('Division facts to 12','divide',{tables:[6,7,8,9,11,12],lo:2,hi:12}),S('3-digit × 1-digit','mulBig',{a:[102,499],b:[3,9]}),
    S('Equivalent fractions','equiv',{dens:[2,3,4,5,6],k:6}),S('Fractions of amounts','fracOf',{dens:[3,4,5,6,7,8,9,10],mult:[2,12],nonUnit:true}),S('Decimals: tenths and hundredths','decimals',{}),
    S('÷ 10 and ÷ 100','tenHundred',{f:[10,100],ops:['÷']}),S('Area and perimeter','areaGrid',{}),S('24-hour clock','clock24',{}),S('Time and units','timeConv',{}),
    S('Converting units','measure',{hard:true}),S('Coordinates','coord',{}),S('Bar charts','chart',{max:10,step:5}),S('Multi-step word problems','word',{lv:4})],
 5:[S('Numbers to 1,000,000','pv',{min:10000,max:1000000}),S('Rounding big numbers','round',{to:[100,1000,10000,100000],min:1000,max:999999}),S('Negative numbers','negative',{}),
    S('Roman numerals to 1,000','roman',{max:1000}),S('Add big numbers','add',{a:[10000,79999],b:[1000,19999]}),S('Subtract big numbers','sub',{a:[20000,99999],b:[1000,19999]}),
    S('Factors, multiples, primes','factors',{}),S('Square and cube numbers','powers',{}),S('× and ÷ by 10, 100, 1,000','tenHundred',{f:[10,100,1000],ops:['×','÷']}),
    S('4-digit × 1-digit','mulBig',{a:[1001,4999],b:[3,9]}),S('Long multiplication','mulBig',{a:[12,99],b:[13,49]}),S('Division with remainders','divRem',{b:[3,9],q:[12,99]}),
    S('Compare fractions','fracCompare',{dens:[2,3,4,5,6,8]}),S('Add and subtract fractions','fracAddRelated',{}),S('Mixed numbers','mixed',{}),S('Fraction × whole number','fracWhole',{}),
    S('Decimals and rounding','decimals',{hard:true}),S('Percentages','percent',{}),S('Missing angles','missingAngle',{point:true}),S('Reflex angles','angleType',{reflex:true}),
    S('Area and perimeter','perimeter',{max:15,area:true,reverse:true}),S('Money problems','change',{pounds:true}),S('Multi-step word problems','word',{lv:5})],
 6:[S('Numbers to 10,000,000','pv',{min:100000,max:10000000}),S('Order of operations','bodmas',{}),S('Long division','longDiv',{}),
    S('Long multiplication','mulBig',{a:[102,999],b:[12,39]}),S('Multiply fractions','fracMul',{}),S('Divide fractions','fracDiv',{}),
    S('Fractions to decimals','fracDec',{}),S('Multiply decimals','decMul',{}),S('Percentages','percent',{}),S('Ratio','ratio',{}),
    S('Algebra','algebra',{}),S('Area and volume','areaShapes',{}),S('Mean average','mean',{}),S('Angles in triangles','triAngle',{}),
    S('Circles','circle',{}),S('Miles and km','miles',{}),S('Negative numbers','negative',{}),S('Multi-step problems','word',{lv:6})],
 7:[S('Negative numbers: × ÷ + −','integers',{}),S('Powers and roots','roots',{}),S('Prime factors','primeFac',{}),S('HCF and LCM','hcf',{}),
    S('Simplify expressions','simplify',{}),S('Expand brackets','expand',{}),S('Solve equations','equations',{}),S('Sequences: nth term','nth',{}),
    S('Fractions, decimals, %','fdp',{}),S('Percentage change','pctChange',{}),S('Ratio and sharing','ratio',{}),S('Probability','prob',{}),
    S('Mean, median, range','mean',{hard:true}),S('Angles in shapes','polygon',{}),S('Area and volume','areaShapes',{}),S('Order of operations','bodmas',{})]
};
const QN=10,BOSSN=15,PASS=0.8;

// ---------------- styles & screens ----------------
document.head.insertAdjacentHTML('beforeend',`<style>
.fr{display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;vertical-align:middle;margin:0 4px;font-size:.85em}
.fr span:first-child{border-bottom:3px solid currentColor;padding:0 4px}
.tabs{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:10px}
.tab{border:none;border-radius:16px;padding:10px 14px;font:inherit;font-size:18px;background:#fff;box-shadow:0 4px 0 rgba(0,0,0,.1)}
.tab.on{background:var(--purple);color:#fff}
.stage{width:100%;max-width:560px;display:flex;align-items:center;gap:14px;border:none;border-radius:22px;padding:12px 16px;margin:6px 0;font:inherit;font-size:19px;background:#fff;box-shadow:0 5px 0 rgba(0,0,0,.1);text-align:left;color:var(--ink)}
.stage .no{min-width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--sky);color:#fff;font-size:20px}
.stage.done .no{background:var(--mint)}.stage.lock{opacity:.45}.stage.boss .no{background:var(--orange)}
.stage .st{margin-left:auto;font-size:18px;white-space:nowrap}
.prog{width:100%;max-width:560px;height:16px;background:#eee;border-radius:10px;overflow:hidden;margin:4px 0 12px}.prog div{height:100%;background:var(--mint)}
.qprompt{font-size:26px;text-align:center;margin:10px 0;max-width:620px}
.pad{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:100%;max-width:420px;margin-top:12px}
.pad button{border:none;border-radius:18px;height:62px;font:inherit;font-size:28px;background:#fff;box-shadow:0 5px 0 rgba(0,0,0,.12);color:var(--ink)}
.pad button:active{transform:translateY(3px)}.pad .ok{background:var(--mint);color:#fff}.pad .del{background:#FFE1E1}
.ansbox{min-width:200px;min-height:66px;border-radius:18px;background:#fff;border:4px solid var(--sky);font-size:38px;display:flex;align-items:center;justify-content:center;padding:0 16px;margin-top:10px}
.ansbox.bad{border-color:#E63946;animation:shake .4s}.ansbox.good{border-color:var(--mint);background:#E8FBEA}
.mcq{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;max-width:520px;margin-top:14px}
.mcq button{border:none;border-radius:20px;min-height:80px;font:inherit;font-size:24px;background:#fff;box-shadow:0 6px 0 rgba(0,0,0,.12);color:var(--ink);padding:8px}
.mcq button.right{background:var(--mint);color:#fff}
.how{background:#FFF3C4;border-radius:18px;padding:12px 16px;margin-top:12px;width:100%;max-width:560px;font-size:18px;display:none}
.how ol{margin:6px 0 0 0;padding-left:22px}.how li{margin:4px 0}
.howbtn{border:none;border-radius:16px;padding:10px 16px;font:inherit;font-size:18px;background:#FFE08A;margin-top:10px;display:none}
.qscene{background:#fff;border-radius:24px;padding:12px;max-width:620px;width:100%;display:flex;justify-content:center;flex-wrap:wrap;overflow-x:auto}
.qscene:empty{display:none}
</style>`);
document.body.insertAdjacentHTML('beforeend',`
<section id="qmap" class="screen"><div class="bar"><button class="icon" onclick="show('home')">🏠</button><span class="stars" id="qstars"></span></div>
 <h2>🏆 Maths Quest</h2><div class="sub" style="margin:-6px 0 10px">Pick your year · pass each level to unlock the next</div><div class="tabs" id="qtabs"></div><div class="prog"><div id="qprog"></div></div><div id="qlist" style="width:100%;display:flex;flex-direction:column;align-items:center;padding-bottom:30px"></div></section>
<section id="qgame" class="screen"><div class="bar"><button class="icon" onclick="Quest.map()">🗺️</button><span class="stars" id="qcount"></span><button class="icon" onclick="Quest.speak()">🔊</button></div>
 <div style="font-size:15px;opacity:.7" id="qtitle"></div><div class="qprompt" id="qprompt"></div><div class="qscene" id="qscene"></div>
 <div id="qinput" style="width:100%;display:flex;flex-direction:column;align-items:center"></div>
 <button class="howbtn" id="qhowbtn" onclick="Quest.showHow()">💡 Show me how</button><div class="how" id="qhow"></div></section>
<section id="qresult" class="screen" style="justify-content:center"><h1 id="qrtitle"></h1><div class="reward" id="qrstars" style="font-size:70px"></div>
 <div class="sub" style="font-size:22px" id="qrtext"></div><div id="qrbtns" style="width:100%;display:flex;flex-direction:column;align-items:center"></div></section>`);

// ---------------- state ----------------
data.quest=data.quest||{done:{},all:false};
let year=2,cur=null;
const key=(y,i)=>y+'-'+i;
const YLIST=[1,2,3,4,5,6,7],AGE={1:'5–6',2:'6–7',3:'7–8',4:'8–9',5:'9–10',6:'10–11',7:'11–12'};
const yearOpen=y=>y<=2||data.quest.all||!!data.quest.done[key(y-1,'boss')];
const stageOpen=(y,i)=>data.quest.all||(yearOpen(y)&&(i===0||!!data.quest.done[key(y,i-1)]));
const bossOpen=y=>data.quest.all||(yearOpen(y)&&YEARS[y].every((_,i)=>data.quest.done[key(y,i)]));
const starTxt=n=>'⭐'.repeat(n)+'☆'.repeat(3-n);
function speakText(html){let t=html.replace(/<span class="fr"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g,(m,a,b)=>/^\d+$/.test(a)&&/^\d+$/.test(b)?' '+fracWord(+a,+b)+' ':` ${a} over ${b} `);
  t=t.replace(/<[^>]+>/g,'').replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/−/g,' minus ').replace(/²/g,' squared').replace(/³/g,' cubed').replace(/\?/g,' what ').replace(/=/g,' equals ').replace(/cm²/g,'square centimetres');
  return t}

const Quest={
  open(){year=Math.max(...YLIST.filter(yearOpen));this.map()},
  map(){
    $('qstars').textContent='⭐ '+data.stars;
    $('qtabs').innerHTML=YLIST.map(y=>`<button class="tab ${y===year?'on':''}" onclick="Quest.year(${y})">${yearOpen(y)?'':'🔒 '}Year ${y}<br><small style="font-size:13px">age ${AGE[y]}</small></button>`).join('');
    const st=YEARS[year],done=st.filter((_,i)=>data.quest.done[key(year,i)]).length;$('qprog').style.width=(100*done/st.length)+'%';
    $('qlist').innerHTML=st.map((s,i)=>{const d=data.quest.done[key(year,i)]||0,o=stageOpen(year,i);
      return `<button class="stage ${d?'done':''} ${o?'':'lock'}" onclick="Quest.start(${year},${i})"><span class="no">${o?i+1:'🔒'}</span><span>${s.t}</span><span class="st">${d?starTxt(d):''}</span></button>`}).join('')+
      `<button class="stage boss ${bossOpen(year)?'':'lock'} ${data.quest.done[key(year,'boss')]?'done':''}" onclick="Quest.start(${year},'boss')"><span class="no">👑</span><span><b>Year ${year} Challenge</b><br><small>${BOSSN} mixed questions · pass to unlock Year ${year+1>7?'… you win!':year+1}</small></span><span class="st">${data.quest.done[key(year,'boss')]?starTxt(data.quest.done[key(year,'boss')]):''}</span></button>`;
    show('qmap')},
  year(y){year=y;this.map()},
  start(y,i){
    const open=i==='boss'?bossOpen(y):stageOpen(y,i);
    if(!open){say(i==='boss'?'Pass all the levels first!':'Pass the level before first!');return}
    if(timeUp()){show('timeup');say('Time for a break!');return}
    cur={y,i,n:0,total:i==='boss'?BOSSN:QN,first:0,q:null,wrong:0,input:'',locked:false};this.next()},
  next(){
    if(cur.n>=cur.total)return this.finish();
    const st=cur.i==='boss'?P(YEARS[cur.y]):YEARS[cur.y][cur.i];
    cur.q=G[st.g](st.p);cur.wrong=0;cur.input='';cur.locked=false;
    $('qtitle').textContent=`Year ${cur.y} · ${cur.i==='boss'?'Challenge':'Level '+(cur.i+1)+': '+st.t}`;
    $('qcount').textContent=`${cur.n+1} / ${cur.total}`;
    $('qprompt').innerHTML=cur.q.prompt;$('qscene').innerHTML=cur.q.scene||'';
    $('qhow').style.display='none';$('qhowbtn').style.display='none';
    $('qhow').innerHTML='<b>💡 How to work it out</b><ol>'+(cur.q.how||[]).map(h=>`<li>${h}</li>`).join('')+'</ol>';
    if(cur.q.type==='pad'){
      $('qinput').innerHTML=`<div class="ansbox" id="qans">&nbsp;</div><div class="pad">${['7','8','9','⌫','4','5','6','−','1','2','3','.'].map(k=>`<button class="${k==='⌫'?'del':''}" onclick="Quest.key('${k}')">${k}</button>`).join('')}<button style="grid-column:span 2" onclick="Quest.key('0')">0</button><button class="ok" style="grid-column:span 2" onclick="Quest.check()">✔ Check</button></div>`;
    }else{
      $('qinput').innerHTML=`<div class="mcq">${cur.q.opts.map((o,k)=>`<button onclick="Quest.pick(this,${k})">${o}</button>`).join('')}</div>`;
    }
    show('qgame');this.speak()},
  speak(){if(cur&&cur.q)say(speakText(cur.q.prompt))},
  key(k){if(cur.locked)return;const b=$('qans');b.classList.remove('bad');
    if(k==='⌫')cur.input=cur.input.slice(0,-1);else if(k==='−'){cur.input=cur.input.startsWith('-')?cur.input.slice(1):'-'+cur.input}else if(cur.input.length<10){if(k==='.'&&cur.input.includes('.'))return;cur.input+=k}
    b.innerHTML=cur.input?cur.input.replace('-','−'):'&nbsp;'},
  check(){if(cur.locked||!cur.input)return;const norm=s=>String(s).replace(/[£,\s]/g,'').replace('−','-');
    const a=norm(cur.input),b=norm(cur.q.ans);const ok=(!isNaN(parseFloat(a))&&!isNaN(parseFloat(b))&&/^-?[\d.]+$/.test(b))?Math.abs(parseFloat(a)-parseFloat(b))<1e-9:a===b;
    this.result(ok,$('qans'))},
  pick(btn,k){if(cur.locked)return;const ok=cur.q.opts[k]===cur.q.ans;this.result(ok,btn)},
  result(ok,el){
    if(ok){cur.locked=true;el.classList.add(cur.q.type==='pad'?'good':'right');if(!cur.wrong){cur.first++;data.stars++}save();burst(el);say(P(PRAISE));cur.n++;setTimeout(()=>this.next(),cur.wrong?2200:1300);return}
    cur.wrong++;
    if(cur.q.type==='pad'){el.classList.remove('bad');void el.offsetWidth;el.classList.add('bad');cur.input='';setTimeout(()=>{if($('qans'))$('qans').innerHTML='&nbsp;'},400)}
    else{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');el.disabled=true;el.style.opacity=.4}
    $('qhowbtn').style.display=cur.q.how&&cur.q.how.length?'inline-block':'none';
    if(cur.wrong===1)say('Not quite. Try again!');
    if(cur.wrong===2){this.showHow();say('Look at the steps, then try again.')}
    if(cur.wrong>=3){cur.locked=true;this.showHow();$('qhow').insertAdjacentHTML('beforeend',`<div style="margin-top:8px;font-size:22px">The answer is <b>${cur.q.ans}</b></div>`);say('The answer is '+speakText(cur.q.ans));cur.n++;setTimeout(()=>this.next(),4500)}},
  showHow(){$('qhow').style.display='block';$('qhowbtn').style.display='none'},
  finish(){
    const pct=cur.first/cur.total,stars=pct>=1?3:pct>=.9?2:pct>=PASS?1:0,k=key(cur.y,cur.i);
    $('qrstars').textContent=stars?starTxt(stars):'💪';
    if(stars){const prev=data.quest.done[k]||0;data.quest.done[k]=Math.max(prev,stars);const s=P(STICKERS);data.stickers.push(s);save();
      $('qrtitle').textContent=cur.i==='boss'?`Year ${cur.y} complete! 🎉`:'Level passed!';
      $('qrtext').innerHTML=`${cur.first} out of ${cur.total} right first time<br>New sticker: ${s}`;say(cur.i==='boss'?`Amazing! You finished Year ${cur.y}!`:'Level passed! Well done!');
      const nextI=cur.i==='boss'?null:(cur.i+1<YEARS[cur.y].length?cur.i+1:'boss');
      $('qrbtns').innerHTML=(nextI!==null?`<button class="big" style="background:var(--mint);justify-content:center" onclick="Quest.start(${cur.y},${nextI==='boss'?"'boss'":nextI})">▶️ Next level</button>`:
        (cur.y<7?`<button class="big" style="background:var(--mint);justify-content:center" onclick="Quest.year(${cur.y+1})">🚀 Go to Year ${cur.y+1}</button>`:''))+
        `<button class="big" style="background:var(--orange);justify-content:center" onclick="Quest.map()">🗺️ Level map</button>`;
    }else{
      $('qrtitle').textContent='Nearly there!';$('qrtext').innerHTML=`${cur.first} out of ${cur.total} right first time.<br>You need ${Math.ceil(cur.total*PASS)} to pass. Try again!`;say('Nearly there! Try again, you can do it!');
      $('qrbtns').innerHTML=`<button class="big" style="background:var(--mint);justify-content:center" onclick="Quest.start(${cur.y},${cur.i==='boss'?"'boss'":cur.i})">🔁 Try again</button><button class="big" style="background:var(--orange);justify-content:center" onclick="Quest.map()">🗺️ Level map</button>`}
    show('qresult')},
  G,YEARS,ROM,get cur(){return cur}
};
window.Quest=Quest;

// Parent corner additions: unlock all + progress
const _openParent=window.openParent;
window.openParent=function(){_openParent();
  const rows=YLIST.map(y=>{const d=YEARS[y].filter((_,i)=>data.quest.done[key(y,i)]).length;return `<tr><td>🏆 Quest Year ${y}</td><td></td><td>${d} / ${YEARS[y].length}</td><td>${data.quest.done[key(y,'boss')]?'✅ passed':''}</td></tr>`}).join('');
  $('statsTable').insertAdjacentHTML('beforeend',rows);
  if(!$('unlockAll'))$('voiceInput').parentElement.insertAdjacentHTML('afterend',`<label><input type="checkbox" id="unlockAll" style="width:24px;height:24px"> Unlock all Maths Quest levels (let your child start at any year)</label>`);
  $('unlockAll').checked=!!data.quest.all};
const _save=window.saveSettings;window.saveSettings=function(){if($('unlockAll'))data.quest.all=$('unlockAll').checked;_save()};
const _reset=window.resetAll;window.resetAll=function(){const armed=resetArmed;_reset();if(armed){data.quest={done:{},all:false};save()}};
// back button
const _back=window.goBack;window.goBack=function(){const on=document.querySelector('.screen.on').id;if(on==='qgame'||on==='qresult'){Quest.map();return true}return _back()};
})();
