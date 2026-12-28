import { useEffect, useRef } from 'react';
import { ThemeMode } from '../types/portfolio';

interface FluidBackgroundProps {
  theme: ThemeMode;
}

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  isAnchor: boolean;
}

interface DataPacket {
  from: number;
  to: number;
  progress: number;
  speed: number;
  teal: boolean;
}

interface RippleWave {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Calm, eye-friendly animated cybersecurity & systems engineering background.
 * Renders a drifting zero-trust network topology with subtle flowing data packets,
 * soft hexagonal lattice, gentle cursor magnetism, and theme-aware lighting.
 */
export function FluidBackground({ theme }: FluidBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const darkTargetRef = useRef(theme === 'dark' ? 1 : 0);

  useEffect(() => {
    darkTargetRef.current = theme === 'dark' ? 1 : 0;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let smoothDark = darkTargetRef.current;
    let rafId = 0;
    let isHidden = document.hidden;

    const pointer = {
      x: width * 0.66,
      y: height * 0.38,
      active: false,
    };
    const smoothPointer = {
      x: pointer.x,
      y: pointer.y,
    };

    const nodes: NetworkNode[] = [];
    const packets: DataPacket[] = [];
    const ripples: RippleWave[] = [];

    const createNodes = () => {
      nodes.length = 0;
      packets.length = 0;
      const area = width * height;
      const targetCount = Math.max(36, Math.min(82, Math.round(area / 21000)));
      for (let i = 0; i < targetCount; i++) {
        const isAnchor = i % 7 === 0;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isAnchor ? 0.14 : 0.28),
          vy: (Math.random() - 0.5) * (isAnchor ? 0.14 : 0.28),
          radius: isAnchor ? 2.6 : 1.35 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          isAnchor,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 12,
        alpha: 0.38,
      });
      if (ripples.length > 4) ripples.shift();
    };

    const onVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !prefersReduced) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const mixRgb = (
      l: [number, number, number],
      d: [number, number, number],
      t: number,
      alpha: number
    ) =>
      `rgba(${Math.round(lerp(l[0], d[0], t))}, ${Math.round(
        lerp(l[1], d[1], t)
      )}, ${Math.round(lerp(l[2], d[2], t))}, ${alpha.toFixed(4)})`;

