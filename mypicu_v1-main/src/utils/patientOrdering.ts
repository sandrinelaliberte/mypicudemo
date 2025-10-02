// Shared utility for consistent patient ordering across the application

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

// Base patient data - this should be the single source of truth
export const pedData = {
  "PED A": [
    {
      id: "#25",
      name: "Dave, Alex (M)",
      age: "2y 3m 12d",
      weight: "12.5 kg",
      picuId: "A5",
      pelodScore: 18,
      adherence: 89,
      diagnosis: "Pneumonia"
    },
    {
      id: "#23",
      name: "Brassel, Benjamin (M)",
      age: "4y 1m 8d",
      weight: "16.2 kg",
      picuId: "A3",
      pelodScore: 12,
      adherence: 94,
      diagnosis: "Asthma exacerbation"
    },
    {
      id: "#24",
      name: "Gagnon, Eli (F)",
      age: "3y 6m 15d",
      weight: "14.8 kg",
      picuId: "A4",
      pelodScore: 15,
      adherence: 87,
      diagnosis: "Bronchiolitis"
    },
    {
      id: "#22",
      name: "Bunneux, Charlotte (F)",
      age: "1y 8m 22d",
      weight: "9.8 kg",
      picuId: "A2",
      pelodScore: 22,
      adherence: 78,
      diagnosis: "RSV infection",
      exam: "Chest X-ray",
      priority: "High"
    },
    {
      id: "#21",
      name: "Edgeworth, Etienne (M)",
      age: "5y 2m 3d",
      weight: "18.7 kg",
      picuId: "A1",
      pelodScore: 8,
      adherence: 96,
      diagnosis: "Post-operative monitoring"
    },
    {
      id: "#17",
      name: "Holy, Lucy (F)",
      age: "2y 11m 7d",
      weight: "13.2 kg",
      picuId: "A7",
      pelodScore: 19,
      adherence: 82,
      diagnosis: "Sepsis",
      exam: "Blood culture",
      priority: "Critical"
    },
    {
      id: "#16",
      name: "Ibrahim, Hakim (M)",
      age: "4y 7m 14d",
      weight: "17.5 kg",
      picuId: "A6",
      pelodScore: 11,
      adherence: 91,
      diagnosis: "Meningitis"
    },
    {
      id: "#14",
      name: "Gomes, Pamela (F)",
      age: "3y 9m 1d",
      weight: "15.1 kg",
      picuId: "A14",
      pelodScore: 16,
      adherence: 85,
      diagnosis: "Diabetic ketoacidosis"
    }
  ],
  "PED B": [
    {
      id: "#34",
      name: "Martinez, Sofia (F)",
      age: "2y 6m 9d",
      weight: "11.8 kg",
      picuId: "B4",
      pelodScore: 20,
      adherence: 88,
      diagnosis: "Pneumonia"
    },
    {
      id: "#32",
      name: "Thompson, James (M)",
      age: "4y 3m 17d",
      weight: "15.9 kg",
      picuId: "B2",
      pelodScore: 13,
      adherence: 92,
      diagnosis: "Asthma exacerbation"
    },
    {
      id: "#31",
      name: "Wilson, Emma (F)",
      age: "3y 1m 25d",
      weight: "13.7 kg",
      picuId: "B1",
      pelodScore: 17,
      adherence: 84,
      diagnosis: "Bronchiolitis"
    },
    {
      id: "#28",
      name: "Johnson, Michael (M)",
      age: "1y 5m 20d",
      weight: "10.2 kg",
      picuId: "B8",
      pelodScore: 14,
      adherence: 76,
      diagnosis: "Gastroenteritis"
    }
  ],
  "PED C": [
    {
      id: "#45",
      name: "Brown, Olivia (F)",
      age: "5y 2m 18d",
      weight: "19.7 kg",
      picuId: "C12",
      pelodScore: 26,
      adherence: 62,
      diagnosis: "Sepsis",
      exam: "Blood culture",
      priority: "Critical"
    },
    {
      id: "#42",
      name: "Davis, Noah (M)",
      age: "3y 8m 11d",
      weight: "14.3 kg",
      picuId: "C2",
      pelodScore: 21,
      adherence: 79,
      diagnosis: "Pneumonia"
    },
    {
      id: "#41",
      name: "Miller, Ava (F)",
      age: "2y 9m 6d",
      weight: "12.1 kg",
      picuId: "C1",
      pelodScore: 18,
      adherence: 86,
      diagnosis: "Asthma exacerbation"
    }
  ]
};

// Get patients for a specific PED with custom ordering applied
export const getPatientsForPed = (pedName: keyof typeof pedData, organizeTourMode: boolean = false, patientOrders: Record<string, string[]> = {}): Patient[] => {
  const basePatients = pedData[pedName] || [];
  
  if (organizeTourMode && patientOrders[pedName]?.length > 0) {
    // Use custom order if in organize tour mode and custom order exists
    const orderedPatients = patientOrders[pedName]
      .map(id => basePatients.find(patient => patient.id === id))
      .filter(Boolean) as Patient[];
    
    // Add any patients not in the custom order at the end
    const orderedIds = new Set(patientOrders[pedName]);
    const remainingPatients = basePatients.filter(patient => !orderedIds.has(patient.id));
    
    return [...orderedPatients, ...remainingPatients];
  }
  
  return basePatients;
};

// Get all patients across all PEDs with custom ordering applied
export const getAllOrderedPatients = (organizeTourMode: boolean = false, patientOrders: Record<string, string[]> = {}): Patient[] => {
  let allPatients: Patient[] = [];
  
  Object.keys(pedData).forEach((ped) => {
    const pedPatients = getPatientsForPed(ped as keyof typeof pedData, organizeTourMode, patientOrders);
    allPatients.push(...pedPatients);
  });
  
  return allPatients;
};

// Get saved patient orders from localStorage
export const getSavedPatientOrders = (): Record<string, string[]> => {
  const savedOrders = localStorage.getItem('patientOrders');
  return savedOrders ? JSON.parse(savedOrders) : {};
};

// Save patient orders to localStorage
export const savePatientOrders = (patientOrders: Record<string, string[]>) => {
  localStorage.setItem('patientOrders', JSON.stringify(patientOrders));
};