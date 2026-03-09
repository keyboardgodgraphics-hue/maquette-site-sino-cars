'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Vehicle } from './types';
import { vehicles as initialVehicles } from './data';

interface AdminStore {
  isAuthenticated: boolean;
  vehicles: Vehicle[];
  login: (password: string) => boolean;
  logout: () => void;
  addVehicle: (vehicle: Vehicle) => void;
  updateVehicle: (id: string, vehicle: Partial<Vehicle>) => void;
  deleteVehicle: (id: string) => void;
}

// Simple demo password - in production, use proper authentication
const ADMIN_PASSWORD = 'sinocars2024';

export const useAdminStore = create<AdminStore>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      vehicles: initialVehicles,
      login: (password: string) => {
        if (password === ADMIN_PASSWORD) {
          set({ isAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => set({ isAuthenticated: false }),
      addVehicle: (vehicle: Vehicle) =>
        set((state) => ({ vehicles: [...state.vehicles, vehicle] })),
      updateVehicle: (id: string, updatedFields: Partial<Vehicle>) =>
        set((state) => ({
          vehicles: state.vehicles.map((v) =>
            v.id === id ? { ...v, ...updatedFields } : v
          ),
        })),
      deleteVehicle: (id: string) =>
        set((state) => ({
          vehicles: state.vehicles.filter((v) => v.id !== id),
        })),
    }),
    {
      name: 'sino-cars-admin',
    }
  )
);
