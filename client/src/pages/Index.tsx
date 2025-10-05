import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { LocationSearch } from "@/components/LocationSearch";
import { ComfortSettings } from "@/components/ComfortSettings";
import { MapView } from "@/components/MapView";
import { WeatherForecast } from "@/components/WeatherForecast";

export default function Index() {
  const [coordinates, setCoordinates] = useState({
    lat: 51.5074,
    lon: -0.1278,
    name: "London, UK",
  });

  const handleLocationSelect = (lat: number, lon: number, name: string) => {
    setCoordinates({ lat, lon, name });
    console.log("Location selected:", { lat, lon, name });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(200,95%,90%)] to-[hsl(195,85%,88%)] dark:from-[hsl(220,30%,8%)] dark:to-[hsl(215,35%,12%)] transition-colors duration-500">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center space-y-3 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight" data-testid="text-hero-title">
              Your Personal Weather Assistant
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Set your comfort preferences and track weather conditions tailored to your needs
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 animate-slide-in">
            <div className="lg:col-span-2 space-y-6">
              <LocationSearch onLocationSelect={handleLocationSelect} />
              
              <MapView latitude={coordinates.lat} longitude={coordinates.lon} />

              <div className="space-y-4">
                <h2 className="text-2xl font-semibold" data-testid="text-forecast-title">
                  Weather Data (NASA Power API)
                </h2>
                <WeatherForecast latitude={coordinates.lat} longitude={coordinates.lon} />
              </div>
            </div>

            <div className="space-y-6">
              <ComfortSettings />
              
              <div className="backdrop-blur-xl bg-card/40 border border-card-border p-6 rounded-lg shadow-lg">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <span className="text-lg">📍</span>
                  Current Location
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2" data-testid="text-current-location">
                  {coordinates.name}
                </p>
                <div className="mt-4 pt-4 border-t border-border space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Latitude</span>
                    <span className="font-mono">{coordinates.lat.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Longitude</span>
                    <span className="font-mono">{coordinates.lon.toFixed(4)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
