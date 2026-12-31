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
  var FADE_MS = 450;
  function armTimers(durMs) {
    if (hideTimer) clearTimeout(hideTimer);
    if (fadeTimer) clearTimeout(fadeTimer);
    stage.classList.remove('fading');
    fadeTimer = setTimeout(function () { stage.classList.add('fading'); }, Math.max(0, durMs - FADE_MS));
    hideTimer = setTimeout(function () { stage.classList.remove('playing'); stage.classList.remove('fading'); }, durMs);
  }
  var DURATIONS = [14, 12, 12, 13, 12, 12, 12, 12, 13, 12, 12];

  function playSuper() {
    img.src = SUPER_WEBP.split('?')[0] + '?t=' + Date.now();
    stage.classList.add('playing');
    if (SUPER_SOUND) { audio.src = SUPER_SOUND; audio.currentTime = 0; audio.play().catch(function () {}); }
    armTimers(34000);
  }
  function playRandom() {
    var i;
    do { i = Math.floor(Math.random() * WEBPS.length); } while (WEBPS.length > 1 && i === last);
    last = i;
    img.src = WEBPS[i].split('?')[0] + '?t=' + Date.now();
    stage.classList.add('playing');
    if (SOUNDS[i]) { audio.src = SOUNDS[i]; audio.currentTime = 0; audio.play().catch(function () {}); }
    armTimers((DURATIONS[i] || 12) * 1000);
  }
  stage.addEventListener('click', playRandom);
  window.addEventListener('onEventReceived', function (ev) {
    var d = ev && ev.detail && ev.detail.listener;
    var amount = (ev && ev.detail && (ev.detail.amount || (ev.detail.event && ev.detail.event.amount))) || 0;
    if (SUPER_MIN > 0 && amount >= SUPER_MIN && d && d.indexOf('tip') === 0) { playSuper(); return; }
    if (d === 'tip-latest' || d === 'tip-recent' || d === 'follower-latest' ||
        d === 'subscriber-latest' || d === 'member-latest' || d === 'cheer-latest' ||
        (d && d.indexOf('tip') === 0)) playRandom();
  });
})();
