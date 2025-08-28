import { describe, it, expect } from 'bun:test';
import { useMapStore } from './mapStore';

describe('mapStore', () => {
  it('should have initial state', () => {
    const store = useMapStore.getState();
    expect(store.center).toEqual([25.033, 121.5654]);
    expect(store.zoom).toBe(13);
  });

  it('should update center', () => {
    const newCenter: [number, number] = [25.0, 121.0];
    useMapStore.getState().setCenter(newCenter);
    const store = useMapStore.getState();
    expect(store.center).toEqual(newCenter);
  });

  it('should update zoom', () => {
    const newZoom = 15;
    useMapStore.getState().setZoom(newZoom);
    const store = useMapStore.getState();
    expect(store.zoom).toBe(newZoom);
  });
});