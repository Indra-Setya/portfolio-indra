import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Globe, MapPin, Layers } from 'lucide-react';
import { Language } from '../data/i18n';

interface EcosystemNode {
  id: string;
  name: string;
  code: string;
  lat: number;
  lon: number;
  tag: string;
  roleId: string;
  roleEn: string;
  isPrimary?: boolean;
}

const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'yogyakarta',
    name: 'Yogyakarta (Home Base)',
    code: 'ID-YO • UTC+7',
    lat: -7.7956,
    lon: 110.3695,
    tag: 'BASE',
    roleId: 'Lokasi utama pengembangan, alumni S.Kom Universitas Ahmad Dahlan, serta workstation Pop!_OS Linux & Docker.',
    roleEn: 'Home development base, B.Sc. Informatics alumnus (Universitas Ahmad Dahlan), running Pop!_OS Linux & Docker.',
    isPrimary: true,
  },
  {
    id: 'bengkulu',
    name: 'Bengkulu (PT SJP Ops)',
    code: 'HRIS • ATTENDANCE',
    lat: -3.7928,
    lon: 102.2608,
    tag: 'WORK',
    roleId: 'Dukungan sistem HRIS & presensi terintegrasi (Laravel, PostgreSQL, biometrik wajah & GPS) untuk PT Selamat Jaya Persada.',
    roleEn: 'Internal HRIS & integrated attendance platform (Laravel, PostgreSQL, face verification & GPS) for PT Selamat Jaya Persada.',
  },
  {
    id: 'jakarta',
    name: 'Jakarta (asia-southeast2)',
    code: 'GCP • CLOUD RUN',
    lat: -6.2088,
    lon: 106.8456,
    tag: 'CLOUD',
    roleId: 'Region deployment Google Cloud Platform (Cloud Run & Cloud SQL) saat proyek Capstone Bangkit Academy 2024.',
    roleEn: 'Google Cloud Platform region (Cloud Run & Cloud SQL) used during the Bangkit Academy 2024 Capstone project.',
  },
  {
    id: 'singapore',
    name: 'Singapore (Edge / Vercel)',
    code: 'SIN1 • CDN',
    lat: 1.3521,
    lon: 103.8198,
    tag: 'DEPLOY',
    roleId: 'Hosting portofolio web & aplikasi frontend modern di jaringan edge Vercel untuk akses cepat di Asia Tenggara.',
    roleEn: 'Hosting modern web portfolio & frontend apps on Vercel edge infrastructure for fast Southeast Asia delivery.',
  },
  {
    id: 'global-oss',
    name: 'GitHub Global (Open Source)',
    code: '23 PUBLIC REPOS',
    lat: 37.7749,
    lon: -122.4194,
    tag: 'OSS',
    roleId: 'Distribusi 8+ utilitas & library open-source (Laravel, Python CLI, Node.js, Docker) lengkap dengan GitHub Actions CI.',
    roleEn: 'Publishing 8+ zero-bloat open-source packages & CLIs (Laravel, Python, Node.js, Docker) with automated GitHub Actions CI.',
  },
];

function latLongToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function targetRotationFor(lat: number, lon: number) {
  const targetY = -((lon + 90) * (Math.PI / 180));
  const targetX = Math.max(-0.7, Math.min(0.7, lat * (Math.PI / 180) * 0.65));
  return { x: targetX, y: targetY };
}

function createArc(v1: THREE.Vector3, v2: THREE.Vector3, globeRadius: number): THREE.CubicBezierCurve3 {
  const distance = v1.distanceTo(v2);
  const altitude = globeRadius + Math.max(0.28, distance * 0.28);
  const mid = new THREE.Vector3().addVectors(v1, v2).multiplyScalar(0.5);
  const midNormal = mid.clone().normalize();
  const c1 = new THREE.Vector3().addVectors(
    v1.clone().multiplyScalar(0.7),
    midNormal.clone().multiplyScalar(altitude * 0.7)
  );
  const c2 = new THREE.Vector3().addVectors(
    v2.clone().multiplyScalar(0.7),
    midNormal.clone().multiplyScalar(altitude * 0.7)
  );
  return new THREE.CubicBezierCurve3(v1, c1, c2, v2);
}

