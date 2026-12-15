import { create } from 'zustand';

export interface Equipment {
  id: string;
  type: 'all-in-one' | 'desktop' | 'keyboard' | 'mouse' | 'headset' | 'chair';
  ref: string;
  brand: string;
  agentId: string;
  agentName: string;
}

export interface Agent {
  id: string;
  name: string;
  equipment: Equipment[];
}

interface EquipmentStore {
  agents: Agent[];
  selectedAgentId: string | null;
  selectedEquipment: Equipment | null;
  addAgent: (agent: Agent) => void;
  updateAgent: (id: string, agent: Partial<Agent>) => void;
  deleteAgent: (id: string) => void;
  addEquipment: (agentId: string, equipment: Equipment) => void;
  updateEquipment: (agentId: string, equipmentId: string, equipment: Partial<Equipment>) => void;
  deleteEquipment: (agentId: string, equipmentId: string) => void;
  setSelectedAgent: (id: string | null) => void;
  setSelectedEquipment: (equipment: Equipment | null) => void;
  getAgentById: (id: string) => Agent | undefined;
}

export const useEquipmentStore = create<EquipmentStore>((set, get) => ({
  agents: [],
  selectedAgentId: null,
  selectedEquipment: null,

  addAgent: (agent) =>
    set((state) => ({
      agents: [...state.agents, agent],
    })),

  updateAgent: (id, updatedAgent) =>
    set((state) => ({
      agents: state.agents.map((agent) =>
        agent.id === id ? { ...agent, ...updatedAgent } : agent
      ),
    })),

  deleteAgent: (id) =>
    set((state) => ({
      agents: state.agents.filter((agent) => agent.id !== id),
      selectedAgentId: state.selectedAgentId === id ? null : state.selectedAgentId,
    })),

  addEquipment: (agentId, equipment) =>
    set((state) => ({
      agents: state.agents.map((agent) =>
        agent.id === agentId
          ? { ...agent, equipment: [...agent.equipment, equipment] }
          : agent
      ),
    })),

  updateEquipment: (agentId, equipmentId, updatedEquipment) =>
    set((state) => ({
      agents: state.agents.map((agent) =>
        agent.id === agentId
          ? {
              ...agent,
              equipment: agent.equipment.map((eq) =>
                eq.id === equipmentId ? { ...eq, ...updatedEquipment } : eq
              ),
            }
          : agent
      ),
    })),

  deleteEquipment: (agentId, equipmentId) =>
    set((state) => ({
      agents: state.agents.map((agent) =>
        agent.id === agentId
          ? {
              ...agent,
              equipment: agent.equipment.filter((eq) => eq.id !== equipmentId),
            }
          : agent
      ),
    })),

  setSelectedAgent: (id) => set({ selectedAgentId: id }),

  setSelectedEquipment: (equipment) => set({ selectedEquipment: equipment }),

  getAgentById: (id) => get().agents.find((agent) => agent.id === id),
}));
