import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Desk, Equipment, getAllDesks, getEquipmentByDeskId } from '../../services/api';
import './DeskQRCard.css';

export const DeskQRCard: React.FC = () => {
  const [desks, setDesks] = useState<Desk[]>([]);
  const [selectedDeskId, setSelectedDeskId] = useState<string>('');
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDesks();
  }, []);

  useEffect(() => {
    if (selectedDeskId) {
      loadEquipment(selectedDeskId);
    }
  }, [selectedDeskId]);

  const loadDesks = async () => {
    try {
      const data = await getAllDesks();
      setDesks(data);
      if (data.length > 0) {
        setSelectedDeskId(data[0].id);
      }
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadEquipment = async (deskId: string) => {
    try {
      const data = await getEquipmentByDeskId(deskId);
      setEquipment(data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const selectedDesk = desks.find((d) => d.id === selectedDeskId);

  if (isLoading) {
    return (
      <div className="qr-card-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Chargement...</p>
        </div>
      </div>
    );
  }

  if (desks.length === 0) {
    return (
      <div className="qr-card-container">
        <div className="empty-state">
          <h2>Aucun bureau disponible</h2>
          <p>Veuillez créer un bureau depuis la gestion des postes</p>
        </div>
      </div>
    );
  }

  const qrData = JSON.stringify({
    deskId: selectedDesk?.id,
    deskNumber: selectedDesk?.deskNumber,
    agentName: selectedDesk?.agentName,
    deskType: selectedDesk?.deskType,
    equipment: equipment.map((eq) => ({
      type: eq.componentType,
      brand: eq.brand,
      ref: eq.ref,
      equipmentId: eq.equipmentId,
    })),
    generatedAt: new Date().toISOString(),
  });

  return (
    <div className="qr-card-container">
      <div className="card-actions no-print">
        <div className="desk-selector-inline">
          <label htmlFor="desk-select">Sélectionner un bureau:</label>
          <select
            id="desk-select"
            value={selectedDeskId}
            onChange={(e) => setSelectedDeskId(e.target.value)}
          >
            {desks.map((desk) => (
              <option key={desk.id} value={desk.id}>
                {desk.agentName} - Bureau {desk.deskNumber} ({desk.deskType === 'all-in-one' ? 'All-in-One' : 'Desktop'})
              </option>
            ))}
          </select>
        </div>
        <button className="btn-primary" onClick={handlePrint}>
          🖨️ Imprimer la Carte
        </button>
      </div>

      {selectedDesk && (
        <div className="qr-card-printable">
          <div className="card-header">
            <h1>Carte de Poste de Travail</h1>
            <div className="card-logo">🏢</div>
          </div>

          <div className="card-body">
            <div className="agent-section-card">
              <div className="agent-avatar-card">👤</div>
              <div className="agent-details-card">
                <h2>{selectedDesk.agentName}</h2>
                <p className="agent-id-display">Bureau N°: {selectedDesk.deskNumber}</p>
                <p className="desk-type-display">
                  Type: {selectedDesk.deskType === 'all-in-one' ? '🖥️ All-in-One' : '💻 Desktop'}
                </p>
              </div>
            </div>

            <div className="equipment-section-card">
              <h3>Équipements ({equipment.length})</h3>
              <div className="equipment-grid-card">
                {equipment.length === 0 ? (
                  <p className="no-equipment-msg">Aucun équipement enregistré</p>
                ) : (
                  equipment.map((eq) => (
                    <div key={eq.id} className="equipment-card-box">
                      <div className="equipment-icon-large">
                        {getComponentIcon(eq.componentType)}
                      </div>
                      <div className="equipment-details-card">
                        <span className="equipment-type-name">
                          {getComponentName(eq.componentType)}
                        </span>
                        {eq.brand && (
                          <span className="equipment-brand-model">
                            {eq.brand} {eq.ref && `- ${eq.ref}`}
                          </span>
                        )}
                        {eq.equipmentId && (
                          <span className="equipment-serial">ID: {eq.equipmentId}</span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="qr-section-card">
              <div className="qr-container-card">
                <QRCodeSVG
                  value={qrData}
                  size={200}
                  level="H"
                  includeMargin={true}
                />
              </div>
              <p className="qr-label-text">Scanner pour accéder aux informations</p>
            </div>
          </div>

          <div className="card-footer">
            <p>Généré le {new Date().toLocaleDateString('fr-FR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}</p>
            <p>ID Bureau: {selectedDesk.id}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const getComponentIcon = (type: string): string => {
  const icons: Record<string, string> = {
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

const getComponentName = (type: string): string => {
  const names: Record<string, string> = {
    screen: 'Écran',
    unit: 'Unité Centrale',
    keyboard: 'Clavier',
    mouse: 'Souris',
    headset: 'Casque',
    chair: 'Chaise',
    desk: 'Bureau',
  };
  return names[type] || type;
};
