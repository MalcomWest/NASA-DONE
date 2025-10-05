import { useState, useCallback, useEffect } from "react";
import { Search, MapPin, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

interface Location {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

interface LocationSearchProps {
  onLocationSelect: (lat: number, lon: number, name: string) => void;
}

export function LocationSearch({ onLocationSelect }: LocationSearchProps) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Location[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchLocation = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchQuery
        )}&limit=5`
      );
      const data = await response.json();
      setSuggestions(data);
    } catch (error) {
      console.error("Location search error:", error);
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      searchLocation(query);
    }, 800);

    return () => clearTimeout(timer);
  }, [query, searchLocation]);

  const handleSelect = (location: Location) => {
    setQuery(location.display_name);
    setSuggestions([]);
    setShowSuggestions(false);
    onLocationSelect(
      parseFloat(location.lat),
      parseFloat(location.lon),
      location.display_name
    );
  };

  return (
    <div className="relative w-full">
      <Card className="backdrop-blur-xl bg-card/40 border-card-border p-4 shadow-lg">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for a location..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            className="pl-11 pr-11 h-12 bg-background/50 border-border"
            data-testid="input-location-search"
          />
          {loading && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 animate-spin text-primary" />
          )}
        </div>
      </Card>

      {showSuggestions && suggestions.length > 0 && (
        <Card className="absolute top-full mt-2 w-full backdrop-blur-xl bg-card/95 border-card-border shadow-xl z-50 max-h-80 overflow-y-auto">
          {suggestions.map((location) => (
            <button
              key={location.place_id}
              onClick={() => handleSelect(location)}
              className="w-full px-4 py-3 flex items-start gap-3 hover-elevate active-elevate-2 text-left transition-all"
              data-testid={`button-location-${location.place_id}`}
            >
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm line-clamp-2">{location.display_name}</span>
            </button>
          ))}
        </Card>
      )}
    </div>
  );
}
