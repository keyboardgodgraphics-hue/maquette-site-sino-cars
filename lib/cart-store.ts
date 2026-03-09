'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Vehicle, CartItem } from './types';

interface CartStore {
  items: CartItem[];
  addItem: (vehicle: Vehicle) => void;
  removeItem: (vehicleId: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (vehicle: Vehicle) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.vehicle.id === vehicle.id
          );
          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.vehicle.id === vehicle.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }
          return { items: [...state.items, { vehicle, quantity: 1 }] };
        });
      },
      removeItem: (vehicleId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.vehicle.id !== vehicleId),
        }));
      },
      clearCart: () => set({ items: [] }),
      getTotalPrice: () => {
        const state = get();
        return state.items.reduce(
          (total, item) => total + item.vehicle.price * item.quantity,
          0
        );
      },
      getItemCount: () => {
        const state = get();
        return state.items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'sino-cars-cart',
    }
  )
);

export function generateWhatsAppMessage(items: CartItem[]): string {
  const header = 'Bonjour SINO CARS ! Je suis intéressé(e) par les véhicules suivants :\n\n';
  const vehicleList = items
    .map(
      (item, index) =>
        `${index + 1}. ${item.vehicle.name} - ${item.vehicle.price.toLocaleString('fr-FR')} $ x ${item.quantity}`
    )
    .join('\n');
  const total = items.reduce(
    (sum, item) => sum + item.vehicle.price * item.quantity,
    0
  );
  const footer = `\n\nTotal : ${total.toLocaleString('fr-FR')} $\n\nVeuillez me fournir plus d'informations sur la disponibilité et la livraison.`;
  
  return encodeURIComponent(header + vehicleList + footer);
}
