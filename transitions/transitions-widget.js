// SAM transitions pack - StreamElements custom widget logic.
// On every donation/follow/sub/cheer/member event it plays ONE transition
// at random from the hosted list below (full-screen, transparent webp),
// with its matching sound (hosted mp3) if you fill the SOUNDS list.
// ------------------------------------------------------------------
// 1) Host the .webp files (and optionally the -sound.mp3 files) anywhere
//    you can link directly (StreamElements file upload, GitHub raw, etc.)
// 2) Paste those direct URLs into WEBPS / SOUNDS below (same order).
// 3) Put transitions-widget.html/css/js into a Custom Widget and add it
//    to your overlay. Click the overlay area to replay a random one.
var WEBPS = [
  'spider-transition.webp',
  'cards-fan.webp',
  'chip-cascade.webp',
  'felt-dive.webp',
  'royal-slam.webp',
  'brand-emblem.webp',
  'dice-roll.webp',
  'roulette.webp',
  'slot-777.webp',
  'jackpot-coins.webp',
  'trophy.webp'
];
var SOUNDS = ['', '', '', '', '', '', '', '', '', '', '']; // optional hosted mp3 URLs, same order
var SUPER_WEBP = 'sam-jackpot.webp';   // the 34s grand finale
var SUPER_SOUND = '';                  // optional hosted mp3 for SUPER
var SUPER_MIN = 0; // tip amount >= this plays SUPER instead (0 = never; e.g. 5000000)
var VOLUME = 1.0; // sound volume 0..1

(function () {
  var stage = document.getElementById('packStage');
  var img = document.getElementById('packImg');
  if (!stage || !img) return;
  var audio = new Audio();
  audio.volume = Math.max(0, Math.min(1, VOLUME));
  var hideTimer = null, fadeTimer = null, last = -1;
  var playing = false;
  var queue = []; // pending clips: {t:'r',i} random | {t:'s'} SUPER (queued at front)
  var FADE_MS = 450;
  var DURATIONS = [14, 12, 12, 13, 12, 12, 12, 12, 13, 12, 12];

  function setSound(url) {
    if (!url) { try { audio.pause(); } catch (e) {} return; }
    audio.src = url; audio.currentTime = 0; audio.play().catch(function () {});
  }
  function startClip(item) {
    playing = true;
    var durMs;
    if (item.t === 's') {
      img.src = SUPER_WEBP.split('?')[0] + '?t=' + Date.now();
      setSound(SUPER_SOUND);
      durMs = 34000;
    } else {
      last = item.i;
      img.src = WEBPS[item.i].split('?')[0] + '?t=' + Date.now();
      setSound(SOUNDS[item.i]);
      durMs = (DURATIONS[item.i] || 12) * 1000;
    }
    stage.classList.remove('fading');
    stage.classList.add('playing');
    if (hideTimer) clearTimeout(hideTimer);
    if (fadeTimer) clearTimeout(fadeTimer);
    fadeTimer = setTimeout(function () { stage.classList.add('fading'); }, Math.max(0, durMs - FADE_MS));
    hideTimer = setTimeout(function () {
      stage.classList.remove('playing');
      stage.classList.remove('fading');
      playing = false;
      if (queue.length) startClip(queue.shift());
    }, durMs);
  }
  function pickRandom() {
    var i;
    do { i = Math.floor(Math.random() * WEBPS.length); } while (WEBPS.length > 1 && i === last);
    return i;
  }
  function enqueue(item, front) {
    if (!playing) { startClip(item); return; }
    if (front) queue.unshift(item); else queue.push(item);
    while (queue.length > 5) queue.splice(1, 1); // drop oldest, keep front (SUPER if present)
  }
  function playRandom() { enqueue({ t: 'r', i: pickRandom() }, false); }
  function playSuper() { enqueue({ t: 's' }, true); }

  stage.addEventListener('click', playRandom);
  window.addEventListener('onEventReceived', function (ev) {
    var d = ev && ev.detail && ev.detail.listener;
    var amount = (ev && ev.detail && (ev.detail.amount || (ev.detail.event && ev.detail.event.amount))) || 0;
    if (SUPER_MIN > 0 && amount >= SUPER_MIN && d && d.indexOf('tip') === 0) { playSuper(); return; }
    if (d === 'tip-latest' || d === 'tip-recent' || d === 'follower-latest' ||
        d === 'subscriber-latest' || d === 'member-latest' || d === 'cheer-latest' ||
        (d && d.indexOf('tip') === 0)) playRandom();
  });
  // ?clip=N (0-based) or ?clip=super plays that clip once on load - handy for OBS source testing
  try {
    var q = new URLSearchParams(location.search), c = q.get('clip');
    if (c === 'super') playSuper();
    else if (c !== null && !isNaN(parseInt(c, 10))) {
      var ci = parseInt(c, 10);
      if (ci >= 0 && ci < WEBPS.length) startClip({ t: 'r', i: ci });
    }
  } catch (e) {}
})();
