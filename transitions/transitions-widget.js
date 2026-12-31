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
  'brand-emblem.webp'
];
var SOUNDS = ['', '', '', '', '', '']; // optional hosted mp3 URLs, same order
var DUR = 4.6; // longest clip is 5.0s (spider); hide timer adapts per clip

(function () {
  var stage = document.getElementById('packStage');
  var img = document.getElementById('packImg');
  if (!stage || !img) return;
  var audio = new Audio();
  var hideTimer = null, last = -1;
  var DURATIONS = [5.0, 4.6, 4.6, 4.6, 4.6, 4.6];

  function playRandom() {
    var i;
    do { i = Math.floor(Math.random() * WEBPS.length); } while (WEBPS.length > 1 && i === last);
    last = i;
    img.src = WEBPS[i].split('?')[0] + '?t=' + Date.now();
    stage.classList.add('playing');
    if (SOUNDS[i]) { audio.src = SOUNDS[i]; audio.currentTime = 0; audio.play().catch(function () {}); }
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { stage.classList.remove('playing'); }, (DURATIONS[i] || DUR) * 1000);
  }
  stage.addEventListener('click', playRandom);
  window.addEventListener('onEventReceived', function (ev) {
    var d = ev && ev.detail && ev.detail.listener;
    if (d === 'tip-latest' || d === 'tip-recent' || d === 'follower-latest' ||
        d === 'subscriber-latest' || d === 'member-latest' || d === 'cheer-latest' ||
        (d && d.indexOf('tip') === 0)) playRandom();
  });
})();
