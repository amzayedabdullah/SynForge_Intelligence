"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Cpu,
  Gauge,
  Layers,
  ShieldCheck,
  Terminal,
  TrendingUp,
} from "lucide-react";

function ArchitecturalGrid3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth * window.devicePixelRatio);
    let height = (canvas.height = canvas.offsetHeight * window.devicePixelRatio);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };
    window.addEventListener("resize", handleResize);

    // Architectural 3D structural lattice
    const nodes: { x: number; y: number; z: number; size: number }[] = [];
    const cols = 6;
    const rows = 4;
    const layers = 3;
    for (let ix = 0; ix < cols; ix++) {
      for (let iy = 0; iy < rows; iy++) {
        for (let iz = 0; iz < layers; iz++) {
          nodes.push({
            x: (ix - (cols - 1) / 2) * 85,
            y: (iy - (rows - 1) / 2) * 75,
            z: (iz - (layers - 1) / 2) * 85,
            size: (ix + iy + iz) % 3 === 0 ? 2.6 : 1.6,
          });
        }
      }
    }

    const edges: [number, number][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = Math.abs(nodes[i].x - nodes[j].x);
        const dy = Math.abs(nodes[i].y - nodes[j].y);
        const dz = Math.abs(nodes[i].z - nodes[j].z);
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 95) {
          edges.push([i, j]);
        }
      }
    }

    let angleY = -0.35;
    let angleX = 0.22;
    let targetY = -0.35;
    let targetX = 0.22;

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetY = -0.35 + nx * 0.45;
      targetX = 0.22 + ny * 0.25;
    };
    window.addEventListener("pointermove", onPointerMove);

    let time = 0;
    const render = () => {
      time += 0.008;
      angleY += (targetY + Math.sin(time * 0.6) * 0.08 - angleY) * 0.03;
      angleX += (targetX - angleX) * 0.03;

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.68;
      const cy = height * 0.48;
      const scale = Math.min(width, height) / 480;
      const fov = 560;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projected = nodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;
        const perspective = fov / (fov + z2);
        return {
          px: cx + x1 * perspective * scale,
          py: cy + y2 * perspective * scale,
          z: z2,
          p: perspective,
          size: n.size,
        };
      });

      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const depth = (a.z + b.z) / 2;
        const alpha = Math.max(0.03, Math.min(0.22, 0.14 - depth / 1100));
        ctx.strokeStyle = `rgba(16, 168, 140, ${alpha})`;
        ctx.lineWidth = 1 * window.devicePixelRatio;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();
      }

      for (const n of projected) {
        const r = n.size * n.p * scale * 0.7;
        const alpha = Math.max(0.12, Math.min(0.55, 0.38 - n.z / 700));
        ctx.beginPath();
        ctx.arc(n.px, n.py, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(16, 168, 140, ${alpha})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-bg-3d" aria-hidden="true" />;
}

export default function LandingPage() {
  return (
    <div className="landing-shell">
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <Link href="/" className="landing-brand">
            <div className="brand-mark"><span /><span /><span /><span /></div>
            <div>
              <div className="brand-name">synforge<span>.</span></div>
              <div className="brand-sub">INDUSTRIAL SYSTEMS</div>
            </div>
          </Link>

          <nav className="landing-links">
            <a href="#capabilities">Capabilities</a>
            <a href="#architecture">Architecture</a>
            <Link href="/dashboard">Operations Console</Link>
          </nav>

          <div className="landing-actions">
            <Link href="/dashboard" className="button-primary">
              Open Console <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </header>

      <main className="landing-main">
        <section className="hero-section hero-fullbleed">
          <ArchitecturalGrid3D />
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" /> SYNFORGE INTELLIGENCE <span className="eyebrow-date">/ ARCHITECTURE v1.0</span>
            </div>
            <h1>Industrial telemetry and operations control, unified.</h1>
            <p>
              A deterministic command surface for manufacturing plants. Monitor
              machine health, track shift OEE against target, and coordinate
              maintenance from a single engineering console.
            </p>
            <div className="hero-cta-row">
              <Link href="/dashboard" className="button-primary hero-cta-btn">
                Open Operations Console <ArrowRight size={16} />
              </Link>
              <a href="#capabilities" className="button-secondary hero-cta-btn">
                System Specifications
              </a>
            </div>

            <div className="hero-kpis">
              <div>
                <b>96.4%</b>
                <span>Fleet availability</span>
              </div>
              <div>
                <b>84.6%</b>
                <span>Shift OEE</span>
              </div>
              <div>
                <b>24</b>
                <span>Monitored assets</span>
              </div>
              <div>
                <b>&lt;12ms</b>
                <span>Ingestion latency</span>
              </div>
            </div>
          </div>
        </section>

        <section id="capabilities" className="landing-section">
          <div className="landing-section-head">
            <div className="eyebrow"><span className="eyebrow-line" /> CORE MODULES</div>
            <h2>Engineered for plant reliability and throughput.</h2>
          </div>

          <div className="cap-grid">
            <article className="cap-card">
              <div className="metric-icon"><Gauge size={18} /></div>
              <h3>Production &amp; OEE tracking</h3>
              <p>Compare hourly line output against shift targets with immediate variance visibility.</p>
            </article>
            <article className="cap-card">
              <div className="metric-icon"><Cpu size={18} /></div>
              <h3>Asset condition telemetry</h3>
              <p>Track temperature, vibration, and runtime thresholds to isolate thermal and bearing faults early.</p>
            </article>
            <article className="cap-card">
              <div className="metric-icon"><Terminal size={18} /></div>
              <h3>Diagnostic advisor</h3>
              <p>Query live floor state, review root-cause context, and inspect prioritised maintenance queues.</p>
            </article>
            <article className="cap-card">
              <div className="metric-icon"><ShieldCheck size={18} /></div>
              <h3>Operator sign-off</h3>
              <p>Every recommended intervention is ranked by severity and gated on engineering review.</p>
            </article>
          </div>
        </section>

        <section id="architecture" className="landing-section arch-banner">
          <div className="arch-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> WORKSPACE</div>
            <h2>Northstar Manufacturing · Plant 1</h2>
            <p>
              Inspect live asset diagnostics, shift production curves, and open
              maintenance work orders in the operations console.
            </p>
          </div>
          <div className="arch-pills">
            <span><Activity size={14} /> Telemetry</span>
            <span><TrendingUp size={14} /> Shift Analytics</span>
            <span><Layers size={14} /> Multi-Line</span>
          </div>
          <Link href="/dashboard" className="button-primary">
            Enter Console <ArrowRight size={15} />
          </Link>
        </section>
      </main>

      <footer className="landing-footer">
        <span>© 2026 SynForge Intelligence. Industrial Systems Platform.</span>
        <span><span className="live-dot" /> Connected Manufacturing Environment</span>
      </footer>
    </div>
  );
}
