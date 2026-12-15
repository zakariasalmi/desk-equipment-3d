import { useState, useEffect } from 'react';
import { Desk, Equipment, getEquipmentByDeskId } from '../../services/api';
import { EquipmentModal } from './EquipmentModal';
import { MultiEquipmentModal } from './MultiEquipmentModal';
import './InteractiveDeskView.css';

interface InteractiveDeskViewProps {
  desk: Desk;
  onEquipmentUpdate?: () => void;
}

type ComponentType = 'screen' | 'keyboard' | 'mouse' | 'headset' | 'chair' | 'desk' | 'unit';

interface HotspotArea {
  type: ComponentType;
  coords: { x: number; y: number; width: number; height: number };
  label: string;
}

export const InteractiveDeskView: React.FC<InteractiveDeskViewProps> = ({ desk, onEquipmentUpdate }) => {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<ComponentType | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showMultiModal, setShowMultiModal] = useState(false);
  const [hoveredComponent, setHoveredComponent] = useState<ComponentType | null>(null);
  const [imageError, setImageError] = useState(false);

  // Dynamically import images
  const getImagePath = () => {
    try {
      if (desk.deskType === 'all-in-one') {
        return new URL('../../assets/poste1.jpeg', import.meta.url).href;
      } else {
        return new URL('../../assets/poste2.jpeg', import.meta.url).href;
      }
    } catch (error) {
      setImageError(true);
      return '';
    }
  };

  // Définir les zones cliquables pour All-in-One (poste1)
  const hotspots1: HotspotArea[] = [
    { type: 'screen', coords: { x: 35, y: 10, width: 30, height: 35 }, label: 'Écran' },
    { type: 'keyboard', coords: { x: 20, y: 48, width: 60, height: 15 }, label: 'Bureau + Clavier + Souris' },
    { type: 'headset', coords: { x: 65, y: 12, width: 18, height: 18 }, label: 'Casque' },
    { type: 'chair', coords: { x: 10, y: 60, width: 25, height: 35 }, label: 'Chaise' },
  ];

  // Définir les zones cliquables pour Desktop (poste2)
  const hotspots2: HotspotArea[] = [
    { type: 'screen', coords: { x: 35, y: 8, width: 30, height: 35 }, label: 'Écran' },
    { type: 'unit', coords: { x: 10, y: 50, width: 15, height: 25 }, label: 'Unité Centrale' },
    { type: 'keyboard', coords: { x: 20, y: 48, width: 60, height: 15 }, label: 'Bureau + Clavier + Souris' },
    { type: 'headset', coords: { x: 65, y: 12, width: 18, height: 18 }, label: 'Casque' },
    { type: 'chair', coords: { x: 10, y: 65, width: 25, height: 30 }, label: 'Chaise' },
  ];

  const hotspots = desk.deskType === 'all-in-one' ? hotspots1 : hotspots2;

  useEffect(() => {
    loadEquipment();
  }, [desk.id]);

  const loadEquipment = async () => {
    try {
      const data = await getEquipmentByDeskId(desk.id);
      setEquipment(data);
    } catch (error) {
      console.error('Erreur lors du chargement des équipements:', error);
    }
  };

  const handleComponentClick = (componentType: ComponentType) => {
    // Si c'est le clavier (zone fusionnée), ouvrir le modal multiple
    if (componentType === 'keyboard') {
      setShowMultiModal(true);
    } else {
      setSelectedComponent(componentType);
      setShowModal(true);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setShowMultiModal(false);
    setSelectedComponent(null);
    loadEquipment();
    if (onEquipmentUpdate) {
      onEquipmentUpdate();
    }
  };

  const getEquipmentForComponent = (componentType: ComponentType): Equipment | undefined => {
    return equipment.find((eq) => eq.componentType === componentType);
  };

  const isComponentFilled = (componentType: ComponentType): boolean => {
    // Pour la zone fusionnée (keyboard), vérifier si au moins un des 3 composants est rempli
    if (componentType === 'keyboard') {
      return equipment.some((eq) => 
        eq.componentType === 'keyboard' || 
        eq.componentType === 'mouse' || 
        eq.componentType === 'desk'
      );
    }
    return equipment.some((eq) => eq.componentType === componentType);
  };

  return (
    <div className="interactive-desk-view">
      <div className="desk-header-info">
        <h2>
          {desk.deskType === 'all-in-one' ? '🖥️ Poste All-in-One' : '💻 Poste avec UC'}
        </h2>
        <div className="agent-info-box">
          <p><strong>Agent:</strong> {desk.agentName}</p>
          <p><strong>Bureau N°:</strong> {desk.deskNumber}</p>
        </div>
      </div>

      <div className="image-container">
        {imageError ? (
          <div className="image-placeholder">
            <div className="placeholder-content">
              <div className="placeholder-icon">{desk.deskType === 'all-in-one' ? '🖥️' : '💻'}</div>
              <h3>Image non disponible</h3>
              <p className="placeholder-text">
                Ajoutez <strong>{desk.deskType === 'all-in-one' ? 'poste1.jpeg' : 'poste2.jpeg'}</strong> dans <code>src/assets/</code>
              </p>
              <div className="placeholder-instructions">
                <p>📁 Chemin complet :</p>
                <code className="path-code">C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\{desk.deskType === 'all-in-one' ? 'poste1.jpeg' : 'poste2.jpeg'}</code>
                <p className="placeholder-note">
                  💡 Consultez <strong>AJOUTER_IMAGES.md</strong> pour le guide complet
                </p>
              </div>
            </div>
            
            {/* Zones cliquables même sans image */}
            <div className="placeholder-hotspots">
              <p className="placeholder-hotspots-title">Zones cliquables disponibles :</p>
              <div className="hotspot-buttons">
                {hotspots.map((hotspot) => {
                  const isFilled = isComponentFilled(hotspot.type);
                  return (
                    <button
                      key={hotspot.type}
                      className={`hotspot-button ${isFilled ? 'filled' : ''}`}
                      onClick={() => handleComponentClick(hotspot.type)}
                    >
                      {getComponentIcon(hotspot.type)} {hotspot.label}
                      {isFilled && <span className="check-icon">✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <>
            <img 
              src={getImagePath()} 
              alt={`Poste ${desk.deskType}`} 
              className="desk-image"
              onError={() => setImageError(true)}
            />
            
            {hotspots.map((hotspot) => {
              const isFilled = isComponentFilled(hotspot.type);
              const isHovered = hoveredComponent === hotspot.type;
              
              return (
                <div
                  key={hotspot.type}
                  className={`hotspot ${isFilled ? 'filled' : ''} ${isHovered ? 'hovered' : ''}`}
                  style={{
                    left: `${hotspot.coords.x}%`,
                    top: `${hotspot.coords.y}%`,
                    width: `${hotspot.coords.width}%`,
                    height: `${hotspot.coords.height}%`,
                  }}
                  onClick={() => handleComponentClick(hotspot.type)}
                  onMouseEnter={() => setHoveredComponent(hotspot.type)}
                  onMouseLeave={() => setHoveredComponent(null)}
                >
                  <div className="hotspot-label">
                    {isFilled ? '✓' : '+'} {hotspot.label}
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>

      <div className="equipment-summary">
        <h3>Composants Renseignés ({equipment.length})</h3>
        <div className="equipment-list-compact">
          {equipment.length === 0 ? (
            <p className="no-equipment">Cliquez sur les zones de l'image pour ajouter des équipements</p>
          ) : (
            equipment.map((eq) => (
              <div key={eq.id} className="equipment-chip">
                <span className="chip-icon">{getComponentIcon(eq.componentType)}</span>
                <span className="chip-text">
                  {eq.brand && `${eq.brand} `}
                  {eq.ref && `${eq.ref} `}
                  {eq.equipmentId && `#${eq.equipmentId}`}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {showModal && selectedComponent && (
        <EquipmentModal
          deskId={desk.id}
          componentType={selectedComponent}
          existingEquipment={getEquipmentForComponent(selectedComponent)}
          onClose={handleModalClose}
        />
      )}

      {showMultiModal && (
        <MultiEquipmentModal
          deskId={desk.id}
          onClose={handleModalClose}
          onUpdate={() => {
            loadEquipment();
            if (onEquipmentUpdate) {
              onEquipmentUpdate();
            }
          }}
        />
      )}
    </div>
  );
};

const getComponentIcon = (type: ComponentType): string => {
  const icons: Record<ComponentType, string> = {
    screen: '🖥️',
    unit: '💾',
    keyboard: '⌨️',
    mouse: '🖱️',
    headset: '🎧',
    chair: '🪑',
    desk: '🗄️',
  };
  return icons[type] || '📦';
};
