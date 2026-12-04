/* Maths Arcade — quick fun games, tuned by age band */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[Math.floor(Math.random()*a.length)];
const SH=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const BANDS={1:'Age 5–6',2:'Age 7–8',3:'Age 9–10',4:'Age 11–12'};
data.arcade=data.arcade||{band:1,best:{}};

// quick fact for each age band: returns {q, a}
function fact(b){
  const t=R(0,3);
  if(b===1){if(t<2){const x=R(1,10),y=R(1,10);return {q:`${x} + ${y}`,a:x+y}}if(t===2){const x=R(5,20),y=R(1,x);return {q:`${x} − ${y}`,a:x-y}}const x=R(1,10);return {q:`double ${x}`,a:2*x}}
  if(b===2){if(t===0){const x=R(10,60),y=R(5,39);return {q:`${x} + ${y}`,a:x+y}}if(t===1){const x=R(30,99),y=R(5,29);return {q:`${x} − ${y}`,a:x-y}}if(t===2){const m=P([2,3,4,5,8,10]),n=R(1,12);return {q:`${n} × ${m}`,a:m*n}}const m=P([2,3,4,5,10]),n=R(1,12);return {q:`${m*n} ÷ ${m}`,a:n}}
  if(b===3){if(t===0){const m=R(2,12),n=R(2,12);return {q:`${n} × ${m}`,a:m*n}}if(t===1){const m=R(2,12),n=R(2,12);return {q:`${m*n} ÷ ${m}`,a:n}}if(t===2){const x=R(100,500),y=R(50,400);return {q:`${x} + ${y}`,a:x+y}}const x=R(2,12);return {q:`${x}²`,a:x*x}}
  if(t===0){const x=R(-12,12),y=R(-9,9);return {q:`${x} × ${y<0?'('+y+')':y}`,a:x*y}}if(t===1){const pc=P([10,20,25,50,75]),w=P([40,80,120,200,360]);return {q:`${pc}% of ${w}`,a:w*pc/100}}
  if(t===2){const a=R(2,9),x=R(1,12),b=R(1,20);return {q:`${a}x + ${b} = ${a*x+b}, x =`,a:x}}const x=R(2,15);return {q:`√${x*x}`,a:x}}
function opts(a){const s=new Set([a]);let g=0;while(s.size<4&&g++<50){const v=a+P([-1,1])*R(1,Math.max(3,Math.round(Math.abs(a)*0.2)));if(v!==a)s.add(v)}while(s.size<4)s.add(a+s.size*7);return SH([...s])}
const pretty=s=>String(s).replace(/-/g,'−');

