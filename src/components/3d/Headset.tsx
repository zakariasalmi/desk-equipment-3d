import { useRef } from 'react';
import { Mesh } from 'three';
import { Equipment } from '../../store/equipmentStore';

interface HeadsetProps {
  position: [number, number, number];
  equipment: Equipment;
  onClick: (equipment: Equipment) => void;
  isSelected: boolean;
}

export const Headset: React.FC<HeadsetProps> = ({
  position,
  equipment,
  onClick,
  isSelected,
}) => {
  const meshRef = useRef<Mesh>(null);

  return (
    <group position={position}>
      {/* Headband */}
      <mesh
        ref={meshRef}
        position={[0, 0.15, 0]}
        rotation={[0, 0, Math.PI / 2]}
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
        <torusGeometry args={[0.12, 0.012, 16, 32, Math.PI]} />
        <meshStandardMaterial
          color={isSelected ? '#4a90e2' : '#1a1a1a'}
          metalness={0.6}
          roughness={0.4}
          emissive={isSelected ? '#4a90e2' : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>

      {/* Left ear cup */}
      <mesh position={[-0.12, 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 0.03, 32]} />
        <meshStandardMaterial
          color={isSelected ? '#4a90e2' : '#1a1a1a'}
          metalness={0.6}
          roughness={0.4}
          emissive={isSelected ? '#4a90e2' : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>

      {/* Left ear cushion */}
      <mesh position={[-0.12, 0.08, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.02, 32]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.3} roughness={0.8} />
      </mesh>

      {/* Right ear cup */}
      <mesh position={[0.12, 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 0.03, 32]} />
        <meshStandardMaterial
          color={isSelected ? '#4a90e2' : '#1a1a1a'}
          metalness={0.6}
          roughness={0.4}
          emissive={isSelected ? '#4a90e2' : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>

      {/* Right ear cushion */}
      <mesh position={[0.12, 0.08, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.02, 32]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.3} roughness={0.8} />
      </mesh>

      {/* Microphone boom */}
      <mesh position={[-0.12, 0.08, 0.045]} rotation={[0, 0, -Math.PI / 6]}>
        <cylinderGeometry args={[0.005, 0.005, 0.1, 8]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Microphone */}
      <mesh position={[-0.165, 0.045, 0.07]}>
        <sphereGeometry args={[0.01, 16, 16]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
};