export const CloudGlobe3D: React.FC<{ className?: string; language?: Language }> = ({
  className = '',
  language = 'id',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRotRef = useRef<{ x: number; y: number } | null>(null);
  const [selectedNode, setSelectedNode] = useState<EcosystemNode>(ECOSYSTEM_NODES[0]);
  const [isInteracting, setIsInteracting] = useState(false);

  const handleSelectNode = (node: EcosystemNode) => {
    setSelectedNode(node);
    targetRotRef.current = targetRotationFor(node.lat, node.lon);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 400;
    let height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 4.8;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const globeRadius = 1.6;
    const globeGroup = new THREE.Group();
    const initRot = targetRotationFor(ECOSYSTEM_NODES[0].lat, ECOSYSTEM_NODES[0].lon);
    globeGroup.rotation.x = initRot.x;
    globeGroup.rotation.y = initRot.y;
    scene.add(globeGroup);

    const sphereGeo = new THREE.SphereGeometry(globeRadius, 36, 24);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x334155,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    globeGroup.add(new THREE.Mesh(sphereGeo, wireframeMat));

    const dotCount = 1100;
    const dotPositions = new Float32Array(dotCount * 3);
    for (let i = 0; i < dotCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      dotPositions[i * 3] = globeRadius * Math.sin(phi) * Math.cos(theta);
      dotPositions[i * 3 + 1] = globeRadius * Math.sin(phi) * Math.sin(theta);
      dotPositions[i * 3 + 2] = globeRadius * Math.cos(phi);
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));
    const dotMat = new THREE.PointsMaterial({
      color: 0x64748b,
      size: 0.022,
      transparent: true,
      opacity: 0.45,
    });
    globeGroup.add(new THREE.Points(dotGeo, dotMat));

    const haloGeo = new THREE.SphereGeometry(globeRadius * 1.025, 32, 32);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x5b6cff,
      transparent: true,
      opacity: 0.04,
      side: THREE.BackSide,
    });
    globeGroup.add(new THREE.Mesh(haloGeo, haloMat));

    const primaryNode = ECOSYSTEM_NODES[0];
    const primaryVec = latLongToVector3(primaryNode.lat, primaryNode.lon, globeRadius);

    const arcCurves: THREE.CubicBezierCurve3[] = [];
    const packetMeshes: THREE.Mesh[] = [];

    ECOSYSTEM_NODES.forEach((node) => {
      const vec = latLongToVector3(node.lat, node.lon, globeRadius);
      const isPrimary = !!node.isPrimary;
      const markerGeo = new THREE.SphereGeometry(isPrimary ? 0.065 : 0.044, 16, 16);
      const markerMat = new THREE.MeshBasicMaterial({ color: isPrimary ? 0x10b981 : 0x5b6cff });
      const markerMesh = new THREE.Mesh(markerGeo, markerMat);
      markerMesh.position.copy(vec);
      globeGroup.add(markerMesh);

      if (isPrimary) {
        const ringGeo = new THREE.RingGeometry(0.08, 0.11, 24);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0x10b981,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.7,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.position.copy(vec.clone().multiplyScalar(1.02));
        ringMesh.lookAt(vec.clone().multiplyScalar(2));
        globeGroup.add(ringMesh);
      } else {
        const curve = createArc(primaryVec, vec, globeRadius);
        arcCurves.push(curve);
        const curveGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(50));
        const curveMat = new THREE.LineBasicMaterial({
          color: 0x5b6cff,
          transparent: true,
          opacity: 0.65,
        });
        globeGroup.add(new THREE.Line(curveGeo, curveMat));

        const packetGeo = new THREE.SphereGeometry(0.024, 8, 8);
        const packetMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
        const packetMesh = new THREE.Mesh(packetGeo, packetMat);
        globeGroup.add(packetMesh);
        packetMeshes.push(packetMesh);
      }
    });

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotVelX = 0;
    let rotVelY = 0;
    let isVisible = true;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      targetRotRef.current = null;
      setIsInteracting(true);
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      rotVelY = dx * 0.005;
      rotVelX = dy * 0.003;
      globeGroup.rotation.y += rotVelY;
      globeGroup.rotation.x += rotVelX;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onUp = () => {
      isDragging = false;
      setIsInteracting(false);
    };

    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      if (width === 0 || height === 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let rafId = 0;
    let progress = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      if (targetRotRef.current && !isDragging) {
        const dx = targetRotRef.current.x - globeGroup.rotation.x;
        const dy = targetRotRef.current.y - globeGroup.rotation.y;
        globeGroup.rotation.x += dx * 0.08;
        globeGroup.rotation.y += dy * 0.08;
        if (Math.abs(dx) < 0.005 && Math.abs(dy) < 0.005) {
          targetRotRef.current = null;
        }
      } else if (!isDragging) {
        globeGroup.rotation.y += 0.0014;
      } else {
        globeGroup.rotation.y += rotVelY * 0.85;
        globeGroup.rotation.x += rotVelX * 0.85;
        rotVelY *= 0.85;
        rotVelX *= 0.85;
      }

      progress = (progress + 0.0055) % 1;
      packetMeshes.forEach((mesh, index) => {
        const curve = arcCurves[index];
        if (curve) {
          mesh.position.copy(curve.getPointAt((progress + index * 0.25) % 1));
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      container.removeEventListener('pointerdown', onDown);
      observer.disconnect();
      sphereGeo.dispose();
      wireframeMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const isEn = language === 'en';

  return (
    <div className={`relative rounded-3xl bg-[#090B10] border border-white/[0.08] overflow-hidden p-6 sm:p-8 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08] relative z-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#5B6CFF]">
              {isEn ? 'Interactive 3D Engineering Footprint' : 'Peta Ekosistem & Proyek 3D'}
            </span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-white uppercase mt-1">
            {isEn ? 'Work, Cloud & Open-Source Map' : 'Jejak Kerja, Cloud & Open Source'}
          </h3>
        </div>

        <div className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-xs text-zinc-300 flex items-center gap-2 self-start sm:self-auto">
          <MapPin size={12} className="text-emerald-400" />
          <span>{selectedNode.name}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6">
        <div className="lg:col-span-7 relative flex items-center justify-center">
          <div
            ref={containerRef}
            className="w-full h-[340px] sm:h-[400px] cursor-grab active:cursor-grabbing select-none"
            style={{ touchAction: 'none' }}
          />

          <div
            className={`absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-mono text-zinc-400 transition-opacity duration-300 pointer-events-none flex items-center gap-1.5 ${
              isInteracting ? 'opacity-0' : 'opacity-80'
            }`}
          >
            <Globe size={11} className="text-[#5B6CFF]" />
            <span>
              {isEn
                ? 'Drag to rotate or click a node to focus'
                : 'Geser untuk memutar atau klik titik untuk fokus'}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4 relative z-10">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">
            {isEn ? 'Select a node to focus the 3D globe:' : 'Pilih titik untuk memutar fokus Globe 3D:'}
          </div>

          <div className="space-y-2">
            {ECOSYSTEM_NODES.map((node) => {
              const isSelected = selectedNode.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectNode(node)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-white/[0.08] border-[#5B6CFF] text-white shadow-lg'
                      : 'bg-white/[0.02] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          node.isPrimary ? 'bg-emerald-400' : 'bg-[#5B6CFF]'
                        }`}
                      />
                      <span className="font-mono text-xs font-bold">{node.name}</span>
                    </div>
                    <div className="text-[11px] font-mono text-zinc-400 pl-4">{node.code}</div>
                  </div>

                  <span className="px-2 py-0.5 rounded bg-white/[0.06] font-mono text-[10px] text-zinc-300 uppercase">
                    {node.tag}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-[#0F121A] border border-white/[0.08] space-y-2 mt-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-400 uppercase">{isEn ? 'Details' : 'Keterangan'}</span>
              <span className="text-[#5B6CFF] flex items-center gap-1">
                <Layers size={13} />
                <span>{selectedNode.tag}</span>
              </span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed font-sans">
              {isEn ? selectedNode.roleEn : selectedNode.roleId}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
