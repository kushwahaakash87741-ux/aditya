const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const toast = (message) => {
  const box = $('#toast');
  box.textContent = message;
  box.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => box.classList.remove('show'), 3200);
};

// Change these details to personalise the page.
const CONFIG = {
  name: 'Beautiful',
  songTitle: 'Our song',
  songArtist: 'A song chosen just for you'
};
$('#birthdayName').textContent = CONFIG.name;
$('#songTitle').textContent = CONFIG.songTitle;
$('#songArtist').textContent = CONFIG.songArtist;

// Tab navigation
function showPage(id) {
  const target = document.getElementById(id);
  if (!target) return;
  $$('.page').forEach(page => page.classList.toggle('active', page.id === id));
  $$('.nav-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.target === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
$$('.nav-tab').forEach(tab => tab.addEventListener('click', () => showPage(tab.dataset.target)));
$$('[data-go]').forEach(button => button.addEventListener('click', () => showPage(button.dataset.go)));

// Gentle floating hearts
const heartLayer = $('#hearts');
function createHeart() {
  if (document.hidden) return;
  const heart = document.createElement('span');
  heart.className = 'heart-particle';
  heart.textContent = Math.random() > .35 ? '♡' : '✦';
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${10 + Math.random() * 15}px`;
  heart.style.animationDuration = `${8 + Math.random() * 8}s`;
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 17000);
}
setInterval(createHeart, 950);

// Birthday wish
$('#wishBtn').addEventListener('click', () => {
  $('#wishResult').textContent = 'May your wishes find their way to you. ✨♡';
  for (let i = 0; i < 24; i++) {
    setTimeout(() => {
      const confetti = document.createElement('span');
      confetti.className = 'heart-particle';
      confetti.textContent = ['✦', '♡', '✧', '♥'][Math.floor(Math.random() * 4)];
      confetti.style.left = `${20 + Math.random() * 60}%`;
      confetti.style.fontSize = `${12 + Math.random() * 18}px`;
      confetti.style.animationDuration = `${3 + Math.random() * 3}s`;
      heartLayer.appendChild(confetti);
      setTimeout(() => confetti.remove(), 7000);
    }, i * 45);
  }
});

// Photo lightbox
const lightbox = $('#lightbox');
$$('.memory-card').forEach(card => {
  card.addEventListener('click', () => {
    const img = new Image();
    img.onload = () => {
      $('#lightboxImg').src = card.dataset.photo;
      $('#lightboxCaption').textContent = card.dataset.caption;
      lightbox.classList.add('show');
    };
    img.onerror = () => toast('Add your photo file in the images folder first.');
    img.src = card.dataset.photo;
  });
});
function closeLightbox() { lightbox.classList.remove('show'); }
$('#lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

// Music player
const audio = $('#audio');
const musicToggle = $('#musicToggle');
const musicLabel = $('#musicLabel');
const bigPlay = $('#bigPlay');
function renderPlayState() {
  const playing = !audio.paused;
  musicLabel.textContent = playing ? 'Pause our song' : 'Play our song';
  bigPlay.textContent = playing ? 'Ⅱ' : '▶';
  $('.album-art').classList.toggle('is-playing', playing);
}
async function toggleMusic() {
  if (audio.paused) {
    try {
      await audio.play();
      renderPlayState();
    } catch (error) {
      toast('Add music/song.mp3, then press play again.');
    }
  } else {
    audio.pause();
    renderPlayState();
  }
}
musicToggle.addEventListener('click', toggleMusic);
bigPlay.addEventListener('click', toggleMusic);
audio.addEventListener('play', renderPlayState);
audio.addEventListener('pause', renderPlayState);
audio.addEventListener('timeupdate', () => {
  const percent = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
  $('#trackProgress').style.width = `${percent}%`;
  $('#currentTime').textContent = formatTime(audio.currentTime);
});
audio.addEventListener('loadedmetadata', () => $('#duration').textContent = formatTime(audio.duration));
audio.addEventListener('error', () => {
  $('#songArtist').textContent = 'Add your own song as music/song.mp3';
});
function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

// Open letter
$('#openLetter').addEventListener('click', () => {
  const envelope = $('#envelope');
  const isOpen = envelope.classList.toggle('open');
  $('#openLetter').innerHTML = isOpen ? 'Close your letter <span>↻</span>' : 'Open your letter <span>♡</span>';
  if (isOpen) {
    setTimeout(() => envelope.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200);
  }
});

// Secret reveal
$('#secretBtn').addEventListener('click', () => {
  const reveal = $('#secretReveal');
  const isShown = reveal.classList.toggle('show');
  $('#secretBtn').innerHTML = isShown ? 'Hide my secret <span>♡</span>' : 'Unlock my secret <span>↗</span>';
  if (isShown) reveal.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
