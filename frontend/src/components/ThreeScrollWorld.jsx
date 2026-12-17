import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap, ScrollTrigger } from '../hooks/useGsapContext.js';
import { useTheme } from '../context/ThemeContext.jsx';

const GATE_Z_POSITIONS = [2, -8, -18, -28, -38, -48, -58];

const RAIL_COORDS = [
  [-4.7, 0],
  [4.7, 0],
  [-3.1, 2.7],
  [3.1, 2.7],
  [-3.1, -2.7],
  [3.1, -2.7],
];

const CODE_SNIPPETS = [
  '<MuhammadFarhan role="FullStack" />',
  'const api = express();',
  'gsap.to(camera, { scrub: true });',
  'await db.projects.findMany();',
  'export default function App() {}',
  '{ status: 200, uptime: "99.9%" }',
  'import { useEffect } from "react";',
  'git push origin main',
];

const SYNTAX_GLYPHS = ['</>', '{ }', '=>', '[ ]', '&&', '0x1', 'fn()', '::'];
const TECH_BADGES = ['LAR', 'WP', 'REACT', 'NEXT', 'NODE', 'SHOP', 'GSAP', '3D'];

function createCodeCardTexture(text, isDark) {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 104;
  const ctx = canvas.getContext('2d');

  const bg = isDark ? 'rgba(17, 22, 33, 0.88)' : 'rgba(255, 254, 250, 0.94)';
  const border = isDark ? 'rgba(130, 147, 255, 0.6)' : 'rgba(69, 99, 245, 0.36)';
  const dotColor = isDark ? '#8293ff' : '#4563f5';
  const textColor = isDark ? '#e8e9ed' : '#111827';

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.roundRect(6, 6, canvas.width - 12, canvas.height - 12, 18);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = border;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(34, 52, 6, 0, Math.PI * 2);
  ctx.fillStyle = dotColor;
  ctx.fill();

  ctx.font = '600 23px Consolas, "Courier New", monospace';
  ctx.fillStyle = textColor;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 54, 53);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createGlyphTexture(glyph, isDark) {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = '700 44px Consolas, "Courier New", monospace';
  ctx.fillStyle = isDark ? 'rgba(169, 181, 255, 0.82)' : 'rgba(69, 99, 245, 0.56)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(glyph, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createTechBadgeTexture(label, isDark) {
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  const accent = isDark ? '#a9b5ff' : '#4563f5';
  const foreground = isDark ? '#f5f4f0' : '#111827';
  const background = isDark ? 'rgba(17, 22, 33, 0.9)' : 'rgba(255, 254, 250, 0.94)';

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.roundRect(10, 10, 172, 172, 42);
  ctx.fillStyle = background;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = accent;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(40, 42, 6, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();
  const fontSize = label.length > 5 ? 22 : label.length > 4 ? 28 : label.length > 3 ? 34 : 50;
  ctx.font = `700 ${fontSize}px "Space Grotesk", Consolas, monospace`;
  ctx.fillStyle = foreground;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, canvas.width / 2, canvas.height / 2 + 8);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createBracketGeometry(side = 1) {
  const pts = [
    new THREE.Vector3(side * 3.1, 2.7, 0),
    new THREE.Vector3(side * 4.7, 0, 0),
    new THREE.Vector3(side * 3.1, -2.7, 0),
  ];
  return new THREE.BufferGeometry().setFromPoints(pts);
}

export function ThreeScrollWorld() {
  const containerRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = theme === 'dark';
    const bgHex = isDark ? 0x090c14 : 0xf5f4f0;
    const primaryHex = isDark ? 0x8293ff : 0x4563f5;
    const secondaryHex = isDark ? 0xa9b5ff : 0x111827;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(bgHex, 0.028);

    const baseFov = 55;
    const camera = new THREE.PerspectiveCamera(
      baseFov,
      (container.clientWidth || window.innerWidth) / Math.max(window.innerHeight, 1),
      0.1,
      130
    );
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.35 : 1.75));
    const viewportWidth = container.clientWidth || window.innerWidth;
    renderer.setSize(viewportWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const disposables = [];
    const gateObjects = [];
    const floatingItems = [];
    const dataPulses = [];
    const techCubes = [];

    const bracketMat = new THREE.LineBasicMaterial({
      color: primaryHex,
      transparent: true,
      opacity: isDark ? 0.58 : 0.32,
    });
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: secondaryHex,
      transparent: true,
      opacity: isDark ? 0.25 : 0.14,
      wireframe: true,
    });
    const outerHaloMat = new THREE.LineBasicMaterial({
      color: secondaryHex,
      transparent: true,
      opacity: isDark ? 0.24 : 0.13,
    });
    disposables.push(bracketMat, innerRingMat, outerHaloMat);

    const leftBracketGeo = createBracketGeometry(-1);
    const rightBracketGeo = createBracketGeometry(1);
    const ringGeo = new THREE.TorusGeometry(2.85, 0.035, 8, 48);
    const haloGeo = new THREE.EdgesGeometry(new THREE.RingGeometry(3.35, 3.44, 6));
    disposables.push(leftBracketGeo, rightBracketGeo, ringGeo, haloGeo);

    // 1. Build Layered 3D `< ( ) >` Code-Bracket Gates
    GATE_Z_POSITIONS.forEach((zPos, idx) => {
      const gate = new THREE.Group();
      gate.position.set(0, 0, zPos);

      const leftBracket = new THREE.Line(leftBracketGeo, bracketMat);
      const rightBracket = new THREE.Line(rightBracketGeo, bracketMat);
      const ring = new THREE.Mesh(ringGeo, innerRingMat);
      const halo = new THREE.LineSegments(haloGeo, outerHaloMat);

      gate.add(leftBracket, rightBracket, ring, halo);
      worldGroup.add(gate);
      gateObjects.push({ gate, ring, halo, zPos, baseRotZ: idx * 0.12 });
    });

    // 2. Rotating 3D Architectural Wireframe Globe Core at Tunnel Destination
    const coreGeo = new THREE.IcosahedronGeometry(3.6, 2);
    const coreMat = new THREE.MeshBasicMaterial({
      color: primaryHex,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.26 : 0.14,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(0, 0, -64);
    worldGroup.add(coreMesh);
    disposables.push(coreGeo, coreMat);

    // 3. Orbiting 3D Wireframe Tech Cubes along the Tunnel
    const cubeBaseGeo = new THREE.BoxGeometry(0.7, 0.7, 0.7);
    const cubeEdgeGeo = new THREE.EdgesGeometry(cubeBaseGeo);
    const cubeMat = new THREE.LineBasicMaterial({
      color: primaryHex,
      transparent: true,
      opacity: isDark ? 0.42 : 0.22,
    });
    disposables.push(cubeBaseGeo, cubeEdgeGeo, cubeMat);

    for (let c = 0; c < 12; c += 1) {
      const cube = new THREE.LineSegments(cubeEdgeGeo, cubeMat);
      const angle = c * 1.1;
      const radius = 4.2 + (c % 2) * 1.4;
      cube.position.set(Math.cos(angle) * radius, Math.sin(angle) * 2.6, 4 - c * 5.6);
      worldGroup.add(cube);
      techCubes.push({ mesh: cube, speed: 0.4 + (c % 3) * 0.2 });
    }

    // 4. Floating 3D Code Snippet Cards
    const cardGeo = new THREE.PlaneGeometry(3.65, 0.64);
    disposables.push(cardGeo);

    CODE_SNIPPETS.forEach((snippet, i) => {
      const tex = createCodeCardTexture(snippet, isDark);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: isDark ? 0.9 : 0.82,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      disposables.push(tex, mat);

      const mesh = new THREE.Mesh(cardGeo, mat);
      const side = i % 2 === 0 ? -1 : 1;
      const baseX = side * (4.4 + (i % 3) * 0.85);
      const baseY = ((i % 4) - 1.5) * 1.35;
      const baseZ = 4 - i * 8;

      mesh.position.set(baseX, baseY, baseZ);
      mesh.rotation.y = side * -0.28;
      worldGroup.add(mesh);

      floatingItems.push({
        mesh,
        baseY,
        phase: i * 0.9,
        speed: 0.75 + (i % 3) * 0.2,
      });
    });

    const techBadges = [];
    TECH_BADGES.forEach((label, i) => {
      const texture = createTechBadgeTexture(label, isDark);
      const material = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
      });
      disposables.push(texture, material);

      const sprite = new THREE.Sprite(material);
      const angle = (i / TECH_BADGES.length) * Math.PI * 2;
      const radius = 4.8 + (i % 2) * 0.45;
      const baseY = Math.sin(angle) * 2.8;
      sprite.position.set(Math.cos(angle) * radius, baseY, 1 - i * 10.5);
      sprite.scale.set(0.9, 0.9, 1);
      worldGroup.add(sprite);
      techBadges.push({ sprite, phase: i * 0.85 });
      floatingItems.push({
        mesh: sprite,
        baseY,
        phase: i * 0.85,
        speed: 0.7,
      });
    });

    // 5. Floating 3D Coding Syntax Glyphs
    SYNTAX_GLYPHS.forEach((glyph, i) => {
      const tex = createGlyphTexture(glyph, isDark);
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: isDark ? 0.78 : 0.6,
        depthWrite: false,
      });
      disposables.push(tex, mat);

      const sprite = new THREE.Sprite(mat);
      const angle = (i / SYNTAX_GLYPHS.length) * Math.PI * 2;
      const radius = 3.5 + (i % 2) * 1.5;
      const baseY = Math.sin(angle) * 2.4;

      sprite.position.set(Math.cos(angle) * radius, baseY, -2 - i * 7.2);
      sprite.scale.set(1.25, 0.75, 1);
      worldGroup.add(sprite);

      floatingItems.push({
        mesh: sprite,
        baseY,
        phase: i * 1.3,
        speed: 0.95,
      });
    });

    // 6. Data-Stream Corridor Rails + Traveling Glowing Data Pulses
    const streamMat = new THREE.LineBasicMaterial({
      color: primaryHex,
      transparent: true,
      opacity: isDark ? 0.2 : 0.11,
    });
    const pulseGeo = new THREE.SphereGeometry(0.09, 8, 8);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: secondaryHex,
      transparent: true,
      opacity: isDark ? 0.88 : 0.68,
    });
    disposables.push(streamMat, pulseGeo, pulseMat);

    RAIL_COORDS.forEach(([x, y], railIdx) => {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, y, 8),
        new THREE.Vector3(x, y, -66),
      ]);
      disposables.push(geo);
      worldGroup.add(new THREE.Line(geo, streamMat));

      for (let p = 0; p < 3; p += 1) {
        const packet = new THREE.Mesh(pulseGeo, pulseMat);
        packet.position.set(x, y, 8 - p * 24 - railIdx * 3);
        worldGroup.add(packet);
        dataPulses.push({
          mesh: packet,
          speed: 7.5 + (railIdx % 3) * 2.5,
        });
      }
    });

    // 7. Star / Code Node Tunnel Field
    const particleCount = 260;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.8 + Math.random() * 8.5;
      pPositions[i * 3] = Math.cos(angle) * radius;
      pPositions[i * 3 + 1] = Math.sin(angle) * radius;
      pPositions[i * 3 + 2] = 10 - Math.random() * 76;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: primaryHex,
      size: 0.08,
      transparent: true,
      opacity: isDark ? 0.58 : 0.35,
    });
    disposables.push(pGeo, pMat);
    const particles = new THREE.Points(pGeo, pMat);
    worldGroup.add(particles);

    const scrollState = { z: 10, bank: 0 };
    let prevScrollZ = 10;
    let stTween = null;

    if (!prefersReduced) {
      stTween = gsap.to(scrollState, {
        z: -54,
        bank: Math.PI * 0.16,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.0,
        },
      });
    }

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const onPointerMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 1.15;
      target.y = (e.clientY / window.innerHeight - 0.5) * -0.7;
    };

    const onResize = () => {
      const width = container.clientWidth || window.innerWidth;
      camera.aspect = width / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(width, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const startTime = performance.now();
    let prevTime = 0;

    const animate = () => {
      const elapsed = (performance.now() - startTime) / 1000;
      const dt = Math.min(0.05, Math.max(0.001, elapsed - prevTime));
      prevTime = elapsed;

      pointer.x += (target.x - pointer.x) * 0.06;
      pointer.y += (target.y - pointer.y) * 0.06;

      const scrollVelocity = Math.abs(scrollState.z - prevScrollZ);
      prevScrollZ = scrollState.z;
      const desiredFov = baseFov + Math.min(7.5, scrollVelocity * 10);
      if (Math.abs(camera.fov - desiredFov) > 0.02) {
        camera.fov += (desiredFov - camera.fov) * 0.12;
        camera.updateProjectionMatrix();
      }

      camera.position.z = scrollState.z;
      camera.position.x = pointer.x * 0.85;
      camera.position.y = pointer.y * 0.55;
      camera.rotation.z = scrollState.bank * 0.25 + pointer.x * -0.035;
      camera.rotation.y = pointer.x * -0.075;
      camera.rotation.x = pointer.y * 0.055;

      // Gate proximity scale pulse as camera approaches each gate
      gateObjects.forEach(({ gate, ring, halo, zPos, baseRotZ }, idx) => {
        const dist = Math.abs(camera.position.z - zPos);
        const proximity = Math.max(0, 1 - dist / 9);
        const s = 1 + proximity * 0.12;
        gate.scale.set(s, s, 1);
        gate.rotation.z = baseRotZ + Math.sin(elapsed * 0.28 + idx) * 0.05;
        ring.rotation.z = elapsed * (idx % 2 === 0 ? 0.24 : -0.24);
        halo.rotation.z = -elapsed * 0.14;
      });

      techBadges.forEach(({ sprite, phase }) => {
        const distance = Math.abs(camera.position.z - sprite.position.z);
        const proximity = Math.max(0, 1 - distance / 12);
        const scale = 0.72 + proximity * 0.38;
        sprite.scale.set(scale, scale, 1);
        sprite.material.opacity = 0.28 + proximity * 0.72;
        sprite.material.rotation = Math.sin(elapsed * 0.7 + phase) * 0.12;
      });

      coreMesh.rotation.y = elapsed * 0.18;
      coreMesh.rotation.x = elapsed * 0.11;

      techCubes.forEach(({ mesh, speed }) => {
        mesh.rotation.x = elapsed * speed;
        mesh.rotation.y = elapsed * speed * 0.8;
      });

      floatingItems.forEach(({ mesh, baseY, phase, speed }) => {
        mesh.position.y = baseY + Math.sin(elapsed * speed + phase) * 0.22;
      });

      dataPulses.forEach((pulse) => {
        pulse.mesh.position.z -= pulse.speed * dt;
        if (pulse.mesh.position.z < -66) {
          pulse.mesh.position.z = 8;
        }
      });

      particles.rotation.z = elapsed * 0.015;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    if (prefersReduced) {
      renderer.render(scene, camera);
    } else {
      animate();
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      stTween?.kill();
      ScrollTrigger.refresh();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return <div ref={containerRef} className="three-scroll-world" aria-hidden="true" />;
}
