// Shared painterly storybook illustration primitives used across all five scenes
// so both panels and every stage share one cohesive, crafted visual identity.

export const INK = '#211924';
export const INK_SOFT = 'rgba(33, 25, 36, 0.58)';

export function hasDiff(diffSet, id) {
  return Boolean(diffSet && diffSet.has(id));
}

export function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function fillStrokeRoundedRect(ctx, x, y, w, h, r, fill, stroke = INK, lineWidth = 2) {
  drawRoundedRect(ctx, x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke && lineWidth > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export function drawVerticalGradient(ctx, x, y, w, h, stops) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
}

export function drawRadialGlow(ctx, x, y, radius, innerColor, outerColor = 'rgba(0,0,0,0)') {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

export function drawWoodPlanks(ctx, x, y, w, h, baseColor, lineColor, plankHeight = 24) {
  ctx.save();
  ctx.fillStyle = baseColor;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 1.2;
  for (let py = y + plankHeight; py < y + h; py += plankHeight) {
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();
  }
  // Subtle wood grain streaks
  ctx.strokeStyle = 'rgba(255, 240, 215, 0.06)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 18; i++) {
    const gy = y + ((i * 37) % Math.max(10, h));
    const gx = x + ((i * 89) % Math.max(10, w - 60));
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + 34, gy + (i % 2 === 0 ? 3 : -3), gx + 68, gy);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawSoftShadow(ctx, x, y, rx, ry, alpha = 0.28) {
  ctx.save();
  ctx.fillStyle = `rgba(18, 12, 24, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawStar(ctx, cx, cy, spikes, outerR, innerR, fill, stroke = INK, lineWidth = 1.4) {
  let rot = -Math.PI / 2;
  const step = Math.PI / spikes;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const sx = cx + Math.cos(rot) * r;
    const sy = cy + Math.sin(rot) * r;
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
    rot += step;
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke && lineWidth > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export function drawGear(ctx, cx, cy, outerR, innerR, teeth, fill, stroke = INK) {
  ctx.save();
  ctx.beginPath();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.25;
    const a2 = a0 + step * 0.55;
    const a3 = a0 + step * 0.8;
    const p0x = cx + Math.cos(a0) * innerR;
    const p0y = cy + Math.sin(a0) * innerR;
    if (i === 0) ctx.moveTo(p0x, p0y);
    else ctx.lineTo(p0x, p0y);
    ctx.lineTo(cx + Math.cos(a1) * outerR, cy + Math.sin(a1) * outerR);
    ctx.lineTo(cx + Math.cos(a2) * outerR, cy + Math.sin(a2) * outerR);
    ctx.lineTo(cx + Math.cos(a3) * innerR, cy + Math.sin(a3) * innerR);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, innerR * 0.42, 0, Math.PI * 2);
  ctx.fillStyle = '#2d232f';
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function drawLeafCluster(ctx, cx, cy, count, radius, colors) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const lx = cx + Math.cos(angle) * radius * 0.65;
    const ly = cy + Math.sin(angle) * radius * 0.65;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 0.56, radius * 0.26, 0, 0, Math.PI * 2);
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

export function drawPaperGrain(ctx, width, height, alpha = 0.045) {
  ctx.save();
  ctx.fillStyle = `rgba(255, 245, 224, ${alpha})`;
  for (let i = 0; i < 140; i++) {
    const px = (i * 73 + 19) % width;
    const py = (i * 137 + 41) % height;
    ctx.fillRect(px, py, 2, 2);
  }
  // Subtle framing vignette inside each illustration panel
  const grad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.48,
    width * 0.34,
    width * 0.5,
    height * 0.5,
    width * 0.72,
  );
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(18, 12, 22, 0.26)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}

export function drawWarmSunbeam(ctx, x1, y1, x2, y2, widthTop, widthBottom, color) {
  ctx.save();
  const grad = ctx.createLinearGradient(x1, y1, x2, y2);
  grad.addColorStop(0, color);
  grad.addColorStop(1, 'rgba(255, 236, 175, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(x1 - widthTop / 2, y1);
  ctx.lineTo(x1 + widthTop / 2, y1);
  ctx.lineTo(x2 + widthBottom / 2, y2);
  ctx.lineTo(x2 - widthBottom / 2, y2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
