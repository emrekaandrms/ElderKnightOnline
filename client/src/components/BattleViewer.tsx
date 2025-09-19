import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, OrbitControls } from "@react-three/drei";
import type { BattleLog } from "../types";
import type { Mesh, Material } from "three";

interface Props {
  log: BattleLog | null;
}

export function BattleViewer({ log }: Props) {
  const [activeTurn, setActiveTurn] = useState(0);

  useEffect(() => {
    if (!log?.turns?.length) {
      setActiveTurn(0);
      return undefined;
    }
    setActiveTurn(0);
    const interval = setInterval(() => {
      setActiveTurn((prev) => {
        const next = prev + 1;
        return next >= log.turns.length ? 0 : next;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [log]);

  const heroName = log?.hero.name ?? "Hero";
  const enemyName = log?.enemy.name ?? "";
  const heroActive = useMemo(() => log && log.turns[activeTurn]?.actor === heroName, [log, activeTurn, heroName]);
  const enemyActive = useMemo(() => log && log.turns[activeTurn]?.actor === enemyName, [log, activeTurn, enemyName]);

  return (
    <section className="panel battle-panel">
      <header className="panel-header">
        <div>
          <h2>Battle Theater</h2>
          {log ? <p className="subtitle">{log.hero.name} vs {log.enemy.name}</p> : <p className="subtitle">Trigger a battle to visualize the clash.</p>}
        </div>
        {log && <div className={`badge outcome-${log.outcome}`}>{log.outcome.toUpperCase()}</div>}
      </header>
      <div className="battle-stage">
        {log ? (
          <Canvas camera={{ position: [0, 4, 7], fov: 45 }}>
            <color attach="background" args={["#05060a"]} />
            <ambientLight intensity={0.4} />
            <spotLight position={[5, 10, 5]} angle={0.45} intensity={1.2} penumbra={0.5} />
            <BattleGround />
            <Fighter label={heroName} position={[-2.5, 0.4, 0]} color="#7cc6fe" active={!!heroActive} />
            <Fighter label={enemyName} position={[2.5, 0.4, 0]} color="#f97378" active={!!enemyActive} />
            <OrbitControls enablePan={false} enableZoom={false} maxPolarAngle={Math.PI / 2.2} />
          </Canvas>
        ) : (
          <div className="battle-placeholder">Start a battle to populate the arena.</div>
        )}
      </div>
      {log && (
        <div className="turn-log">
          <h3>Turn Log</h3>
          <ul>
            {log.turns.map((turn, index) => (
              <li key={`${turn.actor}-${index}`} className={index === activeTurn ? "active-turn" : undefined}>
                <strong>{turn.actor}</strong> {turn.action} for <span>{turn.value}</span> dmg → <em>{turn.target}</em> ({turn.remainingHp} hp)
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

interface FighterProps {
  position: [number, number, number];
  color: string;
  active: boolean;
  label: string;
}

function Fighter({ position, color, active, label }: FighterProps) {
  const meshRef = useRef<Mesh>(null);
  const glowRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current || !glowRef.current) return;
    meshRef.current.rotation.y += 0.01;
    const lift = active ? Math.sin(state.clock.getElapsedTime() * 6) * 0.15 + 0.45 : 0.35;
    meshRef.current.position.y = lift;
    const material = glowRef.current.material as Material & { opacity?: number };
    if ("opacity" in material && typeof material.opacity === "number") {
      material.opacity = active ? 0.85 : 0.2;
      material.needsUpdate = true;
    }
  });

  return (
    <group>
      <mesh ref={glowRef} position={[position[0], 0.05, position[2]]}>
        <cylinderGeometry args={[1.1, 1.1, 0.02, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.2} />
      </mesh>
      <mesh ref={meshRef} position={position} scale={active ? 1.15 : 1}>
        <capsuleGeometry args={[0.6, 0.6, 4, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 1.2 : 0.3} metalness={0.2} roughness={0.4} />
      </mesh>
      <Text position={[position[0], 1.1, position[2]]} fontSize={0.3} color="#ffffff" anchorX="center" anchorY="middle">
        {label}
      </Text>
    </group>
  );
}

function BattleGround() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[6, 48]} />
        <meshStandardMaterial color="#111826" metalness={0.2} roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[3, 3.4, 40]} />
        <meshBasicMaterial color="#3f51b5" />
      </mesh>
    </group>
  );
}
