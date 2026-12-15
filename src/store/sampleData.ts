import { Agent } from './equipmentStore';

export const sampleAgents: Agent[] = [
  {
    id: 'AGT001',
    name: 'Jean Dupont',
    equipment: [
      {
        id: 'EQ-1',
        type: 'all-in-one',
        ref: 'IMAC-27-2024',
        brand: 'Apple',
        agentId: 'AGT001',
        agentName: 'Jean Dupont',
      },
      {
        id: 'EQ-2',
        type: 'keyboard',
        ref: 'MX-KEYS-MINI',
        brand: 'Logitech',
        agentId: 'AGT001',
        agentName: 'Jean Dupont',
      },
      {
        id: 'EQ-3',
        type: 'mouse',
        ref: 'MX-MASTER-3S',
        brand: 'Logitech',
        agentId: 'AGT001',
        agentName: 'Jean Dupont',
      },
      {
        id: 'EQ-4',
        type: 'headset',
        ref: 'WH-1000XM5',
        brand: 'Sony',
        agentId: 'AGT001',
        agentName: 'Jean Dupont',
      },
      {
        id: 'EQ-5',
        type: 'chair',
        ref: 'AERON-REMASTERED',
        brand: 'Herman Miller',
        agentId: 'AGT001',
        agentName: 'Jean Dupont',
      },
    ],
  },
  {
    id: 'AGT002',
    name: 'Marie Martin',
    equipment: [
      {
        id: 'EQ-6',
        type: 'desktop',
        ref: 'OPTIPLEX-7090',
        brand: 'Dell',
        agentId: 'AGT002',
        agentName: 'Marie Martin',
      },
      {
        id: 'EQ-7',
        type: 'keyboard',
        ref: 'K380',
        brand: 'Logitech',
        agentId: 'AGT002',
        agentName: 'Marie Martin',
      },
      {
        id: 'EQ-8',
        type: 'mouse',
        ref: 'M720-TRIATHLON',
        brand: 'Logitech',
        agentId: 'AGT002',
        agentName: 'Marie Martin',
      },
      {
        id: 'EQ-9',
        type: 'headset',
        ref: 'EVOLVE2-65',
        brand: 'Jabra',
        agentId: 'AGT002',
        agentName: 'Marie Martin',
      },
      {
        id: 'EQ-10',
        type: 'chair',
        ref: 'GESTURE',
        brand: 'Steelcase',
        agentId: 'AGT002',
        agentName: 'Marie Martin',
      },
    ],
  },
  {
    id: 'AGT003',
    name: 'Pierre Durand',
    equipment: [
      {
        id: 'EQ-11',
        type: 'all-in-one',
        ref: 'SURFACE-STUDIO-2',
        brand: 'Microsoft',
        agentId: 'AGT003',
        agentName: 'Pierre Durand',
      },
      {
        id: 'EQ-12',
        type: 'keyboard',
        ref: 'CRAFT',
        brand: 'Logitech',
        agentId: 'AGT003',
        agentName: 'Pierre Durand',
      },
      {
        id: 'EQ-13',
        type: 'mouse',
        ref: 'MX-VERTICAL',
        brand: 'Logitech',
        agentId: 'AGT003',
        agentName: 'Pierre Durand',
      },
      {
        id: 'EQ-14',
        type: 'chair',
        ref: 'LEAP-V2',
        brand: 'Steelcase',
        agentId: 'AGT003',
        agentName: 'Pierre Durand',
      },
    ],
  },
];

// Fonction pour charger les données d'exemple
export const loadSampleData = () => {
  // Cette fonction peut être appelée au démarrage de l'application
  // pour charger des données de démonstration
  return sampleAgents;
};
