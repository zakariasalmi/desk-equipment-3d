import { useState } from 'react';
import { Equipment, createEquipment, updateEquipment, deleteEquipment } from '../../services/api';
import './EquipmentModal.css';

type ComponentType = 'screen' | 'keyboard' | 'mouse' | 'headset' | 'chair' | 'desk' | 'unit';

interface EquipmentModalProps {
  deskId: string;
  componentType: ComponentType;
  existingEquipment?: Equipment;
  onClose: () => void;
}

export const EquipmentModal: React.FC<EquipmentModalProps> = ({
  deskId,
  componentType,
  existingEquipment,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    brand: existingEquipment?.brand || '',
    ref: existingEquipment?.ref || '',
    equipmentId: existingEquipment?.equipmentId || '',
    notes: existingEquipment?.notes || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const componentLabels: Record<ComponentType, string> = {
    screen: 'Écran',
    unit: 'Unité Centrale',
    keyboard: 'Clavier',
    mouse: 'Souris',
    headset: 'Casque',
    chair: 'Chaise',
    desk: 'Bureau',
  };

  // Définir quels champs sont requis selon le type
  const getRequiredFields = (): { brand: boolean; ref: boolean; equipmentId: boolean } => {
    switch (componentType) {
      case 'screen': // PC/Écran : Marque + Ref + ID
      case 'keyboard': // Clavier : Marque + Ref + ID
      case 'unit': // UC : Marque + Ref + ID
        return { brand: true, ref: true, equipmentId: true };
      
      case 'mouse': // Souris : Marque + ID
      case 'headset': // Casque : Marque + ID
        return { brand: true, ref: false, equipmentId: true };
      
      case 'chair': // Chaise : ID uniquement
        return { brand: false, ref: false, equipmentId: true };
      
      case 'desk': // Bureau : Marque + Ref + ID
        return { brand: true, ref: true, equipmentId: true };
      
      default:
        return { brand: false, ref: false, equipmentId: false };
    }
  };

  const requiredFields = getRequiredFields();

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (requiredFields.brand && !formData.brand.trim()) {
      newErrors.brand = 'La marque est requise';
    }

    if (requiredFields.ref && !formData.ref.trim()) {
      newErrors.ref = 'La référence est requise';
    }

    if (requiredFields.equipmentId && !formData.equipmentId.trim()) {
      newErrors.equipmentId = 'L\'ID est requis';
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
      if (existingEquipment) {
        await updateEquipment(existingEquipment.id, formData);
      } else {
        await createEquipment({
          deskId,
          componentType,
          ...formData,
        });
      }
      onClose();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      alert('Une erreur est survenue lors de la sauvegarde');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!existingEquipment) return;

    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet équipement ?')) {
      return;
    }

    setIsLoading(true);

    try {
      await deleteEquipment(existingEquipment.id);
      onClose();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      alert('Une erreur est survenue lors de la suppression');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
      <div className="modal-content equipment-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>
            {getComponentIcon(componentType)} {componentLabels[componentType]}
          </h2>
          <button className="btn-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          {requiredFields.brand && (
            <div className="form-group">
              <label htmlFor="brand">Marque {requiredFields.brand && '*'}</label>
              <input
                type="text"
                id="brand"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className={errors.brand ? 'error' : ''}
                placeholder="Ex: Dell, HP, Logitech..."
                disabled={isLoading}
              />
              {errors.brand && <span className="error-message">{errors.brand}</span>}
            </div>
          )}

          {requiredFields.ref && (
            <div className="form-group">
              <label htmlFor="ref">Référence {requiredFields.ref && '*'}</label>
              <input
                type="text"
                id="ref"
                name="ref"
                value={formData.ref}
                onChange={handleChange}
                className={errors.ref ? 'error' : ''}
                placeholder="Ex: OptiPlex 7090, MX Keys..."
                disabled={isLoading}
              />
              {errors.ref && <span className="error-message">{errors.ref}</span>}
            </div>
          )}

          {requiredFields.equipmentId && (
            <div className="form-group">
              <label htmlFor="equipmentId">ID {requiredFields.equipmentId && '*'}</label>
              <input
                type="text"
                id="equipmentId"
                name="equipmentId"
                value={formData.equipmentId}
                onChange={handleChange}
                className={errors.equipmentId ? 'error' : ''}
                placeholder="Ex: 1, 2, 3..."
                disabled={isLoading}
              />
              {errors.equipmentId && <span className="error-message">{errors.equipmentId}</span>}
              <small style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px', display: 'block' }}>
                Numéro d'identification (1, 2, 3, etc.)
              </small>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="notes">Notes (optionnel)</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Remarques, état, etc..."
              rows={3}
              disabled={isLoading}
            />
          </div>

          <div className="form-actions">
            {existingEquipment && (
              <button
                type="button"
                className="btn-danger"
                onClick={handleDelete}
                disabled={isLoading}
              >
                🗑️ Supprimer
              </button>
            )}
            <button type="button" className="btn-secondary" onClick={onClose} disabled={isLoading}>
              Annuler
            </button>
            <button type="submit" className="btn-primary" disabled={isLoading}>
              {isLoading ? 'Enregistrement...' : existingEquipment ? 'Mettre à jour' : 'Ajouter'}
            </button>
          </div>
        </form>
      </div>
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
