import React, { createContext, useContext, useEffect, useState } from "react";

export type Priority = "High" | "Medium" | "Low";
export type Status = "pending" | "in-progress" | "done";

export type Patient = {
  id: string;
  name: string;
  age: number;
  details?: string;
  priority: any;
  doctorId: string;
  status: Status;
  createdAt: string;
};

export type Doctor = {
  id: string;
  name: string;
  specialization?: string;
};

type PatientsContextType = {
  patients: Patient[];
  doctors: Doctor[];
  addPatient: (p: Omit<Patient, "id" | "status" | "createdAt">) => void;
  updatePatientStatus: (id: string, status: Status) => void;
  clearAll: () => void;
};

const PatientsContext = createContext<PatientsContextType | undefined>(undefined);
const STORAGE_KEY = "vc_patients_v1";

const MOCK_DOCTORS: Doctor[] = [
  { id: "d1", name: "Dr. Rajiv Ranjan", specialization: "Eye Surgeon" }
];

export const PatientsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Patient[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
  }, [patients]);

  const addPatient = (p: Omit<Patient, "id" | "status" | "createdAt">) => {
    const newPatient: Patient = {
      ...p,
      id: `p_${Date.now()}`,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    setPatients((prev) => [newPatient, ...prev]);
  };

  const updatePatientStatus = (id: string, status: Status) => {
    setPatients((prev) => prev.map((pt) => (pt.id === id ? { ...pt, status } : pt)));
  };

  const clearAll = () => {
    setPatients([]);
  };

  return (
    <PatientsContext.Provider value={{ patients, doctors: MOCK_DOCTORS, addPatient, updatePatientStatus, clearAll }}>
      {children}
    </PatientsContext.Provider>
  );
};

export const usePatients = () => {
  const ctx = useContext(PatientsContext);
  if (!ctx) throw new Error("usePatients must be used within PatientsProvider");
  return ctx;
};
