import { useRef } from 'react';
import { Mesh } from 'three';
import { Equipment } from '../../store/equipmentStore';

interface ChairProps {
  position: [number, number, number];
  equipment: Equipment;
  onClick: (equipment: Equipment) => void;
  isSelected: boolean;
}

export const Chair: React.FC<ChairProps> = ({
  position,
  equipment,
  onClick,
  isSelected,
}) => {
  const meshRef = useRef<Mesh>(null);

  return (
    <group position={position}>
      {/* Chair base (5-star base) */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh
          key={`base-${i}`}
          position={[
            Math.cos((i * Math.PI * 2) / 5) * 0.25,
            0.02,
            Math.sin((i * Math.PI * 2) / 5) * 0.25,
          ]}
          rotation={[0, (i * Math.PI * 2) / 5, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.02, 0.03, 0.04, 8]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}

      {/* Center column */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 16]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Seat */}
      <mesh
        ref={meshRef}
        position={[0, 0.42, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onClick(equipment);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default';
        }}
        castShadow
      >
        <cylinderGeometry args={[0.25, 0.22, 0.08, 32]} />
        <meshStandardMaterial
          color={isSelected ? '#4a90e2' : '#1a1a1a'}
          metalness={0.4}
          roughness={0.6}
          emissive={isSelected ? '#4a90e2' : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>

      {/* Backrest support */}
      <mesh position={[0, 0.6, -0.2]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 16]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Backrest */}
      <mesh
        position={[0, 0.75, -0.22]}
        onClick={(e) => {
          e.stopPropagation();
          onClick(equipment);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default';
        }}
        castShadow
      >
        <boxGeometry args={[0.35, 0.5, 0.05]} />
        <meshStandardMaterial
          color={isSelected ? '#4a90e2' : '#1a1a1a'}
          metalness={0.4}
          roughness={0.6}
          emissive={isSelected ? '#4a90e2' : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>

      {/* Armrests */}
      <mesh position={[-0.22, 0.52, -0.05]} castShadow>
        <boxGeometry args={[0.05, 0.05, 0.25]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0.22, 0.52, -0.05]} castShadow>
        <boxGeometry args={[0.05, 0.05, 0.25]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
};
