const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Build gear outlines from data attributes
$$('.gear').forEach(g => {
  const { x, y, r, t } = g.dataset, pts = [];
  for (let i = 0; i < t * 4; i++) {
    const a = i / (t * 4) * Math.PI * 2, d = i % 4 < 2 ? +r : r * 0.88;
    pts.push(`${+x + Math.cos(a) * d},${+y + Math.sin(a) * d}`);
  }
  const hole = r * 0.3;
  g.setAttribute('d', `M${pts.join('L')}Z M${+x + hole},${y} a${hole},${hole} 0 1,0 ${-2 * hole},0 a${hole},${hole} 0 1,0 ${2 * hole},0`);
});

// Sound: generated with Web Audio, off until the user turns it on
let audio, master, soundOn = false;
function beep(freq = 660, len = 0.08) {
  if (!soundOn) return;
  const o = audio.createOscillator(), g = audio.createGain();
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.15, audio.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + len);
  o.connect(g).connect(audio.destination);
  o.start(); o.stop(audio.currentTime + len);
}
$('#sound').onclick = e => {
  if (!audio) {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    master = audio.createGain();
    master.connect(audio.destination);
    [55, 82.5].forEach(f => { const o = audio.createOscillator(); o.frequency.value = f; o.connect(master); o.start(); });
  }
  audio.resume();
  soundOn = !soundOn;
  master.gain.value = soundOn ? 0.05 : 0;
  e.target.textContent = 'Sound: ' + (soundOn ? 'on' : 'off');
  e.target.setAttribute('aria-pressed', soundOn);
  beep();
};

// Boot sequence
const lines = ['INITIALIZING SYSTEM...', 'LOADING FRIENDSHIP DATABASE...', 'CALIBRATING NEW YEAR PROTOCOL...', 'TARGET IDENTIFIED: ABU LAIC'];
let timers = [];
function ready() {
  timers.forEach(clearTimeout);
  $('#load').hidden = $('#skip').hidden = true;
  $('#ready').hidden = false;
  $('#start').focus();
}
function boot() {
  timers.forEach(clearTimeout);
  document.body.classList.add('locked');
  $('#boot').classList.remove('done');
  $('#load').hidden = $('#skip').hidden = false;
  $('#ready').hidden = true;
  $('#log').innerHTML = ''; $('#fill').style.width = '0';
  if (calm) return ready();
  timers = lines.map((text, i) => setTimeout(() => {
    $('#log').insertAdjacentHTML('beforeend', `<li>${text}</li>`);
    $('#fill').style.width = (i + 1) * 25 + '%';
    beep(440 + i * 110);
  }, i * 800 + 200));
  timers.push(setTimeout(ready, 3600));
}
$('#skip').onclick = ready;
$('#start').onclick = () => {
  beep(880, 0.2);
  $('#boot').classList.add('done');
  document.body.classList.remove('locked');
};
$('#replay').onclick = () => {
  scrollTo({ top: 0, behavior: 'instant' });
  $$('.line li').forEach(li => { li.classList.remove('open'); li.firstElementChild.setAttribute('aria-expanded', false); });
  $('.reveal').classList.remove('show');
  boot();
};

// Timeline
$$('.line button').forEach(b => b.onclick = () => {
  b.setAttribute('aria-expanded', b.parentElement.classList.toggle('open'));
  beep();
});

// Active nav link and 2027 reveal
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  $$('nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -45% 0px' });
$$('section').forEach(s => spy.observe(s));
new IntersectionObserver(([e]) => {
  if (e.isIntersecting && !e.target.classList.contains('show')) {
    e.target.classList.add('show');
    beep(520, 0.6);
    [0, 500, 1000].forEach(d => setTimeout(burst, d));
  }
}, { threshold: 0.4 }).observe($('.reveal'));

// Particles and fireworks on one canvas
const canvas = $('#fx'), ctx = canvas.getContext('2d');
let w, h, sparks = [];
const size = () => { w = canvas.width = innerWidth; h = canvas.height = innerHeight; };
addEventListener('resize', size); size();
const count = w < 700 || navigator.hardwareConcurrency <= 4 ? 25 : 60;
const dust = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, v: 0.15 + Math.random() * 0.4 }));
function burst() {
  if (calm) return;
  const x = w * (0.15 + Math.random() * 0.7), y = h * (0.15 + Math.random() * 0.4);
  for (let i = 0; i < (w < 700 ? 35 : 70); i++) {
    const a = Math.random() * 6.28, s = 1 + Math.random() * 3.5;
    sparks.push({ x, y, dx: Math.cos(a) * s, dy: Math.sin(a) * s, life: 1, c: i % 2 ? '#C8A75E' : '#E68A35' });
  }
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.globalAlpha = 0.35; ctx.fillStyle = '#C8A75E';
  dust.forEach(p => { p.y = (p.y - p.v + h) % h; ctx.fillRect(p.x, p.y, 2, 2); });
  sparks = sparks.filter(p => p.life > 0);
  sparks.forEach(p => {
    p.x += p.dx; p.y += p.dy; p.dy += 0.035; p.life -= 0.012;
    ctx.globalAlpha = Math.max(p.life, 0); ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 3, 3);
  });
  requestAnimationFrame(draw);
}
if (!calm) draw();
boot();
