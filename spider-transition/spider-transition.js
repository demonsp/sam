// SAM spider donation transition v2 (PHOTOREAL) - transparent, no text.
// Plays the real cinematic media (spider-transition.webp) full-screen with
// synced synthesized sound. Plays on load, on click, and on StreamElements
// donation/follow/sub/cheer/member events. ?loop=1 loops, ?silent=1 mutes.
(function () {
  var DUR = 14.0, T_DESC = 4.6, T_SHOOT = 7.6, T_HOLD = 11.2, T_RET = 12.2;
  var stage = document.getElementById('spiderStage');
  var img = document.getElementById('spiderImg');
  if (!stage || !img) return;
  var params = new URLSearchParams(location.search);
  var LOOP = params.get('loop') === '1';
  var SILENT = params.get('silent') === '1';
  var SRC = img.getAttribute('src') || 'spider-transition.webp';
  var playing = false, startAt = 0, raf = null, pending = false;

  // ---------------- synced sound (WebAudio synth) ----------------
  var actx = null, master = null, noiseBuf = null;
  function ensureAudio() {
    if (SILENT || actx) return;
    try {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      master = actx.createGain(); master.gain.value = 0.9; master.connect(actx.destination);
      noiseBuf = actx.createBuffer(1, actx.sampleRate * 2, actx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { actx = null; }
  }
  function noiseSrc() { var s = actx.createBufferSource(); s.buffer = noiseBuf; s.loop = true; return s; }
  function filt(type, f0, f1, dur, t0, Q) {
    var f = actx.createBiquadFilter(); f.type = type; f.Q.value = Q || 0.9;
    f.frequency.setValueAtTime(Math.max(20, f0), t0);
    if (f1) f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    return f;
  }
  function gEnv(t0, peak, dur) {
    var g = actx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + Math.min(0.25, dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    return g;
  }
  function tone(t0, dur, f0, f1, type, peak) {
    var o = actx.createOscillator(); o.type = type || 'sine';
    o.frequency.setValueAtTime(f0, t0);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    var g = gEnv(t0, peak, dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function scheduleSound(t0) {
    if (!actx) return;
    if (actx.state === 'suspended') actx.resume();
    // descent whoosh (airy sweep up)
    var s = noiseSrc(), f = filt('bandpass', 500, 2300, T_DESC, t0, 0.8), g = gEnv(t0, 0.5, T_DESC);
    s.connect(f); f.connect(g); g.connect(master); s.start(t0); s.stop(t0 + T_DESC + 0.05);
    tone(t0, T_DESC, 240, 620, 'sine', 0.04);
    // heartbeat thumps right before the shot
    (function(){ var hb=5.3, iv=0.62; while(hb<7.5){ tone(t0+hb,0.18,62,34,'sine',0.5); hb+=iv; iv*=0.88; } })();
    // thwip at the shot
    var s2 = noiseSrc(), f2 = filt('highpass', 2500, 0, 0, t0 + T_SHOOT), g2 = gEnv(t0 + T_SHOOT, 0.6, 0.22);
    s2.connect(f2); f2.connect(g2); g2.connect(master); s2.start(t0 + T_SHOOT); s2.stop(t0 + T_SHOOT + 0.25);
    tone(t0 + T_SHOOT, 0.22, 1650, 270, 'sine', 0.16);
    // boom + splat on lens impact
    tone(t0 + 7.88, 0.95, 72, 27, 'sine', 0.85);
    var s3 = noiseSrc(), f3 = filt('lowpass', 220, 0, 0, t0 + 7.88), g3 = gEnv(t0 + 7.88, 0.45, 0.7);
    s3.connect(f3); f3.connect(g3); g3.connect(master); s3.start(t0 + 7.88); s3.stop(t0 + 8.6);
    var s4 = noiseSrc(), f4 = filt('highpass', 3000, 0, 0, t0 + 7.86), g4 = gEnv(t0 + 7.86, 0.45, 0.2);
    s4.connect(f4); f4.connect(g4); g4.connect(master); s4.start(t0 + 7.86); s4.stop(t0 + 8.08);
    // shimmer pings
    [1568, 2093, 2637, 3136].forEach(function (fq, j) { tone(t0 + 8.1 + j * 0.07, 0.55, fq, fq, 'sine', 0.05); });
    // web-stretch creaks
    [[9.0, 1400, 600], [9.9, 1100, 420], [10.7, 900, 380]].forEach(function (c) {
      tone(t0 + c[0], 0.2, c[1], c[2], 'triangle', 0.06);
    });
    // retract zip + silk ping
    var s5 = noiseSrc(), f5 = filt('bandpass', 700, 2100, T_RET - T_HOLD, t0 + T_HOLD, 0.8), g5 = gEnv(t0 + T_HOLD, 0.4, T_RET - T_HOLD);
    s5.connect(f5); f5.connect(g5); g5.connect(master); s5.start(t0 + T_HOLD); s5.stop(t0 + T_RET + 0.05);
    tone(t0 + 13.6, 0.35, 3300, 3300, 'sine', 0.06);
  }

  // ---------------- playback ----------------
  function play() {
    pending = false;
    ensureAudio();
    var clone = img.cloneNode();
    clone.id = 'spiderImg';
    clone.src = SRC.split('?')[0] + '?t=' + Date.now();
    stage.replaceChild(clone, img);
    img = clone;
    stage.classList.remove('fading');
    stage.classList.add('playing');
    startAt = performance.now() / 1000;
    if (actx) scheduleSound(actx.currentTime + 0.03);
    playing = true;
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  }
  function tick() {
    if (!playing) return;
    var t = performance.now() / 1000 - startAt;
    if (t >= DUR - 0.45 && !stage.classList.contains('fading')) stage.classList.add('fading');
    if (t >= DUR) {
      playing = false;
      stage.classList.remove('fading');
      stage.classList.remove('playing');
      if (LOOP || pending) { var wasPending = pending; pending = false; setTimeout(play, LOOP ? 350 : 60); }
      return;
    }
    raf = requestAnimationFrame(tick);
  }
  stage.addEventListener('click', function () { if (playing) { pending = true; } else { play(); } });
  if (params.get('autoplay') !== '0') play();

  // StreamElements events -> replay
  window.addEventListener('onEventReceived', function (ev) {
    var d = ev && ev.detail && ev.detail.listener;
    if (d === 'tip-latest' || d === 'tip-recent' || d === 'follower-latest' ||
        d === 'subscriber-latest' || d === 'member-latest' || d === 'cheer-latest' ||
        (d && d.indexOf('tip') === 0)) { if (playing) { pending = true; } else { play(); } }
  });
})();
