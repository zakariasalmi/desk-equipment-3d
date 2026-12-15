import { useEquipmentStore } from '../../store/equipmentStore';
import { DeskScene } from '../3d/DeskScene';
import { EquipmentInfoPanel } from './EquipmentInfoPanel';
import './DeskViewer.css';

export const DeskViewer: React.FC = () => {
  const { agents, selectedAgentId, setSelectedAgent } = useEquipmentStore();

  if (agents.length === 0) {
    return (
      <div className="desk-viewer">
        <div className="empty-state-viewer">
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
    <div className="desk-viewer">
      <div className="viewer-header">
        <div className="agent-selector">
          <label htmlFor="agent-select">Agent:</label>
          <select
            id="agent-select"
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

        <div className="viewer-info">
          <span className="equipment-count">
            📦 {currentAgent.equipment.length} équipements
          </span>
        </div>
      </div>

      <div className="viewer-content">
        <div className="scene-container">
          <DeskScene agentId={currentAgent.id} />
        </div>
        <EquipmentInfoPanel />
      </div>

      <div className="viewer-instructions">
        <p>🖱️ Cliquez et faites glisser pour faire pivoter | 🔍 Molette pour zoomer | ✋ Clic droit pour déplacer</p>
      </div>
    </div>
  );
};