    const drawHexGrid = (darkMix: number, timeSec: number) => {
      const hexR = 46;
      const dx = hexR * 1.5;
      const dy = hexR * Math.sqrt(3);
      const cols = Math.ceil(width / dx) + 2;
      const rows = Math.ceil(height / dy) + 2;

      ctx.lineWidth = 0.7;

      for (let col = -1; col < cols; col++) {
        const cx = col * dx;
        const offsetY = (col & 1) === 1 ? dy / 2 : 0;
        for (let row = -1; row < rows; row++) {
          const cy = row * dy + offsetY;
          const distCursor = Math.hypot(cx - smoothPointer.x, cy - smoothPointer.y);
          // Only emphasize hexagons gently near the cursor or in slow breathing waves
          const wave = Math.sin(timeSec * 0.55 + col * 0.55 + row * 0.42) * 0.5 + 0.5;
          const cursorBoost = Math.max(0, 1 - distCursor / 380);
          const alpha =
            lerp(0.038, 0.055, darkMix) +
            wave * lerp(0.015, 0.028, darkMix) +
            cursorBoost * lerp(0.11, 0.2, darkMix);

          if (alpha < 0.025) continue;

          ctx.strokeStyle = mixRgb([14, 116, 144], [56, 189, 248], darkMix, alpha);
          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const angle = (Math.PI / 3) * s;
            const px = cx + Math.cos(angle) * (hexR - 2);
            const py = cy + Math.sin(angle) * (hexR - 2);
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
    };

    const drawAmbientGlow = (darkMix: number, timeSec: number) => {
      // Base calm canvas gradient
      const bg = ctx.createLinearGradient(0, 0, width, height);
      if (darkMix > 0.5) {
        bg.addColorStop(0, mixRgb([243, 246, 250], [6, 10, 15], darkMix, 1));
        bg.addColorStop(0.52, mixRgb([238, 243, 249], [9, 15, 24], darkMix, 1));
        bg.addColorStop(1, mixRgb([232, 238, 246], [6, 11, 17], darkMix, 1));
      } else {
        bg.addColorStop(0, mixRgb([243, 246, 250], [6, 10, 15], darkMix, 1));
        bg.addColorStop(0.55, mixRgb([236, 242, 248], [9, 15, 24], darkMix, 1));
        bg.addColorStop(1, mixRgb([229, 237, 246], [6, 11, 17], darkMix, 1));
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Slow drifting atmospheric depth pools (calm, eye-friendly)
      const driftX = width * (0.28 + Math.sin(timeSec * 0.14) * 0.08);
      const driftY = height * (0.24 + Math.cos(timeSec * 0.11) * 0.06);
      const pool1 = ctx.createRadialGradient(driftX, driftY, 0, driftX, driftY, Math.max(width, height) * 0.52);
      pool1.addColorStop(0, mixRgb([2, 132, 199], [14, 116, 144], darkMix, lerp(0.08, 0.22, darkMix)));
      pool1.addColorStop(1, mixRgb([243, 246, 250], [6, 10, 15], darkMix, 0));
      ctx.fillStyle = pool1;
      ctx.fillRect(0, 0, width, height);

      const drift2X = width * (0.78 + Math.cos(timeSec * 0.12) * 0.07);
      const drift2Y = height * (0.68 + Math.sin(timeSec * 0.1) * 0.08);
      const pool2 = ctx.createRadialGradient(drift2X, drift2Y, 0, drift2X, drift2Y, Math.max(width, height) * 0.48);
      pool2.addColorStop(0, mixRgb([15, 118, 110], [20, 184, 166], darkMix, lerp(0.06, 0.14, darkMix)));
      pool2.addColorStop(1, mixRgb([243, 246, 250], [6, 10, 15], darkMix, 0));
      ctx.fillStyle = pool2;
      ctx.fillRect(0, 0, width, height);

      // Soft cursor spotlight
      const spotR = Math.min(500, Math.max(width, height) * 0.36);
      const spot = ctx.createRadialGradient(
        smoothPointer.x,
        smoothPointer.y,
        0,
        smoothPointer.x,
        smoothPointer.y,
        spotR
      );
      spot.addColorStop(0, mixRgb([3, 105, 161], [56, 189, 248], darkMix, lerp(0.11, 0.22, darkMix)));
      spot.addColorStop(0.5, mixRgb([15, 118, 110], [45, 212, 191], darkMix, lerp(0.04, 0.07, darkMix)));
      spot.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, width, height);
    };

    const drawScanSweep = (darkMix: number, timeSec: number) => {
      // Very gentle slow horizontal security radar sweep line
      const period = 9.5;
      const pos = ((timeSec % period) / period) * (height + 240) - 120;
      const grad = ctx.createLinearGradient(0, pos - 110, 0, pos + 18);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      grad.addColorStop(0.86, mixRgb([2, 132, 199], [56, 189, 248], darkMix, lerp(0.04, 0.08, darkMix)));
      grad.addColorStop(1, mixRgb([15, 118, 110], [94, 234, 212], darkMix, lerp(0.07, 0.13, darkMix)));
      ctx.fillStyle = grad;
      ctx.fillRect(0, pos - 110, width, 128);
    };

    let lastTime = performance.now();
    let elapsed = 0;

    const draw = (now: number) => {
      if (isHidden) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;
      if (!prefersReduced) {
        elapsed += dt;
      }

      smoothDark += (darkTargetRef.current - smoothDark) * Math.min(1, dt * 6);
      smoothPointer.x += (pointer.x - smoothPointer.x) * Math.min(1, dt * 7);
      smoothPointer.y += (pointer.y - smoothPointer.y) * Math.min(1, dt * 7);

      drawAmbientGlow(smoothDark, elapsed);
      drawHexGrid(smoothDark, elapsed);
      if (!prefersReduced) {
        drawScanSweep(smoothDark, elapsed);
      }

      // Move nodes smoothly with soft wrap & light cursor drift
      const moveScale = prefersReduced ? 0 : dt * 60;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * moveScale;
        n.y += n.vy * moveScale;

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }

      // Draw crisp encrypted topology edges & collect candidates for packets
      const linkDist = width < 640 ? 132 : 176;
      const linkDistSq = linkDist * linkDist;
      const cursorLinkDist = 225;
      const candidateEdges: [number, number][] = [];

      ctx.lineWidth = 1.0;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const d = Math.sqrt(dSq);
            const strength = 1 - d / linkDist;
            const nearCursor =
              Math.hypot((a.x + b.x) * 0.5 - smoothPointer.x, (a.y + b.y) * 0.5 - smoothPointer.y) < 280;
            const alpha =
              strength * lerp(0.24, 0.38, smoothDark) +
              (nearCursor ? strength * lerp(0.14, 0.22, smoothDark) : 0);

            ctx.strokeStyle =
              a.isAnchor || b.isAnchor
                ? mixRgb([15, 118, 110], [94, 234, 212], smoothDark, alpha * 0.95)
                : mixRgb([3, 105, 161], [56, 189, 248], smoothDark, alpha);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            if (candidateEdges.length < 56 && strength > 0.2 && (a.isAnchor || j % 3 === 0)) {
              candidateEdges.push([i, j]);
            }
          }
        }

