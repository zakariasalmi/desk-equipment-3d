import { useRef } from 'react';
import { Mesh } from 'three';
import { Equipment } from '../../store/equipmentStore';

interface MouseProps {
  position: [number, number, number];
  equipment: Equipment;
  onClick: (equipment: Equipment) => void;
  isSelected: boolean;
}

export const Mouse: React.FC<MouseProps> = ({
  position,
  equipment,
  onClick,
  isSelected,
}) => {
  const meshRef = useRef<Mesh>(null);

  return (
    <group position={position}>
      {/* Mouse body */}
      <mesh
        ref={meshRef}
        position={[0, 0.015, 0]}
        rotation={[0, 0, 0]}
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
        <boxGeometry args={[0.06, 0.03, 0.09]} />
        <meshStandardMaterial
          color={isSelected ? '#4a90e2' : '#1a1a1a'}
          metalness={0.7}
          roughness={0.3}
          emissive={isSelected ? '#4a90e2' : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>

      {/* Mouse top (rounded) */}
      <mesh position={[0, 0.03, 0]} castShadow>
        <sphereGeometry args={[0.04, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color={isSelected ? '#4a90e2' : '#1a1a1a'}
          metalness={0.7}
          roughness={0.3}
          emissive={isSelected ? '#4a90e2' : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>

      {/* Scroll wheel */}
      <mesh position={[0, 0.032, 0.005]}>
        <cylinderGeometry args={[0.008, 0.008, 0.015, 16]} />
        <meshStandardMaterial color="#555555" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
};
