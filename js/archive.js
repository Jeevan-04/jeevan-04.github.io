/**
 * Archival Visual Design System Engine
 * Antigravity & Jeevan Naidu © 2023
 */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize paper visual noise overlay
  createPaperNoise();

  // Inject Hindu Calendar date
  const calendar = getHinduCalendarString();
  document.querySelectorAll('.hindu-calendar-sa').forEach(el => el.textContent = calendar.sa);
  document.querySelectorAll('.hindu-calendar-en').forEach(el => el.textContent = calendar.en);

  // Initialize geometric motifs
  initializePaperMotifs();

  // Initialize lazy iframes for optimized page load
  initializeLazyIframes();
});

/**
 * Lazy loads preview iframes only when scrolled near the viewport.
 * Drastically improves initial page load speed, reducing load time from >3.5s to <1s.
 */
function initializeLazyIframes() {
  const iframes = document.querySelectorAll('iframe[data-src]');
  if (!iframes.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const iframe = entry.target;
          const parentFrame = iframe.closest('.pc-frame');
          if (parentFrame) parentFrame.classList.add('is-loading');
          
          iframe.src = iframe.getAttribute('data-src');
          iframe.removeAttribute('data-src');
          
          iframe.addEventListener('load', () => {
            if (parentFrame) {
              parentFrame.classList.remove('is-loading');
              parentFrame.classList.add('is-loaded');
            }
          }, { once: true });

          obs.unobserve(iframe);
        }
      });
    }, { rootMargin: '300px 0px' });

    iframes.forEach(iframe => observer.observe(iframe));
  } else {
    iframes.forEach(iframe => {
      iframe.src = iframe.getAttribute('data-src');
      iframe.removeAttribute('data-src');
    });
  }
}


/**
 * Generates a fine-grain organic paper texture canvas overlay.
 */
function createPaperNoise() {
  const canvas = document.createElement('canvas');
  canvas.className = 'paper-overlay';
  canvas.width = 128;
  canvas.height = 128;

  const ctx = canvas.getContext('2d');
  const imgData = ctx.createImageData(128, 128);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 11;
    data[i] = 120 + noise;     // R
    data[i + 1] = 120 + noise;   // G
    data[i + 2] = 120 + noise;   // B
    data[i + 3] = 15;            // alpha (very subtle noise)
  }

  ctx.putImageData(imgData, 0, 0);

  const overlay = document.createElement('div');
  overlay.className = 'paper-overlay';
  overlay.style.backgroundImage = `url(${canvas.toDataURL()})`;
  overlay.style.backgroundRepeat = 'repeat';

  document.body.appendChild(overlay);
}

/**
 * Find canvas elements with data-motif properties and trigger procedural rendering.
 */
function initializePaperMotifs() {
  const canvases = document.querySelectorAll('canvas[data-motif]');
  canvases.forEach(canvas => {
    const motif = canvas.getAttribute('data-motif');
    if (motif === 'kolam') {
      drawProceduralKolam(canvas);
    } else if (motif === 'yantra') {
      drawProceduralYantra(canvas);
    } else if (motif === 'kolam-sig') {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            drawSignatureKolam(canvas);
            observer.unobserve(canvas);
          }
        });
      }, { threshold: 0.15 });
      observer.observe(canvas);
    }
  });
}

/**
 * Draws a classic loop-based Kolam (Kambi/Sikku Kolam) procedurally on a canvas.
 * Animates the drawing stroke slowly to mimic hand drawing.
 */
