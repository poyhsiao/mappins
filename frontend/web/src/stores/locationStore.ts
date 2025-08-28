// Location Store
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { create } from 'zustand';

export interface Location {
  id: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  createdAt: string;
  updatedAt: string;
}

interface LocationState {
  locations: Location[];
  selectedLocation: Location | null;
  addLocation: (location: Location) => void;
  updateLocation: (id: string, location: Partial<Location>) => void;
  deleteLocation: (id: string) => void;
  selectLocation: (location: Location | null) => void;
}

export const useLocationStore = create<LocationState>((set) => ({
  locations: [],
  selectedLocation: null,
  addLocation: (location) => set((state) => ({
    locations: [...state.locations, location]
  })),
  updateLocation: (id, updatedLocation) => set((state) => ({
    locations: state.locations.map(loc => 
      loc.id === id ? { ...loc, ...updatedLocation } : loc
    )
  })),
  deleteLocation: (id) => set((state) => ({
    locations: state.locations.filter(loc => loc.id !== id)
  })),
  selectLocation: (location) => set({ selectedLocation: location }),
}));