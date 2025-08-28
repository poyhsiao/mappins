import { create } from 'zustand';

export interface Location {
  id: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  createdAt: string;
}

interface LocationState {
  locations: Location[];
  fetchLocations: () => void;
  addLocation: (location: Location) => void;
  updateLocation: (id: string, location: Partial<Location>) => void;
  deleteLocation: (id: string) => void;
}

export const useLocationStore = create<LocationState>((set) => ({
  locations: [],
  fetchLocations: () => {
    // In a real app, this would fetch from an API
    const mockLocations: Location[] = [
      {
        id: '1',
        name: 'Taipei 101',
        description: 'Landmark of Taipei',
        latitude: 25.033,
        longitude: 121.5654,
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'National Palace Museum',
        description: 'Museum of Chinese art and artifacts',
        latitude: 25.103,
        longitude: 121.548,
        createdAt: new Date().toISOString(),
      },
    ];
    set({ locations: mockLocations });
  },
  addLocation: (location) => set((state) => ({
    locations: [...state.locations, location],
  })),
  updateLocation: (id, updatedLocation) => set((state) => ({
    locations: state.locations.map((loc) =>
      loc.id === id ? { ...loc, ...updatedLocation } : loc
    ),
  })),
  deleteLocation: (id) => set((state) => ({
    locations: state.locations.filter((loc) => loc.id !== id),
  })),
}));