function drawProceduralKolam(canvas) {
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;

  ctx.clearRect(0, 0, width, height);

  const dotColor = '#8E8278';
  const lineColor = '#3C4F76';

  const cols = 5;
  const rows = 5;
  const spacing = Math.min(width, height) / (cols + 1);
  const startX = (width - spacing * (cols - 1)) / 2;
  const startY = (height - spacing * (rows - 1)) / 2;

  const dots = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dots.push({ x: startX + c * spacing, y: startY + r * spacing });
    }
  }

  // Draw dot grid
  ctx.fillStyle = dotColor;
  dots.forEach(dot => {
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, 2, 0, Math.PI * 2);
    ctx.fill();
  });

  const cx = width / 2;
  const cy = height / 2;

  // Outer looping path
  const paths = [
    [
      { x: cx, y: cy - spacing * 2.2 },
      { x: cx + spacing * 1.2, y: cy - spacing * 1.2, cx1: cx + spacing * 0.8, cy1: cy - spacing * 2.2, cx2: cx + spacing * 1.2, cy2: cy - spacing * 1.8 },
      { x: cx + spacing * 2.2, y: cy, cx1: cx + spacing * 1.2, cy1: cy - spacing * 0.8, cx2: cx + spacing * 2.2, cy2: cy - spacing * 0.4 },
      { x: cx + spacing * 1.2, y: cy + spacing * 1.2, cx1: cx + spacing * 2.2, cy1: cy + spacing * 0.4, cx2: cx + spacing * 1.2, cy2: cy + spacing * 0.8 },
      { x: cx, y: cy + spacing * 2.2, cx1: cx + spacing * 1.2, cy1: cy + spacing * 1.8, cx2: cx + spacing * 0.8, cy2: cy + spacing * 2.2 },
      { x: cx - spacing * 1.2, y: cy + spacing * 1.2, cx1: cx - spacing * 0.8, cy1: cy + spacing * 2.2, cx2: cx - spacing * 1.2, cy2: cy + spacing * 1.8 },
      { x: cx - spacing * 2.2, y: cy, cx1: cx - spacing * 1.2, cy1: cy + spacing * 0.8, cx2: cx - spacing * 2.2, cy2: cy + spacing * 0.4 },
      { x: cx - spacing * 1.2, y: cy - spacing * 1.2, cx1: cx - spacing * 2.2, cy1: cy - spacing * 0.4, cx2: cx - spacing * 1.2, cy2: cy - spacing * 0.8 },
      { x: cx, y: cy - spacing * 2.2, cx1: cx - spacing * 1.2, cy1: cy - spacing * 1.8, cx2: cx - spacing * 0.8, cy2: cy - spacing * 2.2 }
    ],
    [
      { x: cx, y: cy - spacing * 0.8 },
      { x: cx + spacing * 0.8, y: cy, cx1: cx + spacing * 0.5, cy1: cy - spacing * 0.8, cx2: cx + spacing * 0.8, cy2: cy - spacing * 0.4 },
      { x: cx, y: cy + spacing * 0.8, cx1: cx + spacing * 0.8, cy1: cy + spacing * 0.4, cx2: cx + spacing * 0.5, cy2: cy + spacing * 0.8 },
      { x: cx - spacing * 0.8, y: cy, cx1: cx - spacing * 0.5, cy1: cy + spacing * 0.8, cx2: cx - spacing * 0.8, cy2: cy + spacing * 0.4 },
      { x: cx, y: cy - spacing * 0.8, cx1: cx - spacing * 0.8, cy1: cy - spacing * 0.4, cx2: cx - spacing * 0.5, cy2: cy - spacing * 0.8 }
    ]
  ];

  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  let currentPathIndex = 0;
  let currentSegmentIndex = 0;
  let t = 0;

  function animate() {
    if (currentPathIndex >= paths.length) return;

    const path = paths[currentPathIndex];
    const prevNode = path[currentSegmentIndex];
    const nextNode = path[currentSegmentIndex + 1];

    if (!nextNode) {
      currentPathIndex++;
      currentSegmentIndex = 0;
      t = 0;
      requestAnimationFrame(animate);
      return;
    }

    const startX = prevNode.x;
    const startY = prevNode.y;
    const endX = nextNode.x;
    const endY = nextNode.y;
    const cp1x = nextNode.cx1 !== undefined ? nextNode.cx1 : startX;
    const cp1y = nextNode.cy1 !== undefined ? nextNode.cy1 : startY;
    const cp2x = nextNode.cx2 !== undefined ? nextNode.cx2 : endX;
    const cp2y = nextNode.cy2 !== undefined ? nextNode.cy2 : endY;

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    if (t >= 1) {
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
      ctx.stroke();
      currentSegmentIndex++;
      t = 0;
    } else {
      const pt = getBezierPoint(t, startX, startY, cp1x, cp1y, cp2x, cp2y, endX, endY);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      t += 0.05; // speed of drawing
    }
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

/**
 * Calculates cubic bezier interpolation coordinates.
 */
function getBezierPoint(t, x0, y0, x1, y1, x2, y2, x3, y3) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  const x = uuu * x0 + 3 * uu * t * x1 + 3 * u * tt * x2 + ttt * x3;
  const y = uuu * y0 + 3 * uu * t * y1 + 3 * u * tt * y2 + ttt * y3;
  return { x, y };
}

