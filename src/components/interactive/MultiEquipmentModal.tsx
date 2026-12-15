import { useState, useEffect } from 'react';
import { Equipment, getEquipmentByDeskId } from '../../services/api';
import { EquipmentModal } from './EquipmentModal';
import './MultiEquipmentModal.css';

type ComponentType = 'screen' | 'keyboard' | 'mouse' | 'headset' | 'chair' | 'desk' | 'unit';

interface MultiEquipmentModalProps {
  deskId: string;
  onClose: () => void;
  onUpdate: () => void;
}

export const MultiEquipmentModal: React.FC<MultiEquipmentModalProps> = ({
  deskId,
  onClose,
  onUpdate,
}) => {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<ComponentType | null>(null);
  const [showEquipmentModal, setShowEquipmentModal] = useState(false);

  useEffect(() => {
    loadEquipment();
  }, [deskId]);

  const loadEquipment = async () => {
    try {
      const data = await getEquipmentByDeskId(deskId);
      setEquipment(data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const getEquipmentForComponent = (type: ComponentType): Equipment | undefined => {
    return equipment.find((eq) => eq.componentType === type);
  };

  const handleComponentClick = (type: ComponentType) => {
    setSelectedComponent(type);
    setShowEquipmentModal(true);
  };

  const handleEquipmentModalClose = () => {
    setShowEquipmentModal(false);
    setSelectedComponent(null);
    loadEquipment();
    onUpdate();
  };

  const components: { type: ComponentType; label: string; icon: string }[] = [
    { type: 'desk', label: 'Bureau', icon: '🗄️' },
    { type: 'keyboard', label: 'Clavier', icon: '⌨️' },
    { type: 'mouse', label: 'Souris', icon: '🖱️' },
  ];

  return (
    <>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content multi-equipment-modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>🗄️ Bureau + Périphériques</h2>
            <button className="btn-close" onClick={onClose}>
              ✕
            </button>
          </div>

          <div className="multi-equipment-content">
            <p className="multi-equipment-desc">
              Sélectionnez le composant à renseigner :
            </p>

            <div className="component-grid">
              {components.map((component) => {
                const existingEquipment = getEquipmentForComponent(component.type);
                const isFilled = !!existingEquipment;

                return (
                  <button
                    key={component.type}
                    className={`component-card ${isFilled ? 'filled' : ''}`}
                    onClick={() => handleComponentClick(component.type)}
                  >
                    <div className="component-icon">{component.icon}</div>
                    <div className="component-label">{component.label}</div>
                    {isFilled && (
                      <div className="component-status">
                        <span className="status-icon">✓</span>
                        <span className="status-text">Renseigné</span>
                      </div>
                    )}
                    {!isFilled && (
                      <div className="component-status empty">
                        <span className="status-text">À renseigner</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="multi-equipment-summary">
              <h4>Résumé :</h4>
              <ul>
                {components.map((component) => {
                  const existingEquipment = getEquipmentForComponent(component.type);
                  return (
                    <li key={component.type}>
                      {component.icon} <strong>{component.label}:</strong>{' '}
                      {existingEquipment ? (
                        <span className="summary-filled">
                          {existingEquipment.brand && `${existingEquipment.brand} `}
                          {existingEquipment.ref && `${existingEquipment.ref} `}
                          {existingEquipment.equipmentId && `#${existingEquipment.equipmentId}`}
                        </span>
                      ) : (
                        <span className="summary-empty">Non renseigné</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="multi-equipment-actions">
              <button className="btn-secondary" onClick={onClose}>
                Fermer
              </button>
            </div>
          </div>
        </div>
      </div>

      {showEquipmentModal && selectedComponent && (
        <EquipmentModal
          deskId={deskId}
          componentType={selectedComponent}
          existingEquipment={getEquipmentForComponent(selectedComponent)}
          onClose={handleEquipmentModalClose}
        />
      )}
    </>
  );
};
