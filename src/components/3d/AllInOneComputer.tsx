import { useRef } from 'react';
import { Mesh } from 'three';
import { Equipment } from '../../store/equipmentStore';

interface AllInOneComputerProps {
  position: [number, number, number];
  equipment: Equipment;
  onClick: (equipment: Equipment) => void;
  isSelected: boolean;
}

export const AllInOneComputer: React.FC<AllInOneComputerProps> = ({
  position,
  equipment,
  onClick,
  isSelected,
}) => {
  const meshRef = useRef<Mesh>(null);

  return (
    <group position={position}>
      {/* Base/Stand */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.4, 0.1, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Stand pole */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.6, 16]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Monitor/Computer integrated unit */}
      <mesh
        ref={meshRef}
        position={[0, 0.8, 0]}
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
        <boxGeometry args={[1.2, 0.8, 0.1]} />
        <meshStandardMaterial
          color={isSelected ? '#4a90e2' : '#1a1a1a'}
          metalness={0.6}
          roughness={0.3}
          emissive={isSelected ? '#4a90e2' : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>

      {/* Screen */}
      <mesh position={[0, 0.8, 0.051]}>
        <boxGeometry args={[1.1, 0.7, 0.01]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Screen active area */}
      <mesh position={[0, 0.8, 0.052]}>
        <boxGeometry args={[1.05, 0.65, 0.01]} />
        <meshStandardMaterial
          color="#1e3a5f"
          emissive="#1e3a5f"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
};
