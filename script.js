/* ============================
   Script — Ucapan Ulang Tahun
   ============================ */

// ====== Starfield Particles ======
(function initStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  let mouse = { x: null, y: null };
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('touchmove', e => { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; });

  function create() {
    stars = [];
    for (let i = 0; i < 60; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.2 + 0.3,
        base: Math.random() * 0.4 + 0.1,
        speed: Math.random() * 0.8 + 0.3
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = Date.now() * 0.001;
    stars.forEach(s => {
      s.y -= s.speed * 0.5; // Drift upwards
      if (s.y < -10) s.y = canvas.height + 10;
      
      if (mouse.x !== null) {
        const dx = mouse.x - s.x;
        const dy = mouse.y - s.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          s.x += dx * 0.03;
          s.y += dy * 0.03;
        }
      }
      
      const opacity = s.base + Math.sin(t * s.speed) * 0.15;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240,240,240,${Math.max(0, opacity)})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  create();
  draw();
  window.addEventListener('resize', () => { resize(); create(); });
})();

// ====== Scroll & Reveal ======
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add(
        entry.target.classList.contains('section-hidden') ? 'section-visible' : 'visible'
      );
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.section-hidden, [data-anim]').forEach(el => observer.observe(el));

// ====== Start Experience ======
function startExperience() {
  document.getElementById('musicPlayer').classList.add('show');
  
  window.playRequested = true;
  if (window.ytReady && ytPlayer && ytPlayer.playVideo) {
    ytPlayer.playVideo();
  }
  
  // Ubah icon jadi pause (karena musik asumsikan berjalan)
  document.getElementById('playIcon').style.display = 'none';
  document.getElementById('pauseIcon').style.display = 'block';
  musicOpen = true;
  
  scrollToSection('envelope-section');
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// ====== Envelope ======
let envelopeOpened = false;
function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;
  const env = document.getElementById('envelope');
  const hint = document.getElementById('envHint');
  const cont = document.getElementById('envContinue');
  env.classList.add('opened');
  hint.style.opacity = '0';
  setTimeout(() => {
    cont.classList.add('show');
    startFloating();
  }, 1500);
}

// ====== Quiz ======
const quizData = [
  {
    q: 'kita pertama ketemu di mana?',
    opts: ['kampus', 'SMA', 'cafe', 'online'],
    ans: 1
  },
  {
    q: 'sudah berapa lama kita bersama?',
    opts: ['6 bulan', '1 tahun', '2 tahun', '3 tahun'],
    ans: 2
  },
  {
    q: 'lagu kita apa?',
    opts: ['Bernadya — Apa Mungkin', 'Hindia — Everything U Are', 'Tulus — Hati-Hati di Jalan', 'Fiersa Besari — Waktu Yang Salah'],
    ans: 1
  },
  {
    q: 'hal kecil apa yang aku suka dari kamu?',
    opts: ['senyumnya', 'perhatian ke hal-hal kecil', 'suaranya', 'caranya ketawa'],
    ans: 1
  },
  {
    q: 'warna favoritmu?',
    opts: ['pastel', 'monokrom', 'earth tone', 'biru'],
    ans: 1
  }
];

let currentQ = 0, score = 0;

function renderQuiz() {
  const qEl = document.getElementById('quizQuestion');
  const optEl = document.getElementById('quizOptions');
  const counterEl = document.getElementById('quizCounter');

  if (currentQ >= quizData.length) {
    showResult();
    return;
  }

  const q = quizData[currentQ];
  counterEl.textContent = `${currentQ + 1} / ${quizData.length}`;
  qEl.style.opacity = '0';
  optEl.innerHTML = '';

  setTimeout(() => {
    qEl.textContent = q.q;
    qEl.style.opacity = '1';

    q.opts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.textContent = opt;
      btn.onclick = () => selectAnswer(i, q.ans);
      optEl.appendChild(btn);
    });
  }, 300);
}

function selectAnswer(selected, correct) {
  const options = document.querySelectorAll('.quiz-option');
  options.forEach(o => o.classList.add('disabled'));
  
  if (selected === correct) {
    options[selected].classList.add('correct');
    score++;
  } else {
    options[selected].classList.add('wrong');
    options[correct].classList.add('correct');
  }

  setTimeout(() => {
    currentQ++;
    renderQuiz();
  }, 1200);
}

function showResult() {
  document.getElementById('quizContainer').style.display = 'none';
  const result = document.getElementById('quizResult');
  document.getElementById('quizScore').textContent = `${score} / ${quizData.length}`;

  let msg = '';
  if (score === 5) msg = 'kamu memang yang paling tau tentang aku';
  else if (score >= 3) msg = 'hampir sempurna, tapi masih ada yang perlu kamu tau';
  else msg = 'kayaknya kamu perlu lebih perhatiin aku ya';

  document.getElementById('quizMessage').textContent = msg;
  result.classList.add('show');
}

// Init quiz
renderQuiz();

