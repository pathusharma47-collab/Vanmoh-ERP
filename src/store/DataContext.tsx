import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  mockLeads, 
  mockTasks, 
  mockCustomers, 
  mockEscalations, 
  mockUsers 
} from '../data/mockData';

const initialVendors = [
  { id: 'V-1', name: 'CloudHost Web Services', category: 'Infrastructure', status: 'Active', rating: 4.8, spent: '₹1,24,00,000' },
  { id: 'V-2', name: 'SecurePay Solutions', category: 'Supply Chain', status: 'Active', rating: 4.9, spent: '₹85,50,000' },
  { id: 'V-3', name: 'Global Logistics Inc', category: 'Supply Chain', status: 'Under Review', rating: 3.5, spent: '₹42,00,000' }
];

const initialTeams = [
  { id: 'T-1', name: 'Executive Team', department: 'Management', count: 4, tasks: 12, performance: 95 },
  { id: 'T-2', name: 'Enterprise Sales', department: 'Sales', count: 12, tasks: 45, performance: 88 },
  { id: 'T-3', name: 'Core Engineering', department: 'Engineering', count: 24, tasks: 156, performance: 92 }
];

type AppState = {
  leads: any[];
  tasks: any[];
  customers: any[];
  escalations: any[];
  employees: any[];
  vendors: any[];
  teams: any[];
};

type DataContextType = {
  data: AppState;
  addEntity: (entityType: keyof AppState, item: any) => void;
  updateEntity: (entityType: keyof AppState, id: string | number, item: any) => void;
  deleteEntity: (entityType: keyof AppState, id: string | number) => void;
};

const initialState: AppState = {
  leads: mockLeads,
  tasks: mockTasks,
  customers: mockCustomers,
  escalations: mockEscalations,
  employees: mockUsers,
  vendors: initialVendors,
  teams: initialTeams,
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [data, setData] = useState<AppState>(() => {
    const saved = localStorage.getItem('appState');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialState;
      }
    }
    return initialState;
  });

  useEffect(() => {
    localStorage.setItem('appState', JSON.stringify(data));
  }, [data]);

  const addEntity = (entityType: keyof AppState, item: any) => {
    setData(prev => {
      const idField = entityType === 'vendors' || entityType === 'teams' ? 'id' : 'id';
      const maxIdStr = prev[entityType].reduce((max: number, current: any) => {
        const currentIdStr = String(current[idField]);
        const num = currentIdStr.match(/\d+/) ? parseInt(currentIdStr.match(/\d+/)?.[0] || '0', 10) : 0;
        return num > max ? num : max;
      }, 0);
      
      let prefix = '';
      if (entityType === 'leads') prefix = 'L-';
      else if (entityType === 'tasks') prefix = 'TSK-';
      else if (entityType === 'customers') prefix = 'C-';
      else if (entityType === 'escalations') prefix = 'E-';
      else if (entityType === 'employees') prefix = 'u';
      else if (entityType === 'vendors') prefix = 'V-';
      else if (entityType === 'teams') prefix = 'T-';

      const newItem = {
        ...item,
        [idField]: item[idField] || `${prefix}${maxIdStr + 1}`
      };

      return {
        ...prev,
        [entityType]: [...prev[entityType], newItem]
      };
    });
  };

  const updateEntity = (entityType: keyof AppState, id: string | number, item: any) => {
    setData(prev => ({
      ...prev,
      [entityType]: prev[entityType].map((existing: any) => 
        existing.id === id ? { ...existing, ...item } : existing
      )
    }));
  };

  const deleteEntity = (entityType: keyof AppState, id: string | number) => {
    setData(prev => ({
      ...prev,
      [entityType]: prev[entityType].filter((existing: any) => existing.id !== id)
    }));
  };

  return (
    <DataContext.Provider value={{ data, addEntity, updateEntity, deleteEntity }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
