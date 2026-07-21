import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const DUR = 2500;
const MORPH = 900;
const TEAL = 0x1abc9c;

const easeInOut = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);

export default function LoadingScreen({ onDone }) {
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let dead = false;
    let shards = null;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      onDone();
      return;
    }
    const W = window.innerWidth;
    const H = window.innerHeight;
    renderer.setSize(W, H, false);
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100);
    camera.position.z = 8;

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.6, 0.48, 140, 20),
      new THREE.MeshBasicMaterial({ color: TEAL, wireframe: true, transparent: true, opacity: 0.7 }),
    );
    scene.add(knot);

    const g = new THREE.BufferGeometry();
    const n = 160;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) pos[i] = (Math.random() - 0.5) * 14;
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: TEAL, size: 0.035, transparent: true, opacity: 0.15 }));
    scene.add(pts);

    const start = performance.now();

    const finish = () => {
      const overlay = overlayRef.current;
      const done = () => {
        renderer.dispose();
        onDone();
      };
      if (overlay && overlay.animate) {
        overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }).onfinish = done;
      } else {
        done();
      }
    };

    const frame = (t) => {
      if (dead) return;
      const el = t - start;
      const p = Math.min(1, el / DUR);
      const next = Math.round(p * 100);
      setPct((prev) => (prev !== next ? next : prev));

      knot.rotation.x += 0.006;
      knot.rotation.y += 0.011;
      pts.rotation.y += 0.0012;

      if (p >= 1) {
        const q = easeInOut(Math.min(1, (el - DUR) / MORPH));
        if (!shards) {
          knot.visible = false;
          const src = knot.geometry.attributes.position;
          const count = src.count;
          const base = new Float32Array(src.array);
          const vel = [];
          const g2 = new THREE.BufferGeometry();
          g2.setAttribute('position', new THREE.BufferAttribute(new Float32Array(src.array), 3));
          for (let i = 0; i < count; i++) {
            const x = base[i * 3];
            const y = base[i * 3 + 1];
            const z = base[i * 3 + 2];
            const len = Math.max(0.001, Math.sqrt(x * x + y * y + z * z));
            vel.push([
              (x / len) * (2 + Math.random() * 4) + (Math.random() - 0.5) * 2,
              (y / len) * (2 + Math.random() * 4) + (Math.random() - 0.5) * 2,
              (z / len) * (2 + Math.random() * 4) + (Math.random() - 0.5) * 2,
            ]);
          }
          const mat2 = new THREE.PointsMaterial({ color: TEAL, size: 0.045, transparent: true, opacity: 0.85 });
          const shardPts = new THREE.Points(g2, mat2);
          shardPts.rotation.copy(knot.rotation);
          scene.add(shardPts);
          shards = { pts: shardPts, base, vel, mat: mat2 };
        }
        const arr = shards.pts.geometry.attributes.position.array;
        for (let i = 0; i < shards.vel.length; i++) {
          arr[i * 3] = shards.base[i * 3] + shards.vel[i][0] * q;
          arr[i * 3 + 1] = shards.base[i * 3 + 1] + shards.vel[i][1] * q - 0.8 * q * q;
          arr[i * 3 + 2] = shards.base[i * 3 + 2] + shards.vel[i][2] * q;
        }
        shards.pts.geometry.attributes.position.needsUpdate = true;
        shards.mat.opacity = 0.85 * (1 - q);
        pts.material.opacity = 0.15 * (1 - q);
      }

      renderer.render(scene, camera);

      if (el < DUR + MORPH) requestAnimationFrame(frame);
      else finish();
    };

    const raf = requestAnimationFrame(frame);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={overlayRef}
      style={{ position: 'fixed', inset: 0, zIndex: 1000, background: '#0A0A0A' }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
      />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '14vh',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, fontSize: 14, letterSpacing: '0.22em', color: '#1ABC9C', textShadow: '0 0 16px rgba(26,188,156,0.6)' }}>
          INICIALIZANDO
        </div>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: '#AAAAAA' }}>{pct}%</div>
      </div>
    </div>
  );
}
