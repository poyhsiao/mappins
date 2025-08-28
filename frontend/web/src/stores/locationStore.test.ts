import { describe, it, expect } from 'bun:test';
import { useLocationStore, Location } from './locationStore';

describe('locationStore', () => {
  it('should have initial empty locations', () => {
    // Reset store to initial state
    useLocationStore.setState({ locations: [] });

    const store = useLocationStore.getState();
    expect(store.locations).toEqual([]);
  });

  it('should add a location', () => {
    // Reset store to initial state
    useLocationStore.setState({ locations: [] });

    const newLocation: Location = {
      id: '1',
      name: 'Test Location',
      description: 'Test Description',
      latitude: 25.0,
      longitude: 121.0,
      createdAt: new Date().toISOString(),
    };

    useLocationStore.getState().addLocation(newLocation);
    const store = useLocationStore.getState();
    expect(store.locations).toHaveLength(1);
    expect(store.locations[0]).toEqual(newLocation);
  });

  it('should update a location', () => {
    // Reset store to initial state
    useLocationStore.setState({ locations: [] });

    const initialLocation: Location = {
      id: '1',
      name: 'Test Location',
      description: 'Test Description',
      latitude: 25.0,
      longitude: 121.0,
      createdAt: new Date().toISOString(),
    };

    useLocationStore.getState().addLocation(initialLocation);

    const updatedData = { name: 'Updated Location' };
    useLocationStore.getState().updateLocation('1', updatedData);

    const store = useLocationStore.getState();
    expect(store.locations[0].name).toBe('Updated Location');
    expect(store.locations[0].description).toBe('Test Description'); // Should remain unchanged
  });

  it('should delete a location', () => {
    // Reset store to initial state
    useLocationStore.setState({ locations: [] });

    const location1: Location = {
      id: '1',
      name: 'Location 1',
      description: 'Description 1',
      latitude: 25.0,
      longitude: 121.0,
      createdAt: new Date().toISOString(),
    };

    const location2: Location = {
      id: '2',
      name: 'Location 2',
      description: 'Description 2',
      latitude: 25.1,
      longitude: 121.1,
      createdAt: new Date().toISOString(),
    };

    useLocationStore.getState().addLocation(location1);
    useLocationStore.getState().addLocation(location2);

    useLocationStore.getState().deleteLocation('1');

    const store = useLocationStore.getState();
    expect(store.locations).toHaveLength(1);
    expect(store.locations[0].id).toBe('2');
  });
});