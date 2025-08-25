// ===== UTIL =====
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];

// Year in footer
$('#year').textContent = new Date().getFullYear();

// Smooth back-to-top button
const topBtn = $('#backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) topBtn.classList.add('show');
  else topBtn.classList.remove('show');
});
topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== MUSIC TOGGLE =====
const music = $('#bgm');
const musicToggle = $('#musicToggle');
let musicOn = false;
musicToggle.addEventListener('click', async () => {
  try {
    if (!musicOn) {
      await music.play();
      musicOn = true;
      musicToggle.textContent = '🔊';
    } else {
      music.pause();
      music.currentTime = 0;
      musicOn = false;
      musicToggle.textContent = '🎵';
    }
  } catch (e) {
    alert('Add an MP3 named "music.mp3" next to your files, then try again.');
  }
});

// ===== SURPRISE MODAL =====
const wishes = [
  "You make the world softer and brighter'Disha 💖",
  "Wishing you to acheive whatever you want,Disha.",
  "Keep shining, Disha👑",
  "Your kindness changes everything,Disha 🌷",
  "Cutieeeeeee",
  "You + today = perfection 🎂"
];

const modal = $('#wishModal');
const wishText = $('#wishText');
$('#surpriseBtn').addEventListener('click', () => { showWish(); openModal(); });
$('#moreWish').addEventListener('click', showWish);
$('#closeModal').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

function showWish() {
  const pick = wishes[Math.floor(Math.random() * wishes.length)];
  wishText.textContent = pick;
}
function openModal(){ modal.classList.add('show'); modal.setAttribute('aria-hidden','false'); }
function closeModal(){ modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); }

// ===== COUNTDOWN =====
(function setupCountdown(){
  const section = document.querySelector('#countdown');
  const targetStr = section.dataset.target; 
  const target = new Date(targetStr + 'T00:00:00');
  const out = { days: $('#days'), hours: $('#hours'), minutes: $('#minutes'), seconds: $('#seconds') };
  const msg = $('#countdownMsg');

  function tick(){
    const now = new Date();
    const diff = target - now;
    if (diff <= 0){
      out.days.textContent = '00'; out.hours.textContent = '00';
      out.minutes.textContent = '00'; out.seconds.textContent = '00';
      msg.textContent = "It’s here — Happy Birthday, Disha! 🎉";
      triggerFinaleFireworks();
      return;
    }
    const s = Math.floor(diff/1000);
    const d = Math.floor(s/86400);
    const h = Math.floor((s%86400)/3600);
    const m = Math.floor((s%3600)/60);
    const sec = s%60;
    out.days.textContent = String(d).padStart(2,'0');
    out.hours.textContent = String(h).padStart(2,'0');
    out.minutes.textContent = String(m).padStart(2,'0');
    out.seconds.textContent = String(sec).padStart(2,'0');
    requestAnimationFrame(() => setTimeout(tick, 250));
  }
  tick();
})();

// ===== CAROUSEL =====
(function setupCarousel(){
  const track = $('.caro-track');
  const btnL = $('.caro-btn.left');
  const btnR = $('.caro-btn.right');
  const dotsWrap = $('.caro-dots');
  const cards = $$('.caro-track .card');

  // dots
  cards.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    dotsWrap.appendChild(d);
  });
  const dots = $$('.caro-dots .dot');

  let index = 0;
  function update(){
    const card = cards[0];
    const cardWidth = card.getBoundingClientRect().width + 12;
    track.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    dots.forEach((d,i)=> d.classList.toggle('active', i===index));
  }
  btnL.addEventListener('click', () => { index = Math.max(0, index - 1); update(); });
  btnR.addEventListener('click', () => { index = Math.min(cards.length - 1, index + 1); update(); });

  // drag to scroll
  let isDown = false, startX = 0, sL = 0;
  track.addEventListener('mousedown',(e)=>{isDown=true; startX=e.pageX - track.offsetLeft; sL=track.scrollLeft; track.classList.add('grab');});
  window.addEventListener('mouseup',()=>{isDown=false; track.classList.remove('grab');});
  track.addEventListener('mousemove',(e)=>{ if(!isDown) return; e.preventDefault(); const x = e.pageX - track.offsetLeft; const walk = (x - startX)*1.2; track.scrollLeft = sL - walk; });
})();

