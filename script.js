const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const sakura = [];

for (let i = 0; i < 40; i++) {
  sakura.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 4 + 2,
    speed: Math.random() * 1.5 + 0.5,
    drift: Math.random() * 1 - 0.5,
    rot: Math.random() * Math.PI
  });
}

function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);

  ctx.fillStyle = "#ffc7e8";
  ctx.beginPath();
  ctx.ellipse(0, 0, p.r, p.r * 1.8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const p of sakura) {
    drawPetal(p);

    p.y += p.speed;
    p.x += p.drift;
    p.rot += 0.02;

    if (p.y > canvas.height + 20) {
      p.y = -20;
      p.x = Math.random() * canvas.width;
    }

    if (p.x < -20) p.x = canvas.width + 20;
    if (p.x > canvas.width + 20) p.x = -20;
  }

  requestAnimationFrame(animate);
}

animate();