/**
 * Draws a mathematical Yantra layout procedurally on a canvas.
 * Renders concentric circles, overlapping triangles, and bhupura stepped shrine gates.
 */
function drawProceduralYantra(canvas) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;

  // Solid, dark, rich color definitions
  const ink = '#1A1816';        // Carbon black
  const copper = '#B85D43';     // Terracotta copper
  const sandstone = '#70655B';  // Solid dark sandstone

  // List of geometry steps to execute
  const steps = [
    // 1. Draw outer bhupura square with stepped gates
    { type: 'square-gate', r: Math.min(w, h) * 0.38, color: ink, speed: 2 },
    // 2. Draw outer circle
    { type: 'circle', r: Math.min(w, h) * 0.28, color: sandstone, speed: 1.5 },
    // 3. Draw 16 outward pointy petals (perfectly inside main square)
    { type: 'petals', count: 16, r: Math.min(w, h) * 0.28, color: sandstone, speed: 1.2 },
    // 4. Draw inner circle
    { type: 'circle', r: Math.min(w, h) * 0.19, color: ink, speed: 1.5 },
    // 5. Draw 8 outward pointy petals (perfectly inside outer circle)
    { type: 'petals', count: 8, r: Math.min(w, h) * 0.19, color: sandstone, speed: 1.2 },
    // 6. Draw overlapping triangles (Shakti / Shiva)
    { type: 'triangle', dir: -1, r: Math.min(w, h) * 0.12, color: copper, speed: 1.2 },
    { type: 'triangle', dir: 1, r: Math.min(w, h) * 0.12, color: ink, speed: 1.2 },
    { type: 'triangle', dir: -1, r: Math.min(w, h) * 0.08, color: sandstone, speed: 1.0 },
    { type: 'triangle', dir: 1, r: Math.min(w, h) * 0.06, color: copper, speed: 1.0 },
    // 7. Central bindu dot
    { type: 'bindu', r: 3, color: copper, speed: 0.5 }
  ];

  let currentStep = 0;
  let progress = 0; // 0 to 100% of current step

  function drawYantraStep() {
    ctx.clearRect(0, 0, w, h);

    // Draw all completed steps at 100% progress
    for (let i = 0; i < currentStep; i++) {
      drawStep(ctx, cx, cy, w, h, steps[i], 100);
    }

    // Draw current step at current progress
    if (currentStep < steps.length) {
      drawStep(ctx, cx, cy, w, h, steps[currentStep], progress);

      // Update progress
      if (progress < 100) {
        progress = Math.min(100, progress + steps[currentStep].speed);
      } else {
        progress = 0;
        currentStep++;
      }

      requestAnimationFrame(drawYantraStep);
    } else {
      // Draw final state completely
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < steps.length; i++) {
        drawStep(ctx, cx, cy, w, h, steps[i], 100);
      }
    }
  }

  requestAnimationFrame(drawYantraStep);
}

