// Simple star, moon, balloon background using canvas
function drawBackground(ctx) {
  // Draw stars
  for (let i = 0; i < 38; i++) {
    let x = Math.random() * ctx.canvas.width;
    let y = Math.random() * ctx.canvas.height;
    let size = Math.random() * 3 + 1;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, 2 * Math.PI);
    ctx.fillStyle = '#fff';
    ctx.globalAlpha = Math.random() * 0.7 + 0.3;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  // Draw moon
  ctx.save();
  ctx.beginPath();
  ctx.arc(110, 80, 50, 0.2 * Math.PI, 1.9 * Math.PI, false);
  ctx.fillStyle = '#fffdeb';
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(130, 80, 44, 0.2 * Math.PI, 1.9 * Math.PI, false);
  ctx.fillStyle = '#101a43';
  ctx.fill();
  ctx.restore();
  // Draw balloons
  drawBalloon(ctx, 690, 60, 60, "#fff");
  drawBalloon(ctx, 650, 30, 50, "#6ec3ff");
  drawBalloon(ctx, 790, 60, 55, "#ffd84c");
  drawBalloon(ctx, 670, 150, 45, "#ff85b3");
  drawBalloon(ctx, 800, 140, 40, "#ffedda");
  // Balloons strings
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(690, 120);
  ctx.lineTo(690, 200);
  ctx.moveTo(650, 80);
  ctx.lineTo(650, 200);
  ctx.moveTo(790, 115);
  ctx.lineTo(790, 210);
  ctx.moveTo(670, 195);
  ctx.lineTo(670, 250);
  ctx.moveTo(800, 180);
  ctx.lineTo(800, 260);
  ctx.stroke();
}

function drawBalloon(ctx, x, y, r, color) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.shadowColor = "#000";
  ctx.shadowBlur = 10;
  ctx.fill();
  ctx.restore();
}

// Tree animation state
let treeState = {
  roots: [],
  trunk: [],
  heartCenters: [],
  heartParticles: [],
  growProgress: 0,
  showTree: false
};

function animateTree(ctx) {
  // Tree base position (right side)
  let baseX = 580, baseY = 380;
  // Animate roots
  if (treeState.roots.length === 0) {
    for (let i = 0; i < 6; i++) {
      let angle = Math.PI / 2 + (Math.random() - 0.5) * 0.5;
      treeState.roots.push({x: baseX, y: baseY, angle: angle, len: 0});
    }
  }
  treeState.roots.forEach(root => {
    if (root.len < 40) root.len += 1.5;
    let rx = baseX + Math.cos(root.angle) * root.len;
    let ry = baseY + Math.sin(root.angle) * root.len;
    ctx.strokeStyle = "#deb887";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.lineTo(rx, ry);
    ctx.stroke();
  });
  // Animate trunk
  if (treeState.trunk.length === 0 && treeState.roots[0].len > 30) {
    for (let i = 0; i < 5; i++) {
      treeState.trunk.push({x: baseX, y: baseY, len: 0});
    }
  }
  treeState.trunk.forEach(trunk => {
    if (trunk.len < 60) trunk.len += 1.2;
    ctx.strokeStyle = "#e6b89e";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.lineTo(baseX, baseY - trunk.len);
    ctx.stroke();
  });
  // Heart shape
  if (treeState.trunk.length && treeState.trunk[0].len > 55) {
    treeState.showTree = true;
    if (treeState.heartParticles.length < 140) {
      for (let i = 0; i < 7; i++) {
        let t = Math.random() * Math.PI * 2;
        let r = 55 + Math.random() * 18;
        let x = baseX + Math.cos(t) * r + (Math.sin(t) * Math.abs(Math.sin(t)) * 23);
        let y = baseY - 60 + Math.sin(t) * r - Math.abs(Math.cos(t)) * 25;
        treeState.heartParticles.push({
          x: x, y: y, color: randomHeartColor(), size: Math.random()*8+7
        });
      }
    }
    treeState.heartParticles.forEach(part => {
      ctx.beginPath();
      ctx.arc(part.x, part.y, part.size, 0, 2 * Math.PI);
      ctx.fillStyle = part.color;
      ctx.globalAlpha = 0.92;
      ctx.fill();
      ctx.globalAlpha = 1;
    });
  }
}

function randomHeartColor() {
  let colors = ['#ff85b3', '#ffd84c', '#ffedda', '#ff6e6e', '#ffb6b6', '#f7cbd2', '#ffaeae'];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Animation and interaction logic
const heartBtn = document.getElementById('heart-btn');
const notesDiv = document.getElementById('notes');
const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

drawBackground(ctx);

let step = 0;

heartBtn.onclick = () => {
  if (step !== 0) return;
  // Fade out the heart button
  heartBtn.classList.add('fade-out');
  setTimeout(() => {
    heartBtn.style.display = 'none';
    step = 1;
    startTreeAnimation();
  }, 700);
};

function startTreeAnimation() {
  let frame = 0;
  let treeAnim = setInterval(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBackground(ctx);
    animateTree(ctx);
    frame++;
    if (treeState.showTree && treeState.heartParticles.length > 120) {
      clearInterval(treeAnim);
      setTimeout(showNotes, 900);
    }
  }, 30);
}

function showNotes() {
  // Note 1
  notesDiv.innerHTML = `<div class="note">THE WORLD JUST GOT LUCKIER SINCE<br>Days <span style="font-size:26px;color:#ff85b3;">4748</span></div>`;
  // After 1.6s, show note 2 above
  setTimeout(() => {
    notesDiv.innerHTML += `<div class="note" style="margin-top:-8px;background:#fffde9;">
    <b>Happy Birthday, ''MOHUA!'' 🎉</b><br>
    Aajke pura din tumi shine korba, kintu amar din ta toh ar complete hoy ni karon tumi amar kache na 😌💖.<br>
    Hope tumi ajke amon shundor hasba, jemon amar mon roj tumi dekhe happy hoy 💫.<br>
    Wanna make this day even more special… maybe with a lil surprise from me? 😉
    </div>`;
  }, 1600);
}