// ===== CONFETTI =====
const confettiCanvas = document.getElementById('confettiCanvas');
const confettiCtx = confettiCanvas.getContext('2d');
function resizeConfetti(){ confettiCanvas.width = confettiCanvas.clientWidth; confettiCanvas.height = confettiCanvas.clientHeight; }
resizeConfetti(); window.addEventListener('resize', resizeConfetti);

let confettiParticles = [];
function shootConfetti(n=180){
  for(let i=0;i<n;i++){
    confettiParticles.push({
      x: Math.random()*confettiCanvas.width,
      y: confettiCanvas.height + Math.random()*40,
      vx: (Math.random()-0.5)*2,
      vy: -Math.random()*5 - 3,
      rot: Math.random()*Math.PI,
      size: Math.random()*6 + 4,
      color: `hsl(${Math.random()*360},90%,60%)`,
      life: Math.random()*140 + 80
    });
  }
}
function confettiLoop(){
  confettiCtx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
  confettiParticles.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy; p.vy+=0.06; p.rot+=0.1; p.life--;
    confettiCtx.save();
    confettiCtx.translate(p.x,p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
    confettiCtx.restore();
  });
  confettiParticles = confettiParticles.filter(p=>p.life>0 && p.y<confettiCanvas.height+40);
  requestAnimationFrame(confettiLoop);
}
confettiLoop();

// Infinite confetti on click
$('#confettiBtn').addEventListener('click', ()=>{
  setInterval(()=> shootConfetti(120), 800); 
});

// ===== QUOTES BAR =====
(function setupQuotes(){
  const quotes = [
    "Happy Birthday, Disha 🎉",
    "Shine Bright ✨",
    "You’re amazing 💜",
    "Smiles, cake, and confetti 🎂",
    "Make a wish 🌟",
    "Celebrate the moment 🎊"
  ];
  const track = $('.quotes-track');
  track.innerHTML = (' ' + quotes.join('  •  ') + '  •  ').repeat(4);
})();

// ===== SPARKLES =====
const sparkCanvas = document.getElementById('sparkCanvas');
const sctx = sparkCanvas.getContext('2d', { alpha: true });
let W, H, particles = [];
function sResize(){ W = sparkCanvas.width = sparkCanvas.offsetWidth; H = sparkCanvas.height = sparkCanvas.offsetHeight; }
window.addEventListener('resize', sResize); sResize();

function makeParticle(){
  return {
    x: Math.random()*W,
    y: Math.random()*H*0.5 + H*0.25,
    vx: (Math.random()-0.5)*2,
    vy: -Math.random()*2 - 1,
    life: Math.random()*80 + 60,
    color: `hsl(${Math.random()*360},90%,60%)`,
    size: Math.random()*2 + 1
  };
}
function burst(n=120){ for(let i=0;i<n;i++) particles.push(makeParticle()); }
function loop(){
  sctx.clearRect(0,0,W,H);
  particles.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy; p.vy+=0.02; p.life--;
    sctx.beginPath(); sctx.arc(p.x,p.y,p.size,0,Math.PI*2);
    sctx.fillStyle=p.color; sctx.fill();
  });
  particles = particles.filter(p=>p.life>0 && p.y<H+20 && p.x>-20 && p.x<W+20);
  requestAnimationFrame(loop);
}
loop();
burst(180);

$('#replayBtn').addEventListener('click', ()=>{ burst(260); triggerFinaleFireworks(); });

function triggerFinaleFireworks(){
  for(let i=0;i<6;i++) setTimeout(()=> burst(200), i*350);
}
