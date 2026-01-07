/* ================= SLIDES ================= */
let slides = document.querySelectorAll(".slide");
let current = 0;

function nextSlide() {
  slides[current].classList.remove("active");
  current++;
  slides[current].classList.add("active");
}

/* ================= BACKGROUND MUSIC ================= */
/* music.mp3 SAFE & UNCHANGED */
function startMusic() {
  const music = document.getElementById("bgMusic");
  music.volume = 0.3;
  music.play();
}

/* ================= CRACKER SOUND ================= */
/* cracker.mp3 – soft, slow, tap pe */
function playCrackerSound(volume = 0.25) {
  const sound = new Audio("cracker.mp3");
  sound.volume = volume;
  sound.play();
}

/* ================= BALLOONS ================= */
const balloonBox = document.getElementById("balloons");
const colors = ["#ff6f91", "#ff9671", "#ffc75f", "#d65db1"];

/* background balloons – hamesha chalte rahenge (NO sound) */
function createBalloon() {
  const b = document.createElement("div");
  b.className = "balloon";
  b.style.color = colors[Math.floor(Math.random() * colors.length)];
  b.style.left = Math.random() * 100 + "vw";
  b.style.top = window.innerHeight + "px";
  b.style.animationDuration = (8 + Math.random() * 6) + "s";
  balloonBox.appendChild(b);
  setTimeout(() => b.remove(), 15000);
}
setInterval(createBalloon, 2200);

/* ================= SPARKLES ================= */
function sparkle(x, y, count = 30) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement("div");
    s.style.position = "fixed";
    s.style.left = x + "px";
    s.style.top = y + "px";
    s.style.width = "6px";
    s.style.height = "6px";
    s.style.borderRadius = "50%";
    s.style.background = "gold";
    s.style.pointerEvents = "none";
    s.style.zIndex = 6;
    document.body.appendChild(s);

    const dx = Math.random() * 120 - 60;
    const dy = Math.random() * 120 - 60;

    s.animate(
      [
        { transform: "translate(0,0)", opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px)`, opacity: 0 }
      ],
      { duration: 800, easing: "ease-out" }
    );

    setTimeout(() => s.remove(), 800);
  }
}

/* ================= FIREWORKS ================= */
const fireCanvas = document.getElementById("fireworks");
const fx = fireCanvas.getContext("2d");
fireCanvas.width = innerWidth;
fireCanvas.height = innerHeight;

function firework(power = 40) {
  const x = Math.random() * fireCanvas.width;
  const y = Math.random() * fireCanvas.height / 2;
  let particles = [];

  for (let i = 0; i < power; i++) {
    particles.push({
      x, y,
      vx: Math.random() * 6 - 3,
      vy: Math.random() * 6 - 3,
      life: 60,
      color: `hsl(${Math.random() * 360},100%,70%)`
    });
  }

  function animate() {
    fx.clearRect(0, 0, fireCanvas.width, fireCanvas.height);
    particles.forEach((p, i) => {
      fx.fillStyle = p.color;
      fx.beginPath();
      fx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      fx.fill();
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      if (p.life <= 0) particles.splice(i, 1);
    });
    if (particles.length) requestAnimationFrame(animate);
  }
  animate();
}

/* ================= PHOTO SLIDES (1,2,3) ================= */
/* TAP PE: zyada balloons + sparkles + fireworks + SOFT sound */
function burstBalloons() {
  const photo = document.querySelector(".slide.active .big-photo");
  if (!photo) return;

  const rect = photo.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  /* LOTS of balloons */
  for (let i = 0; i < 45; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    b.style.color = colors[Math.floor(Math.random() * colors.length)];
    b.style.left = rect.left + Math.random() * rect.width + "px";
    b.style.top = window.innerHeight + "px";
    b.style.animationDuration = (4 + Math.random() * 3) + "s";
    balloonBox.appendChild(b);
    setTimeout(() => b.remove(), 10000);
  }

  sparkle(cx, cy, 35);
  firework(45);
  playCrackerSound(0.25);
}

/* ================= MESSAGE SLIDES ================= */
/* TAP PE: sirf SOFT sound */
function messageTap() {
  playCrackerSound(0.2);
}

/* ================= FINAL SLIDE ================= */
/* TAP PE: ULTRA balloons + fireworks + sparkles + sound */
function finalCelebration() {
  for (let i = 0; i < 90; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    b.style.color = colors[Math.floor(Math.random() * colors.length)];
    b.style.left = Math.random() * 100 + "vw";
    b.style.top = window.innerHeight + "px";
    b.style.animationDuration = (3 + Math.random() * 3) + "s";
    balloonBox.appendChild(b);
    setTimeout(() => b.remove(), 12000);
  }

  for (let i = 0; i < 6; i++) {
    setTimeout(() => firework(65), i * 400);
  }

  sparkle(innerWidth / 2, innerHeight / 3, 70);
  playCrackerSound(0.4);
}