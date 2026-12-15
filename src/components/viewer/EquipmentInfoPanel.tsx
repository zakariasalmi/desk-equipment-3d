import { useEquipmentStore } from '../../store/equipmentStore';
import './EquipmentInfoPanel.css';

export const EquipmentInfoPanel: React.FC = () => {
  const { selectedEquipment, setSelectedEquipment } = useEquipmentStore();

  if (!selectedEquipment) {
    return (
      <div className="info-panel empty">
        <p>Cliquez sur un équipement pour voir ses détails</p>
      </div>
    );
  }

  const getEquipmentIcon = (type: string): string => {
    const icons: Record<string, string> = {
      'all-in-one': '🖥️',
      'desktop': '💻',
      'keyboard': '⌨️',
      'mouse': '🖱️',
      'headset': '🎧',
      'chair': '🪑',
    };
    return icons[type] || '📦';
  };

  const getEquipmentLabel = (type: string): string => {
    const labels: Record<string, string> = {
      'all-in-one': 'Ordinateur All-in-One',
      'desktop': 'PC de Bureau',
      'keyboard': 'Clavier',
      'mouse': 'Souris',
      'headset': 'Casque',
      'chair': 'Chaise',
    };
    return labels[type] || type;
  };

  return (
    <div className="info-panel">
      <div className="info-panel-header">
        <h3>
          {getEquipmentIcon(selectedEquipment.type)} {getEquipmentLabel(selectedEquipment.type)}
        </h3>
        <button
          className="btn-close-panel"
          onClick={() => setSelectedEquipment(null)}
        >
          ✕
        </button>
      </div>

      <div className="info-panel-content">
        <div className="info-item">
          <label>Référence:</label>
          <span className="info-value">{selectedEquipment.ref}</span>
        </div>

        <div className="info-item">
          <label>Marque:</label>
          <span className="info-value">{selectedEquipment.brand}</span>
        </div>

        <div className="info-item">
          <label>Agent:</label>
          <span className="info-value">{selectedEquipment.agentName}</span>
        </div>

        <div className="info-item">
          <label>ID Agent:</label>
          <span className="info-value">{selectedEquipment.agentId}</span>
        </div>
      </div>
    </div>
  );
};
