/* Replay + scrub helpers. The whole sequence is CSS; this only restarts it. */
(function () {
  var btn = document.querySelector('.replay');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var anims = document.getAnimations ? document.getAnimations() : [];
    if (!anims.length) { document.body.classList.remove('replay-all'); void document.body.offsetWidth; document.body.classList.add('replay-all'); return; }
    anims.forEach(function (a) { try { a.currentTime = 0; a.play(); } catch (e) {} });
  });
})();