        // Subtle interactive link toward cursor
        if (pointer.active) {
          const cd = Math.hypot(a.x - smoothPointer.x, a.y - smoothPointer.y);
          if (cd < cursorLinkDist) {
            const cs = 1 - cd / cursorLinkDist;
            ctx.strokeStyle = mixRgb([3, 105, 161], [56, 189, 248], smoothDark, cs * lerp(0.32, 0.52, smoothDark));
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(smoothPointer.x, smoothPointer.y);
            ctx.stroke();
          }
        }
      }

      // Spawn calm traveling data packets along topology links
      if (!prefersReduced && packets.length < 18 && candidateEdges.length > 0 && (packets.length < 6 || Math.random() < 0.28)) {
        const [from, to] = candidateEdges[Math.floor(Math.random() * candidateEdges.length)];
        packets.push({
          from,
          to,
          progress: 0,
          speed: 0.36 + Math.random() * 0.38,
          teal: Math.random() < 0.38,
        });
      }

      // Render traveling data packets
      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.progress += p.speed * dt;
        if (p.progress >= 1 || !nodes[p.from] || !nodes[p.to]) {
          packets.splice(i, 1);
          continue;
        }
        const a = nodes[p.from];
        const b = nodes[p.to];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > linkDist * 1.15) {
          packets.splice(i, 1);
          continue;
        }
        const px = lerp(a.x, b.x, p.progress);
        const py = lerp(a.y, b.y, p.progress);
        const fade = Math.sin(p.progress * Math.PI);

        const color = p.teal
          ? mixRgb([15, 118, 110], [94, 234, 212], smoothDark, fade * lerp(0.55, 0.85, smoothDark))
          : mixRgb([2, 132, 199], [125, 211, 252], smoothDark, fade * lerp(0.55, 0.85, smoothDark));

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, 1.9, 0, Math.PI * 2);
        ctx.fill();

        // Soft packet halo
        ctx.fillStyle = p.teal
          ? mixRgb([15, 118, 110], [94, 234, 212], smoothDark, fade * 0.16)
          : mixRgb([2, 132, 199], [56, 189, 248], smoothDark, fade * 0.16);
        ctx.beginPath();
        ctx.arc(px, py, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw network nodes (with calm outer ring on anchor security nodes)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = Math.sin(elapsed * 1.6 + n.phase) * 0.5 + 0.5;
        const alpha = (n.isAnchor ? 0.65 : 0.42) + pulse * 0.18;

        ctx.fillStyle = n.isAnchor
          ? mixRgb([15, 118, 110], [94, 234, 212], smoothDark, alpha * lerp(0.7, 0.9, smoothDark))
          : mixRgb([3, 105, 161], [125, 211, 252], smoothDark, alpha * lerp(0.6, 0.85, smoothDark));
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();

        if (n.isAnchor) {
          ctx.strokeStyle = mixRgb([15, 118, 110], [94, 234, 212], smoothDark, 0.16 + pulse * 0.14);
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius + 4 + pulse * 3, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Expanding click/tap radar ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += dt * 190;
        r.alpha -= dt * 0.42;
        if (r.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = mixRgb([3, 105, 161], [56, 189, 248], smoothDark, r.alpha);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!prefersReduced || Math.abs(darkTargetRef.current - smoothDark) > 0.004) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none"
    />
  );
}
