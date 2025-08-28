import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useMapStore } from '../../stores/mapStore';
import { useLocationStore } from '../../stores/locationStore';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapView: React.FC = () => {
  const { center, zoom, setCenter, setZoom } = useMapStore();
  const { locations, fetchLocations, addLocation } = useLocationStore();
  const [map, setMap] = useState<L.Map | null>(null);

  useEffect(() => {
    fetchLocations();
  }, [fetchLocations]);

  const handleMapClick = (e: L.LeafletMouseEvent) => {
    // In a real app, you might want to show a form to add location details
    const newLocation = {
      id: Date.now().toString(),
      name: 'New Location',
      description: 'Click to edit details',
      latitude: e.latlng.lat,
      longitude: e.latlng.lng,
      createdAt: new Date().toISOString(),
    };
    addLocation(newLocation);
  };

  const handleMoveEnd = () => {
    if (map) {
      setCenter([map.getCenter().lat, map.getCenter().lng]);
      setZoom(map.getZoom());
    }
  };

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ height: '100%', width: '100%' }}
      whenCreated={setMap}
      whenReady={() => {
        if (map) {
          map.on('click', handleMapClick);
          map.on('moveend', handleMoveEnd);
        }
      }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {locations.map(location => (
        <Marker
          key={location.id}
          position={[location.latitude, location.longitude]}
        >
          <Popup>
            <div>
              <h3>{location.name}</h3>
              <p>{location.description}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapView;
