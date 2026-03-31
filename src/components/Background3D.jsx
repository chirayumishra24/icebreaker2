import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sky, Cloud, Html } from '@react-three/drei';
import * as THREE from 'three';

/* ─── Animated Ocean Plane ─── */
function Ocean() {
  const meshRef = useRef();
  const geo = useMemo(() => new THREE.PlaneGeometry(300, 300, 128, 128), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pos = meshRef.current.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(i, Math.sin(x * 0.3 + t * 0.8) * 0.4 + Math.cos(y * 0.25 + t * 0.6) * 0.35);
    }
    pos.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]} geometry={geo}>
      <meshPhysicalMaterial
        color="#0ea5e9"
        roughness={0.15}
        metalness={0.1}
        transparent
        opacity={0.85}
        clearcoat={1}
        clearcoatRoughness={0.05}
      />
    </mesh>
  );
}

/* ─── Single Clickable Island ─── */
function Island({ position, color, label, scale = 1, active, onClick, index, currentStep }) {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.5 + index) * 0.15;
    }
  });

  // Islands that are unlocked (visited or next)
  const unlocked = index <= currentStep + 1;
  const cursorStyle = unlocked ? 'pointer' : 'not-allowed';

  const handleClick = (e) => {
    e.stopPropagation();
    if (unlocked) {
      onClick(index);
    }
  };

  return (
    <group ref={groupRef} position={position} onClick={handleClick}>
      {/* Floating label above island */}
      <Html position={[0, scale * 3.2, 0]} center distanceFactor={15} style={{ pointerEvents: 'none' }}>
        <div style={{
          background: active ? '#facc15' : (unlocked ? 'rgba(255,255,255,0.85)' : 'rgba(100,100,100,0.6)'),
          color: active ? '#000' : (unlocked ? '#1e1b4b' : '#666'),
          padding: '4px 12px',
          borderRadius: '20px',
          fontFamily: 'Outfit, sans-serif',
          fontWeight: '800',
          fontSize: '13px',
          whiteSpace: 'nowrap',
          boxShadow: active ? '0 0 15px rgba(250,204,21,0.6)' : '0 2px 8px rgba(0,0,0,0.2)',
          border: active ? '2px solid #f97316' : '2px solid transparent',
          userSelect: 'none',
        }}>
          {active ? '📍 ' : (unlocked ? '🏝️ ' : '🔒 ')}{label}
        </div>
      </Html>

      {/* Main island body — clickable */}
      <mesh scale={[scale * 2.5, scale * 0.7, scale * 2.5]} onPointerOver={(e) => { if (unlocked) document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = 'auto'; }}>
        <cylinderGeometry args={[1, 1.4, 1, 32]} />
        <meshPhysicalMaterial color={unlocked ? color : '#64748b'} roughness={0.6} />
      </mesh>
      {/* Sand top */}
      <mesh position={[0, scale * 0.35, 0]} scale={[scale * 2.4, scale * 0.08, scale * 2.4]}>
        <cylinderGeometry args={[1, 1, 1, 32]} />
        <meshPhysicalMaterial color={unlocked ? '#facc15' : '#94a3b8'} roughness={0.8} />
      </mesh>
      {/* Grass patch */}
      <mesh position={[0, scale * 0.42, 0]} scale={[scale * 1.8, scale * 0.06, scale * 1.8]}>
        <cylinderGeometry args={[1, 1, 1, 32]} />
        <meshPhysicalMaterial color={unlocked ? '#22c55e' : '#6b7280'} roughness={0.9} />
      </mesh>
      {/* Palm tree trunk */}
      <mesh position={[scale * 0.5, scale * 1.2, 0]} rotation={[0, 0, 0.15]}>
        <cylinderGeometry args={[0.08 * scale, 0.12 * scale, scale * 1.6, 8]} />
        <meshPhysicalMaterial color={unlocked ? '#92400e' : '#6b7280'} roughness={0.9} />
      </mesh>
      {/* Palm leaves */}
      {[0, 1.2, 2.4, 3.6, 4.8].map((rot, i) => (
        <mesh key={i} position={[scale * 0.5, scale * 2, 0]} rotation={[0.4, rot, 0.3]}>
          <coneGeometry args={[0.5 * scale, 0.8 * scale, 4]} />
          <meshPhysicalMaterial color={unlocked ? '#16a34a' : '#6b7280'} roughness={0.7} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {/* Glow ring when active */}
      {active && (
        <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[scale * 2.6, scale * 3, 64]} />
          <meshBasicMaterial color="#facc15" transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}

/* ─── Camera Controller ─── */
function CameraRig({ currentStep, islands }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 5, 12));

  useFrame(() => {
    const island = islands[currentStep];
    if (island) {
      const goalX = island.position[0] - 4;
      const goalZ = island.position[2] + 12;
      target.current.lerp(new THREE.Vector3(goalX, 6, goalZ), 0.02);
      camera.position.lerp(target.current, 0.04);
      camera.lookAt(island.position[0] - 5, 2, island.position[2] - 1);
    }
  });

  return null;
}

/* ─── Decorative rocks ─── */
function Rocks() {
  const rocks = useMemo(() =>
    Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      pos: [(Math.random() - 0.5) * 80, -0.8, (Math.random() - 0.5) * 80],
      s: 0.3 + Math.random() * 0.5,
    })), []);

  return rocks.map(r => (
    <mesh key={r.id} position={r.pos} scale={r.s}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshPhysicalMaterial color="#64748b" roughness={0.8} />
    </mesh>
  ));
}

/* ─── Main Export ─── */
const ISLANDS = [
  { position: [0, 0, 0], color: '#f43f5e', label: 'Welcome', scale: 1.2 },
  { position: [12, 0, -8], color: '#facc15', label: 'Warm-Up', scale: 1 },
  { position: [-10, 0, -20], color: '#0ea5e9', label: 'Introduction', scale: 1.1 },
  { position: [8, 0, -32], color: '#ec4899', label: 'Demonstration', scale: 1.3 },
  { position: [-12, 0, -44], color: '#8b5cf6', label: 'Your Turn', scale: 1.1 },
  { position: [4, 0, -56], color: '#22c55e', label: 'Closure', scale: 1.2 },
];

export default function Background3D({ currentStep = 0, onIslandClick }) {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
      <Canvas camera={{ position: [0, 6, 12], fov: 55 }}>
        {/* Lights */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[20, 30, 10]} intensity={1.2} color="#fff7ed" castShadow />
        <pointLight position={[-15, 10, -20]} intensity={0.5} color="#38bdf8" />

        {/* Sky */}
        <Sky sunPosition={[100, 20, 100]} turbidity={1} rayleigh={0.5} mieCoefficient={0.005} mieDirectionalG={0.8} />

        {/* Clouds */}
        <Cloud position={[10, 12, -10]} speed={0.2} opacity={0.4} width={12} depth={4} segments={20} />
        <Cloud position={[-15, 14, -30]} speed={0.15} opacity={0.3} width={10} depth={3} segments={15} />
        <Cloud position={[5, 11, -50]} speed={0.25} opacity={0.35} width={14} depth={5} segments={18} />

        {/* Ocean */}
        <Ocean />

        {/* Clickable Islands */}
        {ISLANDS.map((island, i) => (
          <Island key={i} {...island} index={i} active={currentStep === i} currentStep={currentStep} onClick={onIslandClick} />
        ))}

        {/* Decorative rocks */}
        <Rocks />

        {/* Camera */}
        <CameraRig currentStep={currentStep} islands={ISLANDS} />
      </Canvas>
    </div>
  );
}
