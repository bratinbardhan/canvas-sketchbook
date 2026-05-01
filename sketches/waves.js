window.SKETCHES = window.SKETCHES || {};

window.SKETCHES.waves = function (canvas, ctx, setAnim) {
  let phase = 0;
  const colors = ["#2c6e49", "#52796f", "#84a98c", "#bc6c25"];

  function frame() {
    ctx.fillStyle = "#f8f6f0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    colors.forEach((col, idx) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const baseY = canvas.height * 0.5 + (idx - 1.5) * 28;
      for (let x = 0; x <= canvas.width; x += 6) {
        const y = baseY + Math.sin(x * 0.008 + phase + idx * 0.8) * (24 + idx * 7);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    phase += 0.02;
    setAnim(requestAnimationFrame(frame));
  }
  frame();
};
