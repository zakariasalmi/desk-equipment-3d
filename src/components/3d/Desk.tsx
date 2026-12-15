export const Desk: React.FC = () => {
  return (
    <group position={[0, 0, 0]}>
      {/* Desktop surface */}
      <mesh position={[0, 0.75, 0]} receiveShadow>
        <boxGeometry args={[2.5, 0.05, 1.2]} />
        <meshStandardMaterial
          color="#8B4513"
          metalness={0.1}
          roughness={0.8}
        />
      </mesh>

      {/* Desk legs */}
      <mesh position={[-1.1, 0.375, 0.5]} castShadow>
        <boxGeometry args={[0.08, 0.75, 0.08]} />
        <meshStandardMaterial color="#654321" metalness={0.2} roughness={0.9} />
      </mesh>
      <mesh position={[1.1, 0.375, 0.5]} castShadow>
        <boxGeometry args={[0.08, 0.75, 0.08]} />
        <meshStandardMaterial color="#654321" metalness={0.2} roughness={0.9} />
      </mesh>
      <mesh position={[-1.1, 0.375, -0.5]} castShadow>
        <boxGeometry args={[0.08, 0.75, 0.08]} />
        <meshStandardMaterial color="#654321" metalness={0.2} roughness={0.9} />
      </mesh>
      <mesh position={[1.1, 0.375, -0.5]} castShadow>
        <boxGeometry args={[0.08, 0.75, 0.08]} />
        <meshStandardMaterial color="#654321" metalness={0.2} roughness={0.9} />
      </mesh>
    </group>
  );
};
