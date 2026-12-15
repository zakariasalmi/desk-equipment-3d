import { useRef } from 'react';
import { Mesh } from 'three';
import { Equipment } from '../../store/equipmentStore';

interface KeyboardProps {
  position: [number, number, number];
  equipment: Equipment;
  onClick: (equipment: Equipment) => void;
  isSelected: boolean;
}

export const Keyboard: React.FC<KeyboardProps> = ({
  position,
  equipment,
  onClick,
  isSelected,
}) => {
  const meshRef = useRef<Mesh>(null);

  return (
    <group position={position}>
      {/* Keyboard base */}
      <mesh
        ref={meshRef}
        position={[0, 0.01, 0]}
        rotation={[-Math.PI * 0.05, 0, 0]}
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
        <boxGeometry args={[0.45, 0.02, 0.15]} />
        <meshStandardMaterial
          color={isSelected ? '#4a90e2' : '#2a2a2a'}
          metalness={0.6}
          roughness={0.4}
          emissive={isSelected ? '#4a90e2' : '#000000'}
          emissiveIntensity={isSelected ? 0.5 : 0}
        />
      </mesh>

      {/* Keys representation (simplified) */}
      {Array.from({ length: 12 }).map((_, i) =>
        Array.from({ length: 4 }).map((_, j) => (
          <mesh
            key={`key-${i}-${j}`}
            position={[
              -0.18 + i * 0.033,
              0.025,
              -0.045 + j * 0.033,
            ]}
            rotation={[-Math.PI * 0.05, 0, 0]}
          >
            <boxGeometry args={[0.028, 0.008, 0.028]} />
            <meshStandardMaterial
              color="#1a1a1a"
              metalness={0.5}
              roughness={0.6}
            />
          </mesh>
        ))
      )}
    </group>
  );
};
