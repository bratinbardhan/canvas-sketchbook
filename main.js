const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
const select = document.getElementById("sketchSelect");
const saveBtn = document.getElementById("savePng");

let animId = null;
const setAnim = (id) => { animId = id; };

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", () => { resize(); startSketch(select.value); });
resize();

function runSpirograph() {
  ctx.fillStyle = "#f8f6f0";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  let t = 0;
  const R = 150, r = 52, d = 88;
  const cx = canvas.width / 2, cy = canvas.height / 2;
  ctx.strokeStyle = "rgba(44, 110, 73, 0.55)";
  ctx.lineWidth = 1.2;

  function step() {
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const x = cx + (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t);
      const y = cy + (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      t += 0.025;
    }
    ctx.stroke();
    if (t < Math.PI * 36) animId = requestAnimationFrame(step);
  }
  step();
}

function startSketch(name) {
  if (animId) cancelAnimationFrame(animId);
  if (window.SKETCHES && window.SKETCHES[name]) {
    window.SKETCHES[name](canvas, ctx, setAnim);
  } else {
    runSpirograph();
  }
}

saveBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = `${select.value}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
});

select.addEventListener("change", () => startSketch(select.value));
startSketch(select.value);