// ====== Candle ======
let candleBlown = false;
function blowCandle() {
  if (candleBlown) return;
  candleBlown = true;

  document.getElementById('flameWrap').classList.add('out');
  document.getElementById('candleHint').style.opacity = '0';

  setTimeout(() => {
    document.getElementById('smoke').classList.add('show');
  }, 200);

  setTimeout(() => {
    document.getElementById('wishText').classList.add('show');
    launchConfetti();
  }, 800);
}

// ====== Confetti ======
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx = confettiCanvas.getContext('2d');
let confettiParts = [];
let confettiRunning = false;

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
resizeConfetti();
window.addEventListener('resize', resizeConfetti);

function launchConfetti() {
  confettiParts = [];
  for (let i = 0; i < 120; i++) {
    confettiParts.push({
      x: Math.random() * confettiCanvas.width,
      y: -10 - Math.random() * 200,
      w: Math.random() * 8 + 3,
      h: Math.random() * 4 + 2,
      dx: (Math.random() - 0.5) * 3,
      dy: Math.random() * 2.5 + 1.5,
      rot: Math.random() * 360,
      dr: (Math.random() - 0.5) * 8,
      color: ['#ffffff','#cccccc','#999999','#d4a574','#e8e8e8','#b0b0b0'][Math.floor(Math.random()*6)],
      life: 1
    });
  }
  if (!confettiRunning) {
    confettiRunning = true;
    animateConfetti();
  }
}

function animateConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  let alive = false;

  confettiParts.forEach(p => {
    if (p.life <= 0) return;
    alive = true;
    p.x += p.dx;
    p.y += p.dy;
    p.rot += p.dr;
    p.dy += 0.04;

    if (p.y > confettiCanvas.height + 20) {
      p.life = 0;
      return;
    }

    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot * Math.PI / 180);
    confettiCtx.globalAlpha = p.life;
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    confettiCtx.restore();
  });

  if (alive) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiRunning = false;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

// ====== Closing Confetti ======
const closingObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(launchConfetti, 600);
      closingObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

closingObserver.observe(document.getElementById('closing-section'));

// ====== Letter visibility ======
const letterCard = document.getElementById('letterCard');
const letterBody = document.getElementById('letterBody');
const fullLetterText = letterBody.textContent;
letterBody.textContent = '';
let letterTyped = false;

const letterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      if (!letterTyped) {
        letterTyped = true;
        let i = 0;
        function type() {
          if (i < fullLetterText.length) {
            letterBody.textContent += fullLetterText.charAt(i);
            i++;
            setTimeout(type, 35);
          }
        }
        setTimeout(type, 800);
      }
      
      letterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

letterObserver.observe(letterCard);

// ====== Music Player ======
const musicPlayer = document.getElementById('musicPlayer');
let musicOpen = false;
let ytPlayer;

// Load YouTube API dynamically
const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName('script')[0] || document.head;
if(firstScriptTag.parentNode) {
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
} else {
  firstScriptTag.appendChild(tag);
}

window.ytReady = false;
window.playRequested = false;

window.onYouTubeIframeAPIReady = function() {
  ytPlayer = new YT.Player('ytplayer', {
    height: '10',
    width: '10',
    videoId: 'n8A2Ar_FU5s', // Hindia - everything u are (lyrics)
    playerVars: {
      'autoplay': 0,
      'controls': 0,
      'showinfo': 0,
      'rel': 0
    },
    events: {
      'onReady': function(event) {
        window.ytReady = true;
        if (window.playRequested) {
          event.target.playVideo();
        }
      }
    }
  });
};

// ====== Floating Ornaments ======
function createFloatingOrnament() {
  const symbols = ['✦', '♡', '✧'];
  const ornament = document.createElement('div');
  ornament.classList.add('floating-ornament');
  ornament.innerText = symbols[Math.floor(Math.random() * symbols.length)];
  
  ornament.style.left = Math.random() * 100 + 'vw';
  const duration = Math.random() * 15 + 15;
  ornament.style.animationDuration = duration + 's';
  const size = Math.random() * 0.6 + 0.4;
  ornament.style.fontSize = size + 'rem';
  
  document.body.appendChild(ornament);
  
  setTimeout(() => { ornament.remove(); }, duration * 1000);
}

// Start spawning only after envelope is opened to keep intro clean
let floatingStarted = false;
function startFloating() {
  if(floatingStarted) return;
  floatingStarted = true;
  setInterval(createFloatingOrnament, 2500);
}

musicPlayer.addEventListener('click', () => {
  musicOpen = !musicOpen;
  
  if (musicOpen) {
    document.getElementById('playIcon').style.display = 'none';
    document.getElementById('pauseIcon').style.display = 'block';
    if (ytPlayer && ytPlayer.playVideo) ytPlayer.playVideo();
  } else {
    document.getElementById('playIcon').style.display = 'block';
    document.getElementById('pauseIcon').style.display = 'none';
    if (ytPlayer && ytPlayer.pauseVideo) ytPlayer.pauseVideo();
  }
});
