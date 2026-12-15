import { useState } from 'react';
import { createDesk } from '../../services/api';
import './EquipmentModal.css';

interface DeskFormModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export const DeskFormModal: React.FC<DeskFormModalProps> = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    deskNumber: '',
    agentName: '',
    deskType: 'all-in-one' as 'all-in-one' | 'desktop',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.deskNumber.trim()) {
      newErrors.deskNumber = 'Le numéro de bureau est requis';
    }

    if (!formData.agentName.trim()) {
      newErrors.agentName = 'Le nom de l\'agent est requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await createDesk(formData);
      onSuccess();
    } catch (error) {
      console.error('Erreur lors de la création:', error);
      alert('Une erreur est survenue lors de la création du bureau');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🖥️ Nouveau Bureau</h2>
          <button className="btn-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="deskNumber">Numéro de Bureau *</label>
            <input
              type="text"
              id="deskNumber"
              name="deskNumber"
              value={formData.deskNumber}
              onChange={handleChange}
              className={errors.deskNumber ? 'error' : ''}
              placeholder="Ex: B001, 101, A-25..."
              disabled={isLoading}
            />
            {errors.deskNumber && <span className="error-message">{errors.deskNumber}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="agentName">Nom de l'Agent *</label>
            <input
              type="text"
              id="agentName"
              name="agentName"
              value={formData.agentName}
              onChange={handleChange}
              className={errors.agentName ? 'error' : ''}
              placeholder="Ex: Jean Dupont"
              disabled={isLoading}
            />
            {errors.agentName && <span className="error-message">{errors.agentName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="deskType">Type de Poste *</label>
            <select
              id="deskType"
              name="deskType"
              value={formData.deskType}
              onChange={handleChange}
              disabled={isLoading}
            >
              <option value="all-in-one">🖥️ All-in-One (Tout-en-un)</option>
              <option value="desktop">💻 Desktop (Écran + UC)</option>
            </select>
          </div>

          <div className="form-info">
            <p>
              <strong>Note:</strong> Une fois le bureau créé, vous pourrez cliquer sur chaque 
              composant de l'image pour ajouter les informations détaillées.
            </p>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose} disabled={isLoading}>
              Annuler
            </button>
            <button type="submit" className="btn-primary" disabled={isLoading}>
              {isLoading ? 'Création...' : 'Créer le Bureau'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
