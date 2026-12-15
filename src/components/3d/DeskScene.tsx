import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
import { Desk } from './Desk';
import { AllInOneComputer } from './AllInOneComputer';
import { DesktopComputer } from './DesktopComputer';
import { Keyboard } from './Keyboard';
import { Mouse } from './Mouse';
import { Headset } from './Headset';
import { Chair } from './Chair';
import { useEquipmentStore, Equipment } from '../../store/equipmentStore';

interface DeskSceneProps {
  agentId: string;
}

export const DeskScene: React.FC<DeskSceneProps> = ({ agentId }) => {
  const { getAgentById, selectedEquipment, setSelectedEquipment } = useEquipmentStore();
  const agent = getAgentById(agentId);

  const handleEquipmentClick = (equipment: Equipment) => {
    setSelectedEquipment(equipment);
  };

  const getEquipmentByType = (type: Equipment['type']) => {
    return agent?.equipment.find((eq) => eq.type === type);
  };

  const computerEquipment = getEquipmentByType('all-in-one') || getEquipmentByType('desktop');
  const keyboardEquipment = getEquipmentByType('keyboard');
  const mouseEquipment = getEquipmentByType('mouse');
  const headsetEquipment = getEquipmentByType('headset');
  const chairEquipment = getEquipmentByType('chair');

  return (
    <div style={{ width: '100%', height: '100%', background: '#1a1a2e' }}>
      <Canvas
        camera={{ position: [3, 2, 3], fov: 50 }}
        shadows
        style={{ background: 'linear-gradient(to bottom, #2c3e50, #34495e)' }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[5, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-far={50}
            shadow-camera-left={-10}
            shadow-camera-right={10}
            shadow-camera-top={10}
            shadow-camera-bottom={-10}
          />
          <pointLight position={[-5, 5, -5]} intensity={0.5} />

          {/* Environment */}
          <Environment preset="city" />

          {/* Desk */}
          <Desk />

          {/* Computer - All-in-One or Desktop */}
          {computerEquipment && computerEquipment.type === 'all-in-one' && (
            <AllInOneComputer
              position={[0, 0.775, -0.2]}
              equipment={computerEquipment}
              onClick={handleEquipmentClick}
              isSelected={selectedEquipment?.id === computerEquipment.id}
            />
          )}

          {computerEquipment && computerEquipment.type === 'desktop' && (
            <DesktopComputer
              position={[0.3, 0.775, -0.2]}
              equipment={computerEquipment}
              onClick={handleEquipmentClick}
              isSelected={selectedEquipment?.id === computerEquipment.id}
            />
          )}

          {/* Keyboard */}
          {keyboardEquipment && (
            <Keyboard
              position={[0, 0.775, 0.2]}
              equipment={keyboardEquipment}
              onClick={handleEquipmentClick}
              isSelected={selectedEquipment?.id === keyboardEquipment.id}
            />
          )}

          {/* Mouse */}
          {mouseEquipment && (
            <Mouse
              position={[0.5, 0.775, 0.2]}
              equipment={mouseEquipment}
              onClick={handleEquipmentClick}
              isSelected={selectedEquipment?.id === mouseEquipment.id}
            />
          )}

          {/* Headset */}
          {headsetEquipment && (
            <Headset
              position={[-0.8, 0.95, -0.3]}
              equipment={headsetEquipment}
              onClick={handleEquipmentClick}
              isSelected={selectedEquipment?.id === headsetEquipment.id}
            />
          )}

          {/* Chair */}
          {chairEquipment && (
            <Chair
              position={[0, 0, 1.2]}
              equipment={chairEquipment}
              onClick={handleEquipmentClick}
              isSelected={selectedEquipment?.id === chairEquipment.id}
            />
          )}

          {/* Contact Shadows */}
          <ContactShadows
            position={[0, 0, 0]}
            opacity={0.5}
            scale={10}
            blur={2}
            far={4}
          />

          {/* Controls */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={2}
            maxDistance={8}
            maxPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
