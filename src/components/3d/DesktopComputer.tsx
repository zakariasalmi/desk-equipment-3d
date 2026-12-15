import { useRef } from 'react';
import { Mesh } from 'three';
import { Equipment } from '../../store/equipmentStore';

interface DesktopComputerProps {
  position: [number, number, number];
  equipment: Equipment;
  onClick: (equipment: Equipment) => void;
  isSelected: boolean;
}

export const DesktopComputer: React.FC<DesktopComputerProps> = ({
  position,
  equipment,
  onClick,
  isSelected,
}) => {
  const meshRef = useRef<Mesh>(null);

  return (
    <group position={position}>
      {/* Monitor Stand */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 0.05, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Monitor Pole */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.5, 16]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Monitor */}
      <mesh
        position={[0, 0.65, 0]}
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
        <boxGeometry args={[1.0, 0.65, 0.08]} />
        <meshStandardMaterial
          color={isSelected ? '#4a90e2' : '#1a1a1a'}
          metalness={0.6}
          roughness={0.3}
          emissive={isSelected ? '#4a90e2' : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>

      {/* Monitor Screen */}
      <mesh position={[0, 0.65, 0.041]}>
        <boxGeometry args={[0.95, 0.6, 0.01]} />
        <meshStandardMaterial
          color="#1e3a5f"
          emissive="#1e3a5f"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* PC Unit (Tour) */}
      <mesh
        ref={meshRef}
        position={[-0.8, 0.25, 0]}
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
        <boxGeometry args={[0.2, 0.5, 0.45]} />
        <meshStandardMaterial
          color={isSelected ? '#4a90e2' : '#2a2a2a'}
          metalness={0.7}
          roughness={0.3}
          emissive={isSelected ? '#4a90e2' : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>

      {/* PC Front panel */}
      <mesh position={[-0.8, 0.25, 0.226]}>
        <boxGeometry args={[0.18, 0.48, 0.01]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Power button */}
      <mesh position={[-0.8, 0.45, 0.232]}>
        <circleGeometry args={[0.02, 32]} />
        <meshStandardMaterial
          color="#00ff00"
          emissive="#00ff00"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
};
