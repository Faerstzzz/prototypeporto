/* ==========================================================
   1. ELEMENT REFERENCES
   ========================================================== */
const progress = document.getElementById('progress');
const toTop = document.getElementById('toTop');
const vinyl = document.getElementById('vinyl');
const player = document.getElementById('spotifyPlayer');
const note = document.getElementById('vinylNote');
const tag = document.getElementById('nameTag');


/* ==========================================================
   2. SCROLL PROGRESS & BACK-TO-TOP BUTTON
   ========================================================== */
function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;

  progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  toTop.classList.toggle('show', scrollY > 500);
}

addEventListener('scroll', updateScroll, { passive: true });
updateScroll();

toTop.addEventListener('click', () => {
  scrollTo({ top: 0, behavior: 'smooth' });
});


/* ==========================================================
   3. REVEAL ON SCROLL
   ========================================================== */
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: .12 }
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


/* ==========================================================
   4. CHAPTER NAVIGATION (TOC & TOPBAR LINKS)
   ========================================================== */
document.querySelectorAll('.toc-grid a, .topbar nav a').forEach(a => {
  a.addEventListener('click', () => {
    const target = document.querySelector(a.getAttribute('href'));

    if (target) {
      target.classList.add('chapter-arrive');
      setTimeout(() => target.classList.remove('chapter-arrive'), 900);
    }
  });
});


/* ==========================================================
   5. VINYL & SPOTIFY PLAYER
   Klik piringan hitam untuk membuka embed Spotify resmi.
   ========================================================== */
const SPOTIFY_URL = 'https://open.spotify.com/embed/track/71XJNtOdwmL1UWOQQvsKoH?utm_source=generator&theme=0';

let playerOpen = false;

vinyl.addEventListener('click', () => {
  playerOpen = !playerOpen;

  vinyl.classList.toggle('playing', playerOpen);
  player.classList.toggle('visible', playerOpen);

  if (playerOpen) {
    player.src = SPOTIFY_URL;
    note.innerHTML = 'NOW PLAYING<br>ALWAYS — DANIEL CAESAR<br>USE THE PLAYER CONTROLS';
  } else {
    player.src = '';
    note.innerHTML = 'CLICK THE RECORD<br>TO LISTEN TO<br>ALWAYS — DANIEL CAESAR';
  }
});


/* ==========================================================
   6. DRAGGABLE NAME TAG
   Drag dengan resistensi elastis (makin jauh makin berat)
   dan efek spring-back saat dilepas.
   ========================================================== */
let dragging = false;
let startX = 0;
let startY = 0;
let dx = 0;
let dy = 0;

tag.addEventListener('pointerdown', e => {
  dragging = true;
  startX = e.clientX - dx;
  startY = e.clientY - dy;

  tag.setPointerCapture(e.pointerId);
  tag.style.transition = 'none';
});

tag.addEventListener('pointermove', e => {
  if (!dragging) return;

  const rawX = e.clientX - startX;
  const rawY = e.clientY - startY;
  const dist = Math.hypot(rawX, rawY);
  const resistance = 1 / (1 + dist / 360);
  const stretch = Math.min(dist / 28, 13);

  dx = rawX * resistance;
  dy = rawY * resistance;

  tag.style.transform =
    `translate3d(${dx}px, ${dy}px, 0) ` +
    `rotate(${rawX * .035 - 5}deg) ` +
    `scale(${1 + stretch / 180}, ${1 - stretch / 240})`;
});

function releaseTag() {
  if (!dragging) return;

  dragging = false;
  dx = 0;
  dy = 0;

  tag.style.transition = 'transform 650ms cubic-bezier(.18, .9, .25, 1.35)';
  tag.style.transform = 'translate3d(0, 0, 0) rotate(-5deg) scale(1)';
}

tag.addEventListener('pointerup', releaseTag);
tag.addEventListener('pointercancel', releaseTag);