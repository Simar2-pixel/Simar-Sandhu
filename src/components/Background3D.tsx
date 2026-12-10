import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Background3DProps {
  theme?: 'light' | 'dark';
}

export default function Background3D({ theme = 'dark' }: Background3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // --- 1. Scene, Background & Atmospheric Fog ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030712);
    // Exponential fog fades grid smoothly into deep obsidian space
    scene.fog = new THREE.FogExp2(0x030712, 0.06);

    // --- 2. Camera Setup (Fixed looking straight ahead) ---
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 5);
    camera.lookAt(0, 0, 0);

    // --- 3. WebGL Renderer ---
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // --- 4. Architectural Horizon Group ---
    const horizonGroup = new THREE.Group();
    scene.add(horizonGroup);

    const horizonY = -0.5;

    // A. The Horizon Line: Razor-thin straight line at y = -0.5
    const linePoints: THREE.Vector3[] = [
      new THREE.Vector3(-60, horizonY, 0),
      new THREE.Vector3(60, horizonY, 0),
    ];
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);

    // Primary subtle cyan glow line
    const lineMatCyan = new THREE.LineBasicMaterial({
      color: 0x00d2ff,
      transparent: true,
      opacity: 0.15,
      depthWrite: false,
    });
    const horizonLine = new THREE.Line(lineGeo, lineMatCyan);
    horizonGroup.add(horizonLine);

    // Secondary ultra-faint crisp white core
    const lineMatWhite = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.10,
      depthWrite: false,
    });
    const horizonLineCore = new THREE.Line(lineGeo, lineMatWhite);
    horizonGroup.add(horizonLineCore);

    // B. Sparse Ground Grid: Razor-sharp dots below horizon line
    const gridPositions: number[] = [];
    const stepX = 0.75;
    const stepZ = 0.75;
    const minX = -32;
    const maxX = 32;
    const minZ = -45;
    const maxZ = 6;

    for (let x = minX; x <= maxX; x += stepX) {
      for (let z = minZ; z <= maxZ; z += stepZ) {
        // Lay flat on ground level at y = -0.5
        gridPositions.push(x, horizonY, z);
      }
    }

    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(gridPositions, 3)
    );

    const gridMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.02,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.20,
      depthWrite: false,
    });

    const groundGrid = new THREE.Points(gridGeo, gridMat);
    horizonGroup.add(groundGrid);

    // --- 5. Scroll Synchronization with GSAP ScrollTrigger (0.2x Parallax) ---
    let targetOffsetY = 0;
    let currentOffsetY = 0;

    const scrollTrigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        // Shift horizon vertically at a fraction of scroll speed (0.2x)
        targetOffsetY = -self.progress * 0.8;
      },
    });

    // --- 6. Resize Handler ---
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // --- 7. Animation Loop ---
    let animationFrameId: number;
    let isTabVisible = true;

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isTabVisible) return;

      // Smooth lerp for architectural parallax depth
      currentOffsetY += (targetOffsetY - currentOffsetY) * 0.1;
      horizonGroup.position.y = currentOffsetY;

      renderer.render(scene, camera);
    };

    animate();

    // --- 8. Cleanup on Unmount ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      scrollTrigger.kill();
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);

      lineGeo.dispose();
      lineMatCyan.dispose();
      lineMatWhite.dispose();
      gridGeo.dispose();
      gridMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="minimalist-horizon-grid-background"
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
    </div>
  );
}