document.head.insertAdjacentHTML('beforeend',`<style>
.arcgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;max-width:560px}
.arcgrid .big{flex-direction:column;justify-content:center;text-align:center;margin:0;padding:18px 8px;font-size:21px;gap:4px}
.chips{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:6px 0 14px}
.chip{border:none;border-radius:18px;padding:10px 14px;font:inherit;font-size:17px;background:#fff;box-shadow:0 4px 0 rgba(0,0,0,.1)}.chip.on{background:var(--sky);color:#fff}
.hud{display:flex;gap:10px;justify-content:center;font-size:22px;margin:6px 0}.hud span{background:#fff;border-radius:14px;padding:6px 12px}
.arena{position:relative;width:100%;max-width:560px;height:62vh;background:linear-gradient(#BEE7FF,#E8F7FF);border-radius:24px;overflow:hidden}
.balloon{position:absolute;width:78px;height:92px;border-radius:50% 50% 48% 48%;display:flex;align-items:center;justify-content:center;font-size:28px;color:#fff;font-weight:bold;border:none;box-shadow:inset -8px -10px 0 rgba(0,0,0,.12)}
.balloon::after{content:"";position:absolute;bottom:-26px;left:38px;width:2px;height:26px;background:#888}
.boom{position:absolute;font-size:46px;pointer-events:none;animation:pop .6s forwards}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;max-width:480px}
.card{height:92px;border:none;border-radius:18px;font:inherit;font-size:24px;background:var(--purple);color:#fff;box-shadow:0 5px 0 rgba(0,0,0,.15)}
.card.up{background:#fff;color:var(--ink)}.card.got{background:var(--mint);color:#fff}
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:100%;max-width:440px;margin-top:14px}
.tile{height:72px;border:none;border-radius:18px;font:inherit;font-size:30px;background:#fff;box-shadow:0 5px 0 rgba(0,0,0,.12);color:var(--ink)}.tile.sel{background:var(--orange);color:#fff}
.bigq{font-size:46px;margin:14px 0;text-align:center}
</style>`);
document.body.insertAdjacentHTML('beforeend',`
<section id="arcade" class="screen"><div class="bar"><button class="icon" onclick="show('home')">🏠</button><span class="stars" id="astars"></span></div>
 <h2>🎮 Maths Arcade</h2><div class="sub" style="margin:-6px 0 4px">Choose your age</div><div class="chips" id="abands"></div><div class="arcgrid" id="agames"></div></section>
<section id="aplay" class="screen"><div class="bar"><button class="icon" onclick="Arcade.quit()">🎮</button><div class="hud" id="ahud"></div><span style="width:58px"></span></div>
 <div id="abody" style="width:100%;display:flex;flex-direction:column;align-items:center"></div></section>
<section id="aend" class="screen" style="justify-content:center"><h1 id="aetitle"></h1><div class="reward" id="aeicon">🏆</div><div class="sub" style="font-size:24px" id="aetext"></div>
 <button class="big" style="background:var(--mint);justify-content:center" onclick="Arcade.again()">🔁 Play again</button><button class="big" style="background:var(--orange);justify-content:center" onclick="Arcade.menu()">🎮 Other games</button></section>`);

const GAMES={
  race:{t:'Speed Race',em:'⏱️',c:'var(--pink)',d:'60 seconds · as many as you can'},
  balloon:{t:'Balloon Pop',em:'🎈',c:'var(--sky)',d:'pop the right balloons'},
  memory:{t:'Memory Match',em:'🃏',c:'var(--purple)',d:'match the sum to the answer'},
  target:{t:'Target Builder',em:'🎯',c:'var(--orange)',d:'pick numbers that make the target'}
};
let g=null,timer=null,spawn=null;
function stop(){clearInterval(timer);clearInterval(spawn);timer=spawn=null}
function hud(h){$('ahud').innerHTML=h}
function end(score,unit){stop();const k=g.name+':'+data.arcade.band,best=data.arcade.best[k]||0,nb=score>best;if(nb)data.arcade.best[k]=score;
  data.stars+=Math.min(10,Math.floor(score/2));if(score>=5){const s=P(STICKERS);data.stickers.push(s)}save();
  $('aetitle').textContent=nb&&score?'New record! 🎉':'Great playing!';$('aeicon').textContent=nb&&score?'🏆':'⭐';
  $('aetext').innerHTML=`${unit}: <b>${score}</b><br>Best: ${Math.max(best,score)}`;say(nb&&score?`New record! ${score}`:`Great playing! You got ${score}`);show('aend')}

