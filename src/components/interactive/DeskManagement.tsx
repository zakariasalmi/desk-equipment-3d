import { useState, useEffect } from 'react';
import { Desk, getAllDesks, deleteDesk } from '../../services/api';
import { InteractiveDeskView } from './InteractiveDeskView';
import { DeskFormModal } from './DeskFormModal';
import './DeskManagement.css';

export const DeskManagement: React.FC = () => {
  const [desks, setDesks] = useState<Desk[]>([]);
  const [selectedDesk, setSelectedDesk] = useState<Desk | null>(null);
  const [showDeskForm, setShowDeskForm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDesks();
  }, []);

  const loadDesks = async () => {
    setIsLoading(true);
    try {
      const data = await getAllDesks();
      setDesks(data);
      if (data.length > 0 && !selectedDesk) {
        setSelectedDesk(data[0]);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des bureaux:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeskCreated = () => {
    setShowDeskForm(false);
    loadDesks();
  };

  const handleDeleteDesk = async (id: string) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce bureau et tous ses équipements ?')) {
      return;
    }

    try {
      await deleteDesk(id);
      if (selectedDesk?.id === id) {
        setSelectedDesk(null);
      }
      loadDesks();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      alert('Une erreur est survenue lors de la suppression');
    }
  };

  if (isLoading) {
    return (
      <div className="desk-management">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="desk-management">
      <div className="management-header">
        <h1>🖥️ Gestion des Postes de Travail</h1>
        <button className="btn-primary" onClick={() => setShowDeskForm(true)}>
          + Nouveau Bureau
        </button>
      </div>

      {desks.length === 0 ? (
        <div className="empty-state-large">
          <div className="empty-icon">🖥️</div>
          <h2>Aucun bureau enregistré</h2>
          <p>Créez votre premier bureau pour commencer à gérer les équipements</p>
          <button className="btn-primary btn-large" onClick={() => setShowDeskForm(true)}>
            + Créer un Bureau
          </button>
        </div>
      ) : (
        <div className="management-layout">
          <div className="desks-sidebar">
            <h3>Bureaux ({desks.length})</h3>
            <div className="desks-list">
              {desks.map((desk) => (
                <div
                  key={desk.id}
                  className={`desk-item ${selectedDesk?.id === desk.id ? 'active' : ''}`}
                  onClick={() => setSelectedDesk(desk)}
                >
                  <div className="desk-item-header">
                    <span className="desk-icon">
                      {desk.deskType === 'all-in-one' ? '🖥️' : '💻'}
                    </span>
                    <div className="desk-item-info">
                      <h4>{desk.agentName}</h4>
                      <p>Bureau: {desk.deskNumber}</p>
                    </div>
                  </div>
                  <button
                    className="btn-delete-small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteDesk(desk.id);
                    }}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="desk-viewer">
            {selectedDesk ? (
              <InteractiveDeskView desk={selectedDesk} onEquipmentUpdate={loadDesks} />
            ) : (
              <div className="no-selection">
                <p>Sélectionnez un bureau dans la liste</p>
              </div>
            )}
          </div>
        </div>
      )}

      {showDeskForm && (
        <DeskFormModal onClose={() => setShowDeskForm(false)} onSuccess={handleDeskCreated} />
      )}
    </div>
  );
};
