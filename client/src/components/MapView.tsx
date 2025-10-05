import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import { Card } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

interface MapViewProps {
  latitude: number;
  longitude: number;
}

export function MapView({ latitude, longitude }: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const marker = useRef<mapboxgl.Marker | null>(null);
  const [mapError, setMapError] = useState(false);

  useEffect(() => {
    const token = import.meta.env.VITE_MAPBOX_TOKEN;
    
    if (!token) {
      setMapError(true);
      return;
    }

    if (!mapContainer.current || map.current) return;

    mapboxgl.accessToken = token;

    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: "mapbox://styles/mapbox/light-v11",
        center: [longitude, latitude],
        zoom: 10,
      });

      marker.current = new mapboxgl.Marker({
        color: "#0080FF",
      })
        .setLngLat([longitude, latitude])
        .addTo(map.current);

      map.current.addControl(new mapboxgl.NavigationControl(), "top-right");
    } catch (error) {
      console.error("Map initialization error:", error);
      setMapError(true);
    }

    return () => {
      marker.current?.remove();
      map.current?.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    if (map.current && marker.current) {
      map.current.flyTo({
        center: [longitude, latitude],
        zoom: 12,
        duration: 2000,
      });

      marker.current.setLngLat([longitude, latitude]);
    }
  }, [latitude, longitude]);

  if (mapError) {
    return (
      <Card className="backdrop-blur-xl bg-card/40 border-card-border p-8 shadow-lg">
        <div className="flex flex-col items-center justify-center text-center gap-4 h-64">
          <AlertCircle className="w-12 h-12 text-muted-foreground" />
          <div className="space-y-2">
            <h3 className="font-semibold">Map Preview</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Add VITE_MAPBOX_TOKEN to your environment to enable interactive map
            </p>
            <p className="text-xs text-muted-foreground">
              Selected: {latitude.toFixed(4)}, {longitude.toFixed(4)}
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="backdrop-blur-xl bg-card/40 border-card-border overflow-hidden shadow-lg">
      <div
        ref={mapContainer}
        className="w-full h-64 md:h-96"
        data-testid="map-container"
      />
    </Card>
  );
}