/**
 * Draws a single Yantra step onto the canvas context.
 */
function drawStep(ctx, cx, cy, w, h, step, progress) {
  ctx.lineWidth = 1.6; // Increased thickness for darker visual weight

  if (step.type === 'circle') {
    ctx.strokeStyle = step.color;
    ctx.beginPath();
    const endAngle = (progress / 100) * Math.PI * 2;
    ctx.arc(cx, cy, step.r, 0, endAngle);
    ctx.stroke();
  }
  else if (step.type === 'square-gate') {
    ctx.strokeStyle = step.color;
    ctx.lineWidth = 1.8;
    const size = step.r;
    const gateWidth = size * 0.20;
    const H1 = 8;
    const H2 = 10;
    const rectHalfWidth = size * 0.72;

    ctx.beginPath();
    // Top side:
    ctx.moveTo(cx - size, cy - size);
    ctx.lineTo(cx - gateWidth, cy - size);
    ctx.lineTo(cx - gateWidth, cy - size - H1);
    ctx.lineTo(cx - rectHalfWidth, cy - size - H1);
    ctx.lineTo(cx - rectHalfWidth, cy - size - H1 - H2);
    ctx.lineTo(cx + rectHalfWidth, cy - size - H1 - H2);
    ctx.lineTo(cx + rectHalfWidth, cy - size - H1);
    ctx.lineTo(cx + gateWidth, cy - size - H1);
    ctx.lineTo(cx + gateWidth, cy - size);
    ctx.lineTo(cx + size, cy - size);

    // Right side:
    ctx.lineTo(cx + size, cy - gateWidth);
    ctx.lineTo(cx + size + H1, cy - gateWidth);
    ctx.lineTo(cx + size + H1, cy - rectHalfWidth);
    ctx.lineTo(cx + size + H1 + H2, cy - rectHalfWidth);
    ctx.lineTo(cx + size + H1 + H2, cy + rectHalfWidth);
    ctx.lineTo(cx + size + H1, cy + rectHalfWidth);
    ctx.lineTo(cx + size + H1, cy + gateWidth);
    ctx.lineTo(cx + size, cy + gateWidth);
    ctx.lineTo(cx + size, cy + size);

    // Bottom side:
    ctx.lineTo(cx + gateWidth, cy + size);
    ctx.lineTo(cx + gateWidth, cy + size + H1);
    ctx.lineTo(cx + rectHalfWidth, cy + size + H1);
    ctx.lineTo(cx + rectHalfWidth, cy + size + H1 + H2);
    ctx.lineTo(cx - rectHalfWidth, cy + size + H1 + H2);
    ctx.lineTo(cx - rectHalfWidth, cy + size + H1);
    ctx.lineTo(cx - gateWidth, cy + size + H1);
    ctx.lineTo(cx - gateWidth, cy + size);
    ctx.lineTo(cx - size, cy + size);

    // Left side:
    ctx.lineTo(cx - size, cy + gateWidth);
    ctx.lineTo(cx - size - H1, cy + gateWidth);
    ctx.lineTo(cx - size - H1, cy + rectHalfWidth);
    ctx.lineTo(cx - size - H1 - H2, cy + rectHalfWidth);
    ctx.lineTo(cx - size - H1 - H2, cy - rectHalfWidth);
    ctx.lineTo(cx - size - H1, cy - rectHalfWidth);
    ctx.lineTo(cx - size - H1, cy - gateWidth);
    ctx.lineTo(cx - size, cy - gateWidth);
    ctx.closePath();

    ctx.setLineDash([w * 10]);
    ctx.lineDashOffset = w * 10 * (1 - progress / 100);
    ctx.stroke();
    ctx.setLineDash([]); // Reset
  }
  else if (step.type === 'triangle') {
    ctx.strokeStyle = step.color;
    ctx.lineWidth = 1.6;
    const r = step.r;
    const d = step.dir;

    const pt1 = { x: cx, y: cy - r * d };
    const pt2 = { x: cx - r * Math.sin(Math.PI / 3), y: cy + r * 0.5 * d };
    const pt3 = { x: cx + r * Math.sin(Math.PI / 3), y: cy + r * 0.5 * d };

    ctx.beginPath();
    ctx.moveTo(pt1.x, pt1.y);

    if (progress < 33) {
      const factor = progress / 33;
      ctx.lineTo(pt1.x + (pt2.x - pt1.x) * factor, pt1.y + (pt2.y - pt1.y) * factor);
    } else if (progress < 66) {
      ctx.lineTo(pt2.x, pt2.y);
      const factor = (progress - 33) / 33;
      ctx.lineTo(pt2.x + (pt3.x - pt2.x) * factor, pt2.y + (pt3.y - pt2.y) * factor);
    } else {
      ctx.lineTo(pt2.x, pt2.y);
      ctx.lineTo(pt3.x, pt3.y);
      const factor = (progress - 66) / 34;
      ctx.lineTo(pt3.x + (pt1.x - pt3.x) * factor, pt3.y + (pt1.y - pt3.y) * factor);
    }
    ctx.stroke();
  }
  else if (step.type === 'petals') {
    ctx.strokeStyle = step.color;
    ctx.lineWidth = 1.6;
    const petalCount = step.count;
    const petalRadius = step.r;

    const limit = (progress / 100) * petalCount;
    for (let i = 0; i < petalCount; i++) {
      if (i < Math.floor(limit)) {
        drawSinglePetal(ctx, cx, cy, i, petalCount, petalRadius, 1);
      } else if (i === Math.floor(limit)) {
        const partial = limit % 1;
        if (partial > 0) {
          drawSinglePetal(ctx, cx, cy, i, petalCount, petalRadius, partial);
        }
      }
    }
  }
  else if (step.type === 'bindu') {
    ctx.fillStyle = step.color;
    ctx.beginPath();
    ctx.arc(cx, cy, step.r * (progress / 100), 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Draws a single outward-facing pointy lotus petal.
 */
function drawSinglePetal(ctx, cx, cy, i, petalCount, petalRadius, p) {
  const angle = (i / petalCount) * Math.PI * 2;
  const nextAngle = ((i + 1) / petalCount) * Math.PI * 2;
  const midAngle = angle + (nextAngle - angle) * 0.5;

  const startX = cx + Math.cos(angle) * petalRadius;
  const startY = cy + Math.sin(angle) * petalRadius;
  const endX = cx + Math.cos(nextAngle) * petalRadius;
  const endY = cy + Math.sin(nextAngle) * petalRadius;

  const tipRadius = petalRadius * 1.32;
  const tipX = cx + Math.cos(midAngle) * tipRadius;
  const tipY = cy + Math.sin(midAngle) * tipRadius;

  const cpRadius = petalRadius * 1.22;
  const cp1x = cx + Math.cos(angle + (midAngle - angle) * 0.35) * cpRadius;
  const cp1y = cy + Math.sin(angle + (midAngle - angle) * 0.35) * cpRadius;
  const cp2x = cx + Math.cos(nextAngle - (nextAngle - midAngle) * 0.35) * cpRadius;
  const cp2y = cy + Math.sin(nextAngle - (nextAngle - midAngle) * 0.35) * cpRadius;

  ctx.beginPath();
  if (p < 0.5) {
    const t = p * 2;
    ctx.moveTo(startX, startY);
    const pt = getQuadraticPoint(t, startX, startY, cp1x, cp1y, tipX, tipY);
    ctx.quadraticCurveTo(
      startX + (cp1x - startX) * t,
      startY + (cp1y - startY) * t,
      pt.x, pt.y
    );
    ctx.stroke();
  } else {
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(cp1x, cp1y, tipX, tipY);

    const t = (p - 0.5) * 2;
    const pt = getQuadraticPoint(t, tipX, tipY, cp2x, cp2y, endX, endY);
    ctx.quadraticCurveTo(
      tipX + (cp2x - tipX) * t,
      tipY + (cp2y - tipY) * t,
      pt.x, pt.y
    );
    ctx.stroke();
  }
}

/**
 * Calculates a point along a quadratic bezier curve.
 */
function getQuadraticPoint(t, x0, y0, x1, y1, x2, y2) {
  const u = 1 - t;
  const x = u * u * x0 + 2 * u * t * x1 + t * t * x2;
  const y = u * u * y0 + 2 * u * t * y1 + t * t * y2;
  return { x, y };
}

/**
 * Draws a symmetrical manuscript Pushpika (decorative floral closure divider) 
 * that curl-draws itself procedurally from center outward when scrolled into view.
 */
function drawSignatureKolam(canvas) {
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;

  ctx.clearRect(0, 0, width, height);

  const lineInk = '#1A1816';  // Solid carbon black
  const accentCopper = '#B85D43'; // Terracotta

  const cx = width / 2;
  const cy = height / 2 - 10;

  // Yantra-inspired geometric stepped border paths
  const w2 = 140;
  const h_step = 12;
  const paths = [
    // Top stepped line
    [
      { x: cx - w2, y: cy },
      { x: cx - 45, y: cy },
      { x: cx - 45, y: cy - h_step },
      { x: cx - 25, y: cy - h_step },
      { x: cx - 25, y: cy - h_step * 2 },
      { x: cx + 25, y: cy - h_step * 2 },
      { x: cx + 25, y: cy - h_step },
      { x: cx + 45, y: cy - h_step },
      { x: cx + 45, y: cy },
      { x: cx + w2, y: cy }
    ],
    // Bottom inverted stepped line
    [
      { x: cx - w2, y: cy + 6 },
      { x: cx - 45, y: cy + 6 },
      { x: cx - 45, y: cy + 6 + h_step },
      { x: cx - 25, y: cy + 6 + h_step },
      { x: cx - 25, y: cy + 6 + h_step * 2 },
      { x: cx + 25, y: cy + 6 + h_step * 2 },
      { x: cx + 25, y: cy + 6 + h_step },
      { x: cx + 45, y: cy + 6 + h_step },
      { x: cx + 45, y: cy + 6 },
      { x: cx + w2, y: cy + 6 }
    ],
    // Inner triangle
    [
      { x: cx, y: cy - 10 },
      { x: cx - 12, y: cy + 10 },
      { x: cx + 12, y: cy + 10 },
      { x: cx, y: cy - 10 }
    ]
  ];

  ctx.strokeStyle = lineInk;
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  let currentPathIndex = 0;
  let currentSegmentIndex = 0;
  let t = 0;

  function animate() {
    if (currentPathIndex >= paths.length) {
      // Draw accent circles at completion
      ctx.fillStyle = accentCopper;
      ctx.beginPath(); ctx.arc(cx - 95, cy, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx - 105, cy, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 95, cy, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 105, cy, 1.5, 0, Math.PI * 2); ctx.fill();
      return;
    }

    const path = paths[currentPathIndex];
    const prevNode = path[currentSegmentIndex];
    const nextNode = path[currentSegmentIndex + 1];

    if (!nextNode) {
      currentPathIndex++;
      currentSegmentIndex = 0;
      t = 0;
      requestAnimationFrame(animate);
      return;
    }

    const startX = prevNode.x;
    const startY = prevNode.y;
    const endX = nextNode.x;
    const endY = nextNode.y;
    const cp1x = nextNode.cx1 !== undefined ? nextNode.cx1 : startX;
    const cp1y = nextNode.cy1 !== undefined ? nextNode.cy1 : startY;
    const cp2x = nextNode.cx2 !== undefined ? nextNode.cx2 : endX;
    const cp2y = nextNode.cy2 !== undefined ? nextNode.cy2 : endY;

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    if (t >= 1) {
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
      ctx.stroke();
      currentSegmentIndex++;
      t = 0;
    } else {
      const pt = getBezierPoint(t, startX, startY, cp1x, cp1y, cp2x, cp2y, endX, endY);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      t += 0.08;
    }
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

function getHinduCalendarString() {
  return {
    en: `07, Ashwina • Krishna Paksha, Saptami • 2083 Siddharthi, Vikrama Samvata`,
    sa: `०७ आश्विन • कृष्णपक्षः सप्तमी • २०८३ सिद्धार्थी, विक्रम संवत्`
  };
}

// Mobile Menu Navigation Toggle
window.toggleMobileNav = function() {
  const nav = document.getElementById('site-nav') || document.querySelector('.site-nav');
  const btn = document.getElementById('mobile-menu-btn');
  if (!nav) return;
  const isOpen = nav.classList.toggle('is-open');
  if (btn) {
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    const openIcon = btn.querySelector('.menu-icon-open');
    const closeIcon = btn.querySelector('.menu-icon-close');
    if (openIcon && closeIcon) {
      openIcon.style.display = isOpen ? 'none' : 'block';
      closeIcon.style.display = isOpen ? 'block' : 'none';
    }
  }
};

document.addEventListener('click', (e) => {
  const nav = document.getElementById('site-nav') || document.querySelector('.site-nav');
  const btn = document.getElementById('mobile-menu-btn');
  if (!nav || !nav.classList.contains('is-open')) return;
  if (!nav.contains(e.target) && !btn?.contains(e.target)) {
    window.toggleMobileNav();
  }
});

// Language Toggle Logic
function updateLangButton() {
  const btn = document.getElementById('lang-toggle-btn');
  if (!btn) return;
  if (document.body.classList.contains('sanskrit-mode')) {
    btn.innerText = 'EN';
  } else {
    btn.innerText = 'सं';
  }
}

window.toggleSanskrit = function() {
  document.body.classList.toggle('sanskrit-mode');
  if (document.body.classList.contains('sanskrit-mode')) {
    localStorage.setItem('lang', 'sa');
  } else {
    localStorage.setItem('lang', 'en');
  }
  updateLangButton();
};

// Check local storage on load
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem('lang') === 'sa') {
    document.body.classList.add('sanskrit-mode');
  } else if (localStorage.getItem('lang') === 'en') {
    document.body.classList.remove('sanskrit-mode');
  }
  updateLangButton();
});

window.loadLiveIframe = function(button, url) {
  const container = button.closest('.browser-mockup');
  const iframe = container.querySelector('iframe');
  const placeholder = container.querySelector('.browser-placeholder');
  
  button.innerText = 'Connecting...';
  iframe.src = url;
  iframe.onload = () => {
    placeholder.classList.add('loaded');
  };
};

window.closeCardAbout = function(closeBtn) {
  const card = closeBtn.closest('.pc');
  if (!card) return;
  const toggleBtn = card.querySelector('.pc-about-toggle');
  if (toggleBtn) {
    toggleCardAbout(toggleBtn);
  }
};

window.toggleCardAbout = function(btn) {
  const card = btn.closest('.pc');
  if (!card) return;
  const content = card.querySelector('.pc-about-content');
  const container = card.parentElement;
  const isDesktop = window.innerWidth > 768;
  
  if (isDesktop) {
    const allCards = Array.from(container.children).filter(c => c.classList.contains('pc'));
    const isCurrentlyExpanded = card.classList.contains('expanded-grid');

    // Close any other open card without DOM mutations (preserves iframe states)
    allCards.forEach(el => {
      if (el !== card && el.classList.contains('expanded-grid')) {
        el.classList.remove('expanded-grid', 'open-left', 'open-right');
        el.style.gridRowStart = '';
        const c = el.querySelector('.pc-about-content');
        if (c) {
          c.classList.remove('expanded');
          c.scrollTop = 0;
        }
        const t = el.querySelector('.pc-about-toggle');
        if (t) t.innerHTML = 'Read About &darr;';
      }
    });
    
    if (isCurrentlyExpanded) {
      card.classList.remove('expanded-grid', 'open-left', 'open-right');
      card.style.gridRowStart = '';
      if (content) {
        content.classList.remove('expanded');
        content.scrollTop = 0;
      }
      btn.innerHTML = 'Read About &darr;';
    } else {
      const cardIndex = allCards.indexOf(card);
      const row = Math.floor(cardIndex / 2) + 1;

      // Lock to current row in CSS Grid so neighboring cards naturally drop below
      // without detaching/re-inserting DOM nodes (which causes iframes to refresh)
      card.style.gridRowStart = String(row);

      if (cardIndex % 2 === 1) {
        // Right-side card: actual box stays on the right, about section appears on the left!
        card.classList.remove('open-right');
        card.classList.add('open-left');
      } else {
        // Left-side card: actual box stays on the left, about section appears on the right!
        card.classList.remove('open-left');
        card.classList.add('open-right');
      }

      card.classList.add('expanded-grid');
      if (content) {
        content.classList.add('expanded');
      }
      btn.innerHTML = 'Hide Details &uarr;';

      setTimeout(() => {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 80);
    }
  } else {
    // Mobile: toggle accordion
    card.classList.toggle('expanded-grid');
    card.style.gridRowStart = '';
    if (content) {
      content.classList.toggle('expanded');
      if (!content.classList.contains('expanded')) {
        content.scrollTop = 0;
      }
      btn.innerHTML = content.classList.contains('expanded') ? 'Hide Details &uarr;' : 'Read About &darr;';
    }
  }
};

function setupProjectCards() {
  document.querySelectorAll('.pc').forEach(card => {
    if (card.querySelector('.pc-box')) return;
    const desc = card.querySelector('.pc-desc');
    const chrome = card.querySelector('.pc-chrome');
    const content = card.querySelector('.pc-about-content');
    const toggle = card.querySelector('.pc-about-toggle');
    const wrapper = card.querySelector('.pc-about-wrapper');
    if (!desc || !chrome) return;

    if (toggle) {
      toggle.style.marginTop = '10px';
      toggle.style.borderTop = '1px dashed var(--color-sandstone-light)';
      toggle.style.paddingTop = '10px';
      desc.appendChild(toggle);
    }
    if (wrapper) wrapper.remove();

    const box = document.createElement('div');
    box.className = 'pc-box';
    box.appendChild(chrome);
    box.appendChild(desc);

    const pane = document.createElement('div');
    pane.className = 'pc-about-pane';

    const header = document.createElement('div');
    header.className = 'pc-about-header';
    header.innerHTML = '<span class="pc-about-label">PROJECT DOSSIER</span><button type="button" class="pc-about-close" onclick="closeCardAbout(this)" title="Close">&times;</button>';
    pane.appendChild(header);

    if (content) {
      pane.appendChild(content);
    }

    card.innerHTML = '';
    card.appendChild(box);
    card.appendChild(pane);
  });
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupProjectCards);
} else {
  setupProjectCards();
}

window.addEventListener('resize', () => {
  if (window.innerWidth <= 768) {
    document.querySelectorAll('.pc').forEach(c => {
      c.classList.remove('expanded-grid', 'open-left', 'open-right');
      c.style.gridRowStart = '';
      const t = c.querySelector('.pc-about-toggle');
      if (t) t.innerHTML = 'Read About &darr;';
      const cnt = c.querySelector('.pc-about-content');
      if (cnt) cnt.classList.remove('expanded');
    });
  }
});

