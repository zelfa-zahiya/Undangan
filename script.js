// OPEN INVITATION
document.getElementById('openInvitation').onclick = () => {
  document.getElementById('cover').style.display = 'none';
  const main = document.getElementById('mainContent');
  main.classList.remove('hidden');

  // Fade-in untuk semua box
  const elements = main.querySelectorAll('.box, .slider, .rsvp-box, .ucapan-list');
  elements.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('show');
    }, i * 150); // delay bertahap 150ms
  });

  // Mainkan musik
  const music = document.getElementById('bgMusic');
  music.volume = 0.3; // volume lembut
  music.play().catch(() => {
    console.log("Autoplay diblokir, tekan tombol play untuk musik.");
  });
};

// COUNTDOWN
const targetDate = new Date("2026-02-08T00:00:00").getTime();
setInterval(() => {
  const now = new Date().getTime();
  const diff = targetDate - now;

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById('days').innerText = d;
  document.getElementById('hours').innerText = h;
  document.getElementById('minutes').innerText = m;
  document.getElementById('seconds').innerText = s;
}, 1000);

// COPY DANA
function copyDana() {
  const text = document.getElementById('danaNumber').innerText;
  navigator.clipboard.writeText(text);
  alert("Nomor DANA berhasil disalin");
}

// RSVP + UCAPAN
document.getElementById('rsvpForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const nama = document.getElementById('rsvpNama').value;
  const ucapan = document.getElementById('rsvpUcapan').value;
  const kehadiran = document.querySelector('input[name="kehadiran"]:checked').value;

  const container = document.getElementById('ucapanContainer');

  const div = document.createElement('div');
  div.className = 'ucapan-item';
  div.innerHTML = `
    <strong>${nama}</strong>
    <small>${kehadiran}</small>
    <p>${ucapan}</p>
  `;

  container.prepend(div);
  div.classList.add('show'); // fade-in ucapan baru

  this.reset();
});

// SLIDER
const images = [
  'moment1.jpeg','moment2.jpeg','moment3.jpeg','moment4.jpeg','moment5.jpeg',
  'moment6.jpeg','moment7.jpeg','moment8.jpeg','moment9.jpeg','moment10.jpeg',
  'moment11.jpeg','moment12.jpeg','moment13.jpeg','moment14.jpeg','moment15.jpeg'
];
let index = 0;

function nextSlide() {
  index = (index + 1) % images.length;
  document.getElementById('slideImage').src = images[index];
}
function prevSlide() {
  index = (index - 1 + images.length) % images.length;
  document.getElementById('slideImage').src = images[index];
}

// SWIPE (HP)
const slider = document.getElementById('slideImage');
let startX = 0;
let endX = 0;

slider.addEventListener('touchstart', function(e) { startX = e.touches[0].clientX; });
slider.addEventListener('touchmove', function(e) { endX = e.touches[0].clientX; });
slider.addEventListener('touchend', function() {
  const diff = startX - endX;
  if (diff > 50) nextSlide();
  if (diff < -50) prevSlide();
});