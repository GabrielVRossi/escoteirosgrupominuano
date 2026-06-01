import React, { createContext, useContext, useState, useCallback } from 'react';

export interface Registration {
  id: string;
  childName: string;
  birthdate: string;
  branch: string;
  parentName: string;
  phone: string;
  email: string;
  address: string;
  status: 'pendente' | 'aprovado';
  createdAt: string;
}

interface RegistrationContextType {
  registrations: Registration[];
  addRegistration: (registration: Omit<Registration, 'id' | 'status' | 'createdAt'>) => void;
  updateRegistrationStatus: (id: string, status: 'pendente' | 'aprovado') => void;
  getRegistrations: () => Registration[];
}

const RegistrationContext = createContext<RegistrationContextType | undefined>(undefined);

export function RegistrationProvider({ children }: { children: React.ReactNode }) {
  const [registrations, setRegistrations] = useState<Registration[]>(() => {
    const saved = localStorage.getItem('registrations');
    return saved ? JSON.parse(saved) : [];
  });

  const saveToLocalStorage = useCallback((data: Registration[]) => {
    localStorage.setItem('registrations', JSON.stringify(data));
  }, []);

  const addRegistration = useCallback(
    (registration: Omit<Registration, 'id' | 'status' | 'createdAt'>) => {
      const newRegistration: Registration = {
        ...registration,
        id: `reg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        status: 'pendente',
        createdAt: new Date().toISOString(),
      };
      const updated = [...registrations, newRegistration];
      setRegistrations(updated);
      saveToLocalStorage(updated);
    },
    [registrations, saveToLocalStorage]
  );

  const updateRegistrationStatus = useCallback(
    (id: string, status: 'pendente' | 'aprovado') => {
      const updated = registrations.map((reg) =>
        reg.id === id ? { ...reg, status } : reg
      );
      setRegistrations(updated);
      saveToLocalStorage(updated);
    },
    [registrations, saveToLocalStorage]
  );

  const getRegistrations = useCallback(() => registrations, [registrations]);

  const value: RegistrationContextType = {
    registrations,
    addRegistration,
    updateRegistrationStatus,
    getRegistrations,
  };

  return (
    <RegistrationContext.Provider value={value}>
      {children}
    </RegistrationContext.Provider>
  );
}

export function useRegistrations() {
  const context = useContext(RegistrationContext);
  if (context === undefined) {
    throw new Error('useRegistrations must be used within a RegistrationProvider');
  }
  return context;
}
