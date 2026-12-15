import { useState } from 'react';
import { useEquipmentStore, Agent } from '../../store/equipmentStore';
import { sampleAgents } from '../../store/sampleData';
import { AgentForm } from './AgentForm';
import { EquipmentForm } from './EquipmentForm';
import './AdminPanel.css';

export const AdminPanel: React.FC = () => {
  const { agents, deleteAgent, selectedAgentId, setSelectedAgent, addAgent } = useEquipmentStore();
  const [showAgentForm, setShowAgentForm] = useState(false);
  const [showEquipmentForm, setShowEquipmentForm] = useState(false);
  const [editingAgent, setEditingAgent] = useState<Agent | null>(null);

  const handleEditAgent = (agent: Agent) => {
    setEditingAgent(agent);
    setShowAgentForm(true);
  };

  const handleAddAgent = () => {
    setEditingAgent(null);
    setShowAgentForm(true);
  };

  const handleDeleteAgent = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet agent et tous ses équipements ?')) {
      deleteAgent(id);
    }
  };

  const handleAgentFormClose = () => {
    setShowAgentForm(false);
    setEditingAgent(null);
  };

  const handleLoadSampleData = () => {
    if (agents.length > 0) {
      const confirmed = window.confirm(
        'Charger les données d\'exemple remplacera tous les agents existants. Continuer ?'
      );
      if (!confirmed) return;
    }

    sampleAgents.forEach((agent) => {
      addAgent(agent);
    });

    alert('Données d\'exemple chargées avec succès ! 3 agents ont été ajoutés.');
  };

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>🛠️ Administration des Équipements</h1>
        <div className="admin-actions">
          {agents.length === 0 && (
            <button className="btn-secondary" onClick={handleLoadSampleData}>
              📦 Charger Données Exemple
            </button>
          )}
          <button className="btn-primary" onClick={handleAddAgent}>
            + Ajouter un Agent
          </button>
        </div>
      </div>

      <div className="agents-list">
        {agents.length === 0 ? (
          <div className="empty-state">
            <p>Aucun agent enregistré</p>
            <p className="empty-state-hint">Cliquez sur "Ajouter un Agent" pour commencer</p>
          </div>
        ) : (
          agents.map((agent) => (
            <div
              key={agent.id}
              className={`agent-card ${selectedAgentId === agent.id ? 'selected' : ''}`}
            >
              <div className="agent-card-header">
                <h3>👤 {agent.name}</h3>
                <div className="agent-actions">
                  <button
                    className="btn-secondary"
                    onClick={() => setSelectedAgent(agent.id)}
                  >
                    Voir 3D
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={() => handleEditAgent(agent)}
                  >
                    ✏️ Modifier
                  </button>
                  <button
                    className="btn-danger"
                    onClick={() => handleDeleteAgent(agent.id)}
                  >
                    🗑️ Supprimer
                  </button>
                </div>
              </div>

              <div className="agent-info">
                <p><strong>ID:</strong> {agent.id}</p>
                <p><strong>Équipements:</strong> {agent.equipment.length}</p>
              </div>

              <div className="equipment-list">
                <div className="equipment-list-header">
                  <h4>Équipements</h4>
                  <button
                    className="btn-small"
                    onClick={() => {
                      setSelectedAgent(agent.id);
                      setShowEquipmentForm(true);
                    }}
                  >
                    + Ajouter
                  </button>
                </div>

                {agent.equipment.length === 0 ? (
                  <p className="no-equipment">Aucun équipement</p>
                ) : (
                  <ul className="equipment-items">
                    {agent.equipment.map((eq) => (
                      <li key={eq.id} className="equipment-item">
                        <div className="equipment-info">
                          <span className="equipment-type">{getEquipmentIcon(eq.type)} {eq.type}</span>
                          <span className="equipment-brand">{eq.brand}</span>
                          <span className="equipment-ref">Réf: {eq.ref}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {showAgentForm && (
        <AgentForm
          agent={editingAgent}
          onClose={handleAgentFormClose}
        />
      )}

      {showEquipmentForm && selectedAgentId && (
        <EquipmentForm
          agentId={selectedAgentId}
          onClose={() => setShowEquipmentForm(false)}
        />
      )}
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
