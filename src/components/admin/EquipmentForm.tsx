import { useState } from 'react';
import { useEquipmentStore, Equipment } from '../../store/equipmentStore';
import './Form.css';

interface EquipmentFormProps {
  agentId: string;
  equipment?: Equipment;
  onClose: () => void;
}

export const EquipmentForm: React.FC<EquipmentFormProps> = ({
  agentId,
  equipment,
  onClose,
}) => {
  const { addEquipment, updateEquipment, getAgentById } = useEquipmentStore();
  const agent = getAgentById(agentId);

  const [formData, setFormData] = useState<Omit<Equipment, 'agentId' | 'agentName'>>({
    id: equipment?.id || `EQ-${Date.now()}`,
    type: equipment?.type || 'all-in-one',
    ref: equipment?.ref || '',
    brand: equipment?.brand || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.ref.trim()) {
      newErrors.ref = 'La référence est requise';
    }

    if (!formData.brand.trim()) {
      newErrors.brand = 'La marque est requise';
    }

    // Check if equipment type already exists for this agent
    const existingEquipment = agent?.equipment.find(
      (eq) => eq.type === formData.type && eq.id !== equipment?.id
    );
    if (existingEquipment) {
      newErrors.type = `Un équipement de type "${formData.type}" existe déjà`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm() || !agent) {
      return;
    }

    const equipmentData: Equipment = {
      ...formData,
      agentId: agent.id,
      agentName: agent.name,
    };

    if (equipment) {
      updateEquipment(agentId, equipment.id, equipmentData);
    } else {
      addEquipment(agentId, equipmentData);
    }

    onClose();
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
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
          <h2>
            {equipment ? 'Modifier l\'Équipement' : 'Ajouter un Équipement'}
          </h2>
          <button className="btn-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="type">Type d'Équipement *</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className={errors.type ? 'error' : ''}
            >
              <option value="all-in-one">🖥️ Ordinateur All-in-One</option>
              <option value="desktop">💻 PC de Bureau (Écran + UC)</option>
              <option value="keyboard">⌨️ Clavier</option>
              <option value="mouse">🖱️ Souris</option>
              <option value="headset">🎧 Casque</option>
              <option value="chair">🪑 Chaise</option>
            </select>
            {errors.type && <span className="error-message">{errors.type}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="brand">Marque *</label>
            <input
              type="text"
              id="brand"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              className={errors.brand ? 'error' : ''}
              placeholder="Ex: Dell, HP, Logitech..."
            />
            {errors.brand && <span className="error-message">{errors.brand}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="ref">Référence *</label>
            <input
              type="text"
              id="ref"
              name="ref"
              value={formData.ref}
              onChange={handleChange}
              className={errors.ref ? 'error' : ''}
              placeholder="Ex: XPS-27-2024"
            />
            {errors.ref && <span className="error-message">{errors.ref}</span>}
          </div>

          <div className="form-info">
            <p>
              <strong>Agent:</strong> {agent?.name} ({agent?.id})
            </p>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="btn-primary">
              {equipment ? 'Mettre à jour' : 'Ajouter'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
