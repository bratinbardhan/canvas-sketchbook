window.SKETCHES = window.SKETCHES || {};

window.SKETCHES.phyllotaxis = function (canvas, ctx, setAnim) {
  ctx.fillStyle = "#f8f6f0";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  let n = 0;
  const c = 7;
  const golden = 137.5 * (Math.PI / 180);
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  function step() {
    for (let i = 0; i < 6; i++) {
      const a = n * golden;
      const r = c * Math.sqrt(n);
      const x = cx + r * Math.cos(a);
      const y = cy + r * Math.sin(a);
      ctx.fillStyle = `hsl(${(n * 0.4) % 90 + 95}, 35%, 40%)`;
      ctx.beginPath();
      ctx.arc(x, y, 2.8, 0, Math.PI * 2);
      ctx.fill();
      n++;
    }
    if (n < 900) setAnim(requestAnimationFrame(step));
  }
  step();
};
