import axios from 'axios';

const API_URL = 'http://localhost:3001';

export interface Desk {
  id: string;
  deskNumber: string;  // Numéro du bureau
  agentName: string;   // Nom de l'agent
  deskType: 'all-in-one' | 'desktop';
  createdAt: string;
}

export interface Equipment {
  id: string;
  deskId: string;
  componentType: 'screen' | 'keyboard' | 'mouse' | 'headset' | 'chair' | 'desk' | 'unit';
  brand?: string;
  ref?: string;
  equipmentId?: string; // ID numérique (1, 2, 3...)
  notes?: string;
}

// Desks API
export const getAllDesks = async (): Promise<Desk[]> => {
  const response = await axios.get(`${API_URL}/desks`);
  return response.data;
};

export const getDeskById = async (id: string): Promise<Desk> => {
  const response = await axios.get(`${API_URL}/desks/${id}`);
  return response.data;
};

export const createDesk = async (desk: Omit<Desk, 'id' | 'createdAt'>): Promise<Desk> => {
  const newDesk = {
    ...desk,
    id: `DESK-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  const response = await axios.post(`${API_URL}/desks`, newDesk);
  return response.data;
};

export const updateDesk = async (id: string, desk: Partial<Desk>): Promise<Desk> => {
  const response = await axios.patch(`${API_URL}/desks/${id}`, desk);
  return response.data;
};

export const deleteDesk = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/desks/${id}`);
};

// Equipment API
export const getEquipmentByDeskId = async (deskId: string): Promise<Equipment[]> => {
  const response = await axios.get(`${API_URL}/equipment?deskId=${deskId}`);
  return response.data;
};

export const createEquipment = async (equipment: Omit<Equipment, 'id'>): Promise<Equipment> => {
  const newEquipment = {
    ...equipment,
    id: `EQ-${Date.now()}`,
  };
  const response = await axios.post(`${API_URL}/equipment`, newEquipment);
  return response.data;
};

export const updateEquipment = async (id: string, equipment: Partial<Equipment>): Promise<Equipment> => {
  const response = await axios.patch(`${API_URL}/equipment/${id}`, equipment);
  return response.data;
};

export const deleteEquipment = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/equipment/${id}`);
};

export const getAllEquipment = async (): Promise<Equipment[]> => {
  const response = await axios.get(`${API_URL}/equipment`);
  return response.data;
};
