
(function () {
  const btn = document.getElementById('comingBtn');
  const root = document.getElementById('confettiRoot');

  const PIECES = 40;

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function makePiece() {
    const el = document.createElement('div');
    el.className = 'confetti';

    el.style.left = rand(0, 100) + 'vw';
    el.style.background = `hsl(${rand(0,360)}, 100%, 60%)`;
    el.style.animationDuration = rand(2, 5) + 's';
    el.style.setProperty('--sway', rand(-20,20) + 'vw');

    return el;
  }

  function burst() {
    for (let i = 0; i < PIECES; i++) {
      const p = makePiece();
      root.appendChild(p);
      setTimeout(() => p.remove(), 2000);
    }
  }

  btn.addEventListener('click', () => {
    burst();
    setTimeout(burst, 120);
  });

})();
