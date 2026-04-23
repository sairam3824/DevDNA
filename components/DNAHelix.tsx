'use client';

import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Skill } from '@/lib/scoring';
import { CATEGORY_COLORS } from '@/lib/constants';

interface DNAHelixProps {
  skills: Skill[];
  interactive?: boolean;
}

function HelixStructure({ skills }: { skills: Skill[] }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  const helixData = useMemo(() => {
    const data: Array<{
      position: [number, number, number];
      skill: Skill;
      color: string;
      size: number;
    }> = [];

    const topSkills = skills.slice(0, 40); // Limit to 40 for performance
    const radius = 3;
    const height = 15;
    const turns = 3;

    topSkills.forEach((skill, i) => {
      const t = i / topSkills.length;
      const angle = t * Math.PI * 2 * turns;
      const y = (t - 0.5) * height;
      
      // Create double helix
      const strand = i % 2;
      const strandAngle = angle + (strand * Math.PI);
      
      const x = Math.cos(strandAngle) * radius;
      const z = Math.sin(strandAngle) * radius;
      
      const size = 0.1 + (skill.score / 100) * 0.3;
      const color = CATEGORY_COLORS[skill.category as keyof typeof CATEGORY_COLORS] || '#888888';

      data.push({
        position: [x, y, z],
        skill,
        color,
        size,
      });
    });

    return data;
  }, [skills]);

  return (
    <group ref={groupRef}>
      {helixData.map((node, i) => (
        <group key={i} position={node.position}>
          <Sphere
            args={[node.size, 16, 16]}
            onPointerOver={() => setHoveredSkill(node.skill.name)}
            onPointerOut={() => setHoveredSkill(null)}
          >
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={hoveredSkill === node.skill.name ? 0.8 : 0.3}
              metalness={0.8}
              roughness={0.2}
            />
          </Sphere>
          
          {hoveredSkill === node.skill.name && (
            <Html distanceFactor={10}>
              <div className="bg-black/90 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap pointer-events-none">
                <div className="font-bold">{node.skill.name}</div>
                <div className="text-xs text-gray-400">
                  Score: {node.skill.score} • {node.skill.repos.length} repos
                </div>
              </div>
            </Html>
          )}
        </group>
      ))}

      {/* Connecting strands */}
      {helixData.map((node, i) => {
        if (i < helixData.length - 2 && i % 2 === 0) {
          const next = helixData[i + 2];
          const points = new Float32Array([
            ...node.position,
            ...next.position,
          ]);
          return (
            <line key={`line-${i}`}>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  args={[points, 3]}
                />
              </bufferGeometry>
              <lineBasicMaterial color="#444444" opacity={0.3} transparent />
            </line>
          );
        }
        return null;
      })}

      {/* Floating particles */}
      <Particles count={50} />
    </group>
  );
}

function Particles({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y += 0.001;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particlesPosition, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#8B5CF6"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function DNAHelix({ skills, interactive = true }: DNAHelixProps) {
  return (
    <div className="w-full h-[600px] relative">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 50 }}
        className="bg-gradient-to-b from-black via-purple-950/20 to-black"
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8B5CF6" />
        
        <HelixStructure skills={skills} />
        
        {interactive && <OrbitControls enableZoom enablePan={false} />}
      </Canvas>
    </div>
  );
}
