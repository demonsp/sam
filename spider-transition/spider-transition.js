// SAM spider donation transition - transparent, no text. Plays on load,
// on click, and on StreamElements donation/follow/sub events.
(function(){
var DUR=4.2, T0=0.15, T1=1.55, SHOOT=1.75, HOLD=2.50, RET=3.15;
var stage=document.getElementById('spiderStage');
var spider=document.getElementById('spiderG');
var legsA=stage.querySelector('.legsA'), legsB=stage.querySelector('.legsB');
var thread=document.getElementById('thread'), threadGlow=document.getElementById('threadGlow');
var flash=document.getElementById('flash');
var strands=Array.prototype.slice.call(stage.querySelectorAll('.strand'));
var strandsGlow=Array.prototype.slice.call(stage.querySelectorAll('.strandGlow'));
var bursts=Array.prototype.slice.call(stage.querySelectorAll('.burst'));
var cwebs=Array.prototype.slice.call(stage.querySelectorAll('.cweb'));
var particlesG=document.getElementById('particles');
var TARGETS=[[0,0],[1280,0],[0,720],[1280,720],[0,360],[1280,360],[320,0],[960,720]];
var params=new URLSearchParams(location.search);
var LOOP=params.get('loop')==='1';
var SILENT=params.get('silent')==='1';
var seed=42;
function rnd(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;}
var PARTS=[];
for(var i=0;i<30;i++){var a=rnd()*Math.PI*2,sp=60+rnd()*210;
  var c=document.createElementNS('http://www.w3.org/2000/svg','circle');
  c.setAttribute('r',(1.8+rnd()*2.4).toFixed(1));c.setAttribute('fill','#ffd7e0');c.setAttribute('opacity','0');
  particlesG.appendChild(c);
  PARTS.push({el:c,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,delay:rnd()*0.25});}
function clamp01(x){return x<0?0:(x>1?1:x);}
function eio(u){return u<0.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;}
function eo4(u){return 1-Math.pow(1-u,4);}
function ei3(u){return u*u*u;}
cwebs.forEach(function(g){g.style.opacity='0';});
bursts.forEach(function(g){g.style.opacity='0';});
// ---------- sound (WebAudio synth, synced to the timeline) ----------
var actx=null, master=null;
function ensureAudio(){
  if(SILENT||actx) return;
  try{
    actx=new (window.AudioContext||window.webkitAudioContext)();
    master=actx.createGain(); master.gain.value=0.9; master.connect(actx.destination);
  }catch(e){ actx=null; }
}
function noiseBuffer(){
  var b=actx.createBuffer(1,actx.sampleRate*2,actx.sampleRate);
  var d=b.getChannelData(0);
  for(var i=0;i<d.length;i++) d[i]=Math.random()*2-1;
  return b;
}
function scheduleSound(t0){
  if(!actx) return;
  if(actx.state==='suspended') actx.resume();
  var N=noiseBuffer();
  function noiseSrc(){var s=actx.createBufferSource();s.buffer=N;s.loop=true;return s;}
  function bp(freqA,freqB,freqC){var f=actx.createBiquadFilter();f.type='bandpass';f.Q.value=0.9;
    f.frequency.setValueAtTime(freqA,t0);f.frequency.exponentialRampToValueAtTime(freqB,t0+0.7);
    if(freqC) f.frequency.exponentialRampToValueAtTime(freqC,t0+1.4);return f;}
  function gainEnv(tA,vA,tB,vB){var g=actx.createGain();g.gain.setValueAtTime(0.0001,tA);
    g.gain.exponentialRampToValueAtTime(vA,tA+0.25);g.gain.exponentialRampToValueAtTime(vB,tB);return g;}
  // descent whoosh
  var src=noiseSrc(), f=bp(400,1500,650), g=gainEnv(t0+T0,0.5,t0+T1,0.001);
  src.connect(f);f.connect(g);g.connect(master);src.start(t0+T0);src.stop(t0+T1+0.05);
  // anticipation riser
  var o=actx.createOscillator(), og=actx.createGain();
  o.type='sine';o.frequency.setValueAtTime(90,t0+1.5);o.frequency.exponentialRampToValueAtTime(190,t0+SHOOT);
  og.gain.setValueAtTime(0.0001,t0+1.5);og.gain.exponentialRampToValueAtTime(0.09,t0+SHOOT);og.gain.exponentialRampToValueAtTime(0.001,t0+SHOOT+0.05);
  o.connect(og);og.connect(master);o.start(t0+1.5);o.stop(t0+SHOOT+0.1);
  // thwip at shoot
  var s2=noiseSrc(), hp=actx.createBiquadFilter(), g2=actx.createGain();
  hp.type='highpass';hp.frequency.value=1800;
  g2.gain.setValueAtTime(0.65,t0+SHOOT);g2.gain.exponentialRampToValueAtTime(0.001,t0+SHOOT+0.18);
  s2.connect(hp);hp.connect(g2);g2.connect(master);s2.start(t0+SHOOT);s2.stop(t0+SHOOT+0.25);
  var sq=actx.createOscillator(), sg=actx.createGain();
  sq.type='square';sq.frequency.setValueAtTime(1500,t0+SHOOT);sq.frequency.exponentialRampToValueAtTime(320,t0+SHOOT+0.12);
  sg.gain.setValueAtTime(0.14,t0+SHOOT);sg.gain.exponentialRampToValueAtTime(0.001,t0+SHOOT+0.14);
  sq.connect(sg);sg.connect(master);sq.start(t0+SHOOT);sq.stop(t0+SHOOT+0.2);
  // thud impact
  var th=actx.createOscillator(), tg=actx.createGain();
  th.type='sine';th.frequency.setValueAtTime(160,t0+1.88);th.frequency.exponentialRampToValueAtTime(42,t0+2.1);
  tg.gain.setValueAtTime(0.6,t0+1.88);tg.gain.exponentialRampToValueAtTime(0.001,t0+2.45);
  th.connect(tg);tg.connect(master);th.start(t0+1.88);th.stop(t0+2.5);
  var s3=noiseSrc(), lp=actx.createBiquadFilter(), g3=actx.createGain();
  lp.type='lowpass';lp.frequency.value=500;
  g3.gain.setValueAtTime(0.35,t0+1.88);g3.gain.exponentialRampToValueAtTime(0.001,t0+2.08);
  s3.connect(lp);lp.connect(g3);g3.connect(master);s3.start(t0+1.88);s3.stop(t0+2.15);
  // shimmer sparkle
  [1568,2093,2637,3136].forEach(function(fr,j){
    var so=actx.createOscillator(), sog=actx.createGain(), st=t0+1.95+j*0.07;
    so.type='sine';so.frequency.value=fr;
    sog.gain.setValueAtTime(0.05,st);sog.gain.exponentialRampToValueAtTime(0.001,st+0.5);
    so.connect(sog);sog.connect(master);so.start(st);so.stop(st+0.55);
  });
  // retract zip
  var s4=noiseSrc(), f4=bp(800,1800,600), g4=gainEnv(t0+HOLD,0.38,t0+RET,0.001);
  s4.connect(f4);f4.connect(g4);g4.connect(master);s4.start(t0+HOLD);s4.stop(t0+RET+0.05);
}
// ---------- timeline ----------
var raf=null, startAt=0;
function applyTime(t){
  var sy, scale=1;
  if(t<T0){ sy=-140; }
  else if(t<T1){ sy=-140+(360+140)*eio((t-T0)/(T1-T0)); }
  else if(t<SHOOT){ sy=360+10*Math.sin((t-T1)/(SHOOT-T1)*Math.PI); scale=0.96; }
  else if(t<HOLD){ sy=360+Math.sin((t-SHOOT)*5)*3; }
  else if(t<RET){ sy=360+(-170-360)*ei3((t-HOLD)/(RET-HOLD)); }
  else { sy=-170; }
  var swayAmp = t<SHOOT ? 16*(1-(t<T0?0:eio((t-T0)/(T1-T0)))*0.55) : 5;
  var sx = 640+Math.sin(t*2.3)*swayAmp;
  var rot = Math.sin(t*2.3+0.4)*(t<SHOOT?5:1.5);
  spider.setAttribute('transform','translate('+sx.toFixed(1)+' '+sy.toFixed(1)+') rotate('+rot.toFixed(2)+') scale('+scale+') translate(-260 -260)');
  var paddle = t<SHOOT && (Math.floor(t*9)%2===1);
  legsA.style.display=paddle?'none':'';
  legsB.style.display=paddle?'':'none';
  // thread
  if(t>=0.05 && sy<720){
    var bend=Math.sin(t*3.1)*(t<SHOOT?12:4);
    var ax=sx, ay=sy-132*scale;
    var mx=640+(ax-640)/2+bend, my=ay/2;
    var dd='M640 0 Q'+mx.toFixed(1)+' '+my.toFixed(1)+' '+ax.toFixed(1)+' '+ay.toFixed(1);
    thread.setAttribute('d',dd); threadGlow.setAttribute('d',dd);
    thread.style.opacity='1'; threadGlow.style.opacity='1';
  } else { thread.style.opacity='0'; threadGlow.style.opacity='0'; }
  // strands
  var sp = t>=SHOOT ? eo4(clamp01((t-SHOOT)/0.16)) : 0;
  strands.forEach(function(ln,i){
    var tx=TARGETS[i][0], ty=TARGETS[i][1];
    var a=1;
    var ft=HOLD+i*0.045;
    if(t>ft) a=clamp01(1-(t-ft)/0.28);
    var ex=sx+(tx-sx)*sp, ey=sy+(ty-sy)*sp;
    [ln,strandsGlow[i]].forEach(function(L){
      L.setAttribute('x1',sx.toFixed(1));L.setAttribute('y1',sy.toFixed(1));
      L.setAttribute('x2',ex.toFixed(1));L.setAttribute('y2',ey.toFixed(1));
      L.style.opacity=(sp>0?a:0).toFixed(2);
    });
  });
  // bursts
  var bage=t-(SHOOT+0.16);
  bursts.forEach(function(g){
    if(bage>=0&&bage<0.35&&sp>0.98){
      var k=1-bage/0.35;
      g.style.opacity=(0.9*k).toFixed(2);
      var tx=parseFloat(g.getAttribute('transform').match(/translate\(([-\d.]+),([-\d.]+)\)/).slice(1).join(',').split(',')[0]);
      var ty=parseFloat(g.getAttribute('transform').match(/translate\(([-\d.]+),([-\d.]+)\)/).slice(1).join(',').split(',')[1]);
      g.setAttribute('transform','translate('+tx+','+ty+') scale('+(0.4+0.6*k).toFixed(2)+')');
    } else g.style.opacity='0';
  });
  // corner webs
  var cw=0;
  if(t>1.8&&t<2.45) cw=clamp01((t-1.8)/0.2);
  else if(t>=2.45&&t<3.4) cw=clamp01(1-(t-2.45)/0.95);
  cwebs.forEach(function(g){g.style.opacity=(0.72*cw).toFixed(2);});
  // flash
  var ft2=t-(SHOOT+0.03);
  if(ft2>=0&&ft2<0.45){
    flash.setAttribute('r',(300+260*(ft2/0.45)).toFixed(0));
    flash.setAttribute('opacity',(0.85*(1-ft2/0.45)).toFixed(2));
  } else flash.setAttribute('opacity','0');
  // particles
  PARTS.forEach(function(p){
    var age=t-(SHOOT+0.1+p.delay);
    if(age<0||age>1.25){p.el.setAttribute('opacity','0');return;}
    p.el.setAttribute('cx',(sx+p.vx*age).toFixed(1));
    p.el.setAttribute('cy',(sy+p.vy*age+160*age*age).toFixed(1));
    p.el.setAttribute('opacity',(0.9*clamp01(1-age/1.25)).toFixed(2));
  });
  // screen micro-shake at impact
  if(t>=SHOOT&&t<SHOOT+0.2){
    var sh=(Math.random()-0.5)*5;
    stage.style.transform='translate('+sh.toFixed(1)+'px,'+((Math.random()-0.5)*4).toFixed(1)+'px)';
  } else stage.style.transform='';
  // global fade tail
  var fade = t>3.55 ? clamp01(1-(t-3.55)/0.55) : 1;
  stage.style.opacity=fade.toFixed(2);
}
function play(){
  ensureAudio();
  if(actx&&actx.state==='suspended') actx.resume();
  if(actx) scheduleSound(actx.currentTime+0.06);
  if(raf) cancelAnimationFrame(raf);
  startAt=performance.now();
  function loop(now){
    var t=(now-startAt)/1000;
    if(t>DUR+0.15){ applyTime(DUR+0.2); if(LOOP){play();} return; }
    applyTime(t);
    raf=requestAnimationFrame(loop);
  }
  raf=requestAnimationFrame(loop);
}
stage.addEventListener('click',play);
window.addEventListener('onEventReceived',function(e){
  var l=e&&e.detail&&e.detail.listener;
  if(l==='tip-donation'||l==='tip'||l==='follow'||l==='subscriber'||l==='member'||l==='cheer') play();
});
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',play);
else play();
})();