const Arcade={
  menu(){stop();$('astars').textContent='⭐ '+data.stars;
    $('abands').innerHTML=Object.entries(BANDS).map(([b,l])=>`<button class="chip ${+b===data.arcade.band?'on':''}" onclick="Arcade.band(${b})">${l}</button>`).join('');
    $('agames').innerHTML=Object.entries(GAMES).map(([k,x])=>{const best=data.arcade.best[k+':'+data.arcade.band];
      return `<button class="big" style="background:${x.c}" onclick="Arcade.start('${k}')"><span class="em">${x.em}</span><span>${x.t}<small>${x.d}${best?'<br>Best: '+best:''}</small></span></button>`}).join('');
    show('arcade')},
  band(b){data.arcade.band=b;save();this.menu()},
  quit(){stop();this.menu()},
  again(){this.start(g.name)},
  start(name){if(timeUp()){show('timeup');say('Time for a break!');return}stop();g={name,b:data.arcade.band,score:0};show('aplay');this[name]()},

  // ---- Speed Race ----
  race(){g.left=60;const tick=()=>hud(`<span>⏱ ${g.left}s</span><span>✅ ${g.score}</span>`);tick();
    const next=()=>{const f=fact(g.b);g.f=f;$('abody').innerHTML=`<div class="bigq">${pretty(f.q)} ${/=$/.test(f.q)?'':'='} ?</div><div class="mcq">${opts(f.a).map(o=>`<button onclick="Arcade.raceAns(this,${o})" style="font-size:34px">${pretty(o)}</button>`).join('')}</div>`};
    g.next=next;next();say('Go!');
    timer=setInterval(()=>{g.left--;tick();if(g.left<=0)end(g.score,'Answers right')},1000)},
  raceAns(btn,v){if(v===g.f.a){g.score++;btn.classList.add('right');burst(btn);hud(`<span>⏱ ${g.left}s</span><span>✅ ${g.score}</span>`);setTimeout(g.next,250)}
    else{btn.classList.remove('shake');void btn.offsetWidth;btn.classList.add('shake');btn.disabled=true;btn.style.opacity=.4}},

  // ---- Balloon Pop ----
  balloon(){const b=g.b;const rules={
      1:[['even numbers',n=>n%2===0,[1,20]],['numbers bigger than 10',n=>n>10,[1,20]],['numbers that make 10 with 3',n=>n===7,[1,10]],['numbers less than 5',n=>n<5,[1,12]]],
      2:[['multiples of 5',n=>n%5===0,[1,60]],['multiples of 3',n=>n%3===0,[1,40]],['odd numbers',n=>n%2===1,[1,50]],['answers to 4 × 8',n=>n===32,[20,40]]],
      3:[['multiples of 7',n=>n%7===0,[1,90]],['square numbers',n=>Number.isInteger(Math.sqrt(n)),[1,100]],['factors of 36',n=>36%n===0,[1,40]],['multiples of 4',n=>n%4===0,[1,60]]],
      4:[['prime numbers',n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true},[1,60]],['cube numbers',n=>[1,8,27,64,125].includes(n),[1,130]],['factors of 48',n=>48%n===0,[1,50]],['negative numbers',n=>n<0,[-20,20]]]};
    const [label,test,[lo,hi]]=P(rules[b]);g.test=test;g.lives=3;g.left=45;
    $('abody').innerHTML=`<div class="qprompt">Pop the <b>${label}</b>!</div><div class="arena" id="arena"></div>`;say('Pop the '+label);
    const h=()=>hud(`<span>⏱ ${g.left}s</span><span>🎈 ${g.score}</span><span>${'❤️'.repeat(g.lives)}</span>`);h();
    const cols=['#FF5D73','#3A86FF','#FFB703','#2DC653','#9B5DE5','#FF8C42'];
    spawn=setInterval(()=>{const ar=$('arena');if(!ar)return;let n=R(lo,hi);if(Math.random()<.4){let k=0;while(!test(n)&&k++<200)n=R(lo,hi)}
      const el=document.createElement('button');el.className='balloon';el.textContent=pretty(n);el.style.background=P(cols);
      const W=ar.clientWidth-80;el.style.left=R(0,Math.max(0,W))+'px';el.style.top=ar.clientHeight+'px';ar.appendChild(el);
      const dur=Math.max(3500,7000-g.score*120);const t0=performance.now(),H=ar.clientHeight+120;
      const step=now=>{if(!el.isConnected)return;const y=ar.clientHeight-(now-t0)/dur*H;el.style.top=y+'px';if(y<-110){el.remove();return}requestAnimationFrame(step)};requestAnimationFrame(step);
      el.onclick=()=>{const r=el.getBoundingClientRect(),ar2=ar.getBoundingClientRect();const fx=document.createElement('div');fx.className='boom';fx.style.left=(r.left-ar2.left+10)+'px';fx.style.top=(r.top-ar2.top+10)+'px';
        if(test(n)){g.score++;fx.textContent='💥';}else{g.lives--;fx.textContent='❌';say('Oops! '+pretty(n)+' is not one')}ar.appendChild(fx);setTimeout(()=>fx.remove(),600);el.remove();h();if(g.lives<=0)end(g.score,'Balloons popped')}},900);
    timer=setInterval(()=>{g.left--;h();if(g.left<=0)end(g.score,'Balloons popped')},1000)},

  // ---- Memory Match ----
  memory(){const pairs=[];const seen=new Set();let guard=0;while(pairs.length<6&&guard++<200){const f=fact(g.b);if(/=$/.test(f.q)||seen.has(f.a))continue;seen.add(f.a);pairs.push(f)}
    g.cards=SH(pairs.flatMap((f,i)=>[{id:i,txt:pretty(f.q)},{id:i,txt:pretty(f.a)}]));g.open=[];g.moves=0;g.found=0;g.t0=Date.now();
    const draw=()=>{hud(`<span>👆 ${g.moves} moves</span><span>✅ ${g.found}/6</span>`);$('abody').innerHTML=`<div class="qprompt">Find each sum and its answer</div><div class="cards">${g.cards.map((c,k)=>`<button class="card ${c.got?'got':c.up?'up':''}" onclick="Arcade.flip(${k})">${c.up||c.got?c.txt:'?'}</button>`).join('')}</div>`};
    g.draw=draw;draw();say('Find the matching pairs')},
  flip(k){const c=g.cards[k];if(c.up||c.got||g.open.length>=2)return;c.up=true;g.open.push(c);g.draw();
    if(g.open.length===2){g.moves++;const [a,b]=g.open;if(a.id===b.id){a.got=b.got=true;a.up=b.up=false;g.open=[];g.found++;say(P(PRAISE));g.draw();if(g.found===6){const me=g;setTimeout(()=>{if(g===me)end(Math.max(1,24-g.moves),'Score')},600)}}
      else{const me=g;setTimeout(()=>{if(g!==me)return;a.up=b.up=false;g.open=[];g.draw()},900)}}},

  // ---- Target Builder ----
  target(){g.round=0;g.score=0;this.tround()},
  tround(){if(g.round>=6)return end(g.score,'Targets hit');g.round++;const b=g.b;const cfg={1:[3,[1,6]],2:[3,[2,15]],3:[4,[5,40]],4:[4,[10,99]]}[b];
    const tiles=Array.from({length:8},()=>R(...cfg[1]));const pickN=R(2,cfg[0]);const idx=SH([...Array(8).keys()]).slice(0,pickN);g.goal=idx.reduce((s,i)=>s+tiles[i],0);g.tiles=tiles;g.sel=new Set();
    say('Make '+g.goal);this.tdraw()},
  tdraw(){const sum=[...g.sel].reduce((s,i)=>s+g.tiles[i],0);hud(`<span>🎯 ${g.round}/6</span><span>⭐ ${g.score}</span>`);
    $('abody').innerHTML=`<div class="qprompt">Pick numbers that add up to</div><div class="bigq" style="font-size:64px;color:#E63946">${g.goal}</div><div style="font-size:22px">Your total: <b>${sum}</b></div>
      <div class="tiles">${g.tiles.map((t,i)=>`<button class="tile ${g.sel.has(i)?'sel':''}" onclick="Arcade.tpick(${i})">${t}</button>`).join('')}</div>
      <div style="display:flex;gap:10px;margin-top:14px"><button class="small" onclick="Arcade.tclear()">↺ Clear</button><button class="small" style="background:var(--mint);color:#fff" onclick="Arcade.tcheck()">✔ Check</button></div>`},
  tpick(i){g.sel.has(i)?g.sel.delete(i):g.sel.add(i);this.tdraw()},
  tclear(){g.sel.clear();this.tdraw()},
  tcheck(){const sum=[...g.sel].reduce((s,i)=>s+g.tiles[i],0);if(sum===g.goal){g.score++;say(P(PRAISE));const me=g;setTimeout(()=>{if(g===me)this.tround()},700)}else{say(sum<g.goal?`Too small. You need ${g.goal-sum} more`:`Too big by ${sum-g.goal}`)}}
};
window.Arcade=Arcade;
const _back=window.goBack;window.goBack=function(){const on=document.querySelector('.screen.on').id;if(on==='aplay'||on==='aend'){Arcade.menu();return true}if(on==='arcade'){show('home');return true}return _back()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&g&&$('aplay').classList.contains('on'))Arcade.quit()});
})();
