// Map Store
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { create } from 'zustand';

interface MapState {
  center: [number, number];
  zoom: number;
  setCenter: (center: [number, number]) => void;
  setZoom: (zoom: number) => void;
  resetView: () => void;
}

export const useMapStore = create<MapState>((set) => ({
  center: [25.0330, 121.5654], // Default to Taipei
  zoom: 13,
  setCenter: (center) => set({ center }),
  setZoom: (zoom) => set({ zoom }),
  resetView: () => set({ center: [25.0330, 121.5654], zoom: 13 }),
}));