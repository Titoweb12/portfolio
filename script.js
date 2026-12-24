/* Portfolio behaviour: rotating headline, and photo / video placeholders. */
(function () {
  'use strict';

  /* ---- 1. Rotating headline (three lines, one grid cell, so the height never jumps) ---- */
  var lines = [].slice.call(document.querySelectorAll('#headline .line'));
  var btn = document.getElementById('pauseBtn');
  var index = 0, paused = false, timer = null;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(n) {
    lines.forEach(function (line, k) {
      line.classList.toggle('on', k === n);
      line.setAttribute('aria-hidden', k === n ? 'false' : 'true');
    });
  }
  function start() {
    if (!timer && !paused && !reduce) {
      timer = setInterval(function () { index = (index + 1) % lines.length; show(index); }, 4500);
    }
  }
  function stop() { clearInterval(timer); timer = null; }

  if (reduce) {
    btn.hidden = true;                       /* no animation at all: the first line stays */
  } else {
    btn.addEventListener('click', function () {
      paused = !paused;
      btn.setAttribute('aria-pressed', paused);
      btn.textContent = paused ? 'Resume the headline' : 'Pause the headline';
      if (paused) { stop(); } else { start(); }
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) { stop(); } else { start(); } });
    start();
  }

  /* ---- 2. Photo and video slots: a placeholder shows until the file exists ---- */
  function markEmpty(el) { el.closest('.slot').classList.add('empty'); }
  function markFilled(el) { el.closest('.slot').classList.remove('empty'); }

  var photo = document.querySelector('#photoSlot img');
  function checkPhoto() { if (photo.complete && photo.naturalWidth === 0) { markEmpty(photo); } }
  photo.addEventListener('error', function () { markEmpty(photo); });
  window.addEventListener('load', checkPhoto);   /* the error may have fired before this script ran */
  checkPhoto();

  /* Optional video: the whole block stays hidden until assets/aws-deploy.mp4 can be played */
  var deploy = document.querySelector('#deploySlot video');
  if (deploy) {
    deploy.addEventListener('loadedmetadata', function () { markFilled(deploy); });
    deploy.addEventListener('error', function () { markEmpty(deploy); }, true);
  }
})();
