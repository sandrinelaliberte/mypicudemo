import { useState, useEffect } from 'react';

export interface Patient {
  id: string;
  name: string;
  age: string;
  weight: string;
  picuId: string;
  pelodScore: number;
  adherence: number;
  diagnosis: string;
  exam?: string;
  priority?: string;
}

export const useOrganizeTour = () => {
  const [organizeTourMode, setOrganizeTourMode] = useState(() => {
    const saved = localStorage.getItem('organizeTourMode');
    return saved ? JSON.parse(saved) : false;
  });

  const [currentVisit, setCurrentVisit] = useState<Patient | null>(() => {
    const saved = localStorage.getItem('currentVisit');
    return saved ? JSON.parse(saved) : null;
  });

  const [completedVisits, setCompletedVisits] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('completedVisits');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  const toggleOrganizeTour = () => {
    const newMode = !organizeTourMode;
    setOrganizeTourMode(newMode);
    localStorage.setItem('organizeTourMode', JSON.stringify(newMode));
    
    if (!newMode) {
      // Reset visit states when exiting organize tour mode
      setCurrentVisit(null);
      setCompletedVisits(new Set());
      localStorage.removeItem('currentVisit');
      localStorage.removeItem('completedVisits');
    }
  };

  const startVisit = (patient: Patient) => {
    setCurrentVisit(patient);
    localStorage.setItem('currentVisit', JSON.stringify(patient));
  };

  const completeVisit = () => {
    if (currentVisit) {
      const newCompleted = new Set(completedVisits);
      newCompleted.add(currentVisit.id);
      setCompletedVisits(newCompleted);
      localStorage.setItem('completedVisits', JSON.stringify(Array.from(newCompleted)));
      setCurrentVisit(null);
      localStorage.removeItem('currentVisit');
    }
  };

  const cancelVisit = () => {
    if (currentVisit) {
      setCurrentVisit(null);
      localStorage.removeItem('currentVisit');
    }
  };

  return {
    organizeTourMode,
    currentVisit,
    completedVisits,
    toggleOrganizeTour,
    startVisit,
    completeVisit,
    cancelVisit
  };
};