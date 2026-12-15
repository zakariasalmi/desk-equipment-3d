import { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useEquipmentStore, Agent } from '../../store/equipmentStore';
import './BadgeCard.css';

interface BadgeCardProps {
  agent: Agent;
}

export const BadgeCard: React.FC<BadgeCardProps> = ({ agent }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const qrData = JSON.stringify({
    agentId: agent.id,
    agentName: agent.name,
    equipment: agent.equipment.map((eq) => ({
      type: eq.type,
      ref: eq.ref,
      brand: eq.brand,
    })),
    generatedAt: new Date().toISOString(),
  });

  return (
    <div className="badge-card-container">
      <div className="badge-actions no-print">
        <button className="btn-primary" onClick={handlePrint}>
          🖨️ Imprimer la Carte
        </button>
      </div>

      <div className="badge-card" ref={cardRef}>
        <div className="badge-header">
          <h1>Carte de Bureau</h1>
          <div className="badge-logo">🏢</div>
        </div>

        <div className="badge-body">
          <div className="agent-section">
            <div className="agent-avatar">👤</div>
            <div className="agent-details">
              <h2>{agent.name}</h2>
              <p className="agent-id">ID: {agent.id}</p>
            </div>
          </div>

          <div className="equipment-section">
            <h3>Équipements Assignés</h3>
            <div className="equipment-grid">
              {agent.equipment.map((eq) => (
                <div key={eq.id} className="equipment-card-item">
                  <div className="equipment-icon">{getEquipmentIcon(eq.type)}</div>
                  <div className="equipment-details">
                    <span className="equipment-type-label">
                      {getEquipmentLabel(eq.type)}
                    </span>
                    <span className="equipment-brand">{eq.brand}</span>
                    <span className="equipment-ref">Réf: {eq.ref}</span>
                  </div>
                </div>
              ))}
            </div>

            {agent.equipment.length === 0 && (
              <p className="no-equipment-message">Aucun équipement assigné</p>
            )}
          </div>

          <div className="qr-section">
            <div className="qr-container">
              <QRCodeSVG
                value={qrData}
                size={180}
                level="H"
                includeMargin={true}
              />
            </div>
            <p className="qr-label">Scanner pour voir les détails</p>
          </div>
        </div>

        <div className="badge-footer">
          <p>Généré le {new Date().toLocaleDateString('fr-FR')}</p>
        </div>
      </div>
    </div>
  );
};

export const BadgeCardSelector: React.FC = () => {
  const { agents, selectedAgentId, setSelectedAgent } = useEquipmentStore();

  if (agents.length === 0) {
    return (
      <div className="badge-selector">
        <div className="empty-state">
          <h2>Aucun agent disponible</h2>
          <p>Veuillez ajouter un agent depuis le panneau d'administration</p>
        </div>
      </div>
    );
  }

  const currentAgent = selectedAgentId
    ? agents.find((a) => a.id === selectedAgentId)
    : agents[0];

  if (!currentAgent) {
    return null;
  }

  return (
    <div className="badge-selector">
      <div className="selector-header">
        <h2>Génération de Carte de Bureau</h2>
        <div className="agent-selector-inline">
          <label htmlFor="badge-agent-select">Sélectionner un agent:</label>
          <select
            id="badge-agent-select"
            value={currentAgent.id}
            onChange={(e) => setSelectedAgent(e.target.value)}
          >
            {agents.map((agent) => (
              <option key={agent.id} value={agent.id}>
                {agent.name} ({agent.id})
              </option>
            ))}
          </select>
        </div>
      </div>

      <BadgeCard agent={currentAgent} />
    </div>
  );
};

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
    'all-in-one': 'All-in-One',
    'desktop': 'PC Bureau',
    'keyboard': 'Clavier',
    'mouse': 'Souris',
    'headset': 'Casque',
    'chair': 'Chaise',
  };
  return labels[type] || type;
};
