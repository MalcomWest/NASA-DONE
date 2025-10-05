import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Thermometer, Wind, Droplets, CloudRain, Sun, Loader2 } from "lucide-react";

interface WeatherForecastProps {
  latitude: number;
  longitude: number;
}

interface WeatherData {
  date: string;
  tempMax: number;
  tempMin: number;
  windSpeed: number;
  humidity: number;
  precipitation: number;
  solarRadiation: number;
}

async function fetchNASAWeatherData(lat: number, lon: number): Promise<WeatherData[]> {
  const apiKey = import.meta.env.NASA_POWER_API_KEY;
  
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 7);
  
  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}${month}${day}`;
  };
  
  const url = `https://power.larc.nasa.gov/api/temporal/daily/point?parameters=T2M_MAX,T2M_MIN,WS2M,RH2M,PRECTOTCORR,ALLSKY_SFC_SW_DWN&community=RE&longitude=${lon}&latitude=${lat}&start=${formatDate(startDate)}&end=${formatDate(endDate)}&format=JSON`;
  
  const headers: HeadersInit = {};
  if (apiKey) {
    headers['X-API-Key'] = apiKey;
  }
  
  const response = await fetch(url, { headers });
  
  if (!response.ok) {
    throw new Error(`NASA Power API error: ${response.status}`);
  }
  
  const data = await response.json();
  const parameters = data.properties.parameter;
  
  const dates = Object.keys(parameters.T2M_MAX);
  
  return dates.slice(-7).map((date) => ({
    date,
    tempMax: parameters.T2M_MAX[date],
    tempMin: parameters.T2M_MIN[date],
    windSpeed: parameters.WS2M[date],
    humidity: parameters.RH2M[date],
    precipitation: parameters.PRECTOTCORR[date],
    solarRadiation: parameters.ALLSKY_SFC_SW_DWN[date],
  }));
}

export function WeatherForecast({ latitude, longitude }: WeatherForecastProps) {
  const [key, setKey] = useState(0);

  useEffect(() => {
    setKey(prev => prev + 1);
  }, [latitude, longitude]);

  const { data: weatherData, isLoading, error } = useQuery({
    queryKey: ['/api/nasa-weather', latitude, longitude, key],
    queryFn: () => fetchNASAWeatherData(latitude, longitude),
    staleTime: 1000 * 60 * 60,
    refetchOnWindowFocus: false,
  });

  if (isLoading) {
    return (
      <Card className="backdrop-blur-xl bg-card/40 border-card-border p-8 shadow-lg">
        <div className="flex items-center justify-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading weather data...</p>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="backdrop-blur-xl bg-card/40 border-card-border p-8 shadow-lg">
        <p className="text-destructive text-center">Failed to load weather data. Please try again.</p>
      </Card>
    );
  }

  if (!weatherData || weatherData.length === 0) {
    return (
      <Card className="backdrop-blur-xl bg-card/40 border-card-border p-8 shadow-lg">
        <p className="text-muted-foreground text-center">No weather data available.</p>
      </Card>
    );
  }

  const formatDate = (dateStr: string) => {
    const year = dateStr.slice(0, 4);
    const month = dateStr.slice(4, 6);
    const day = dateStr.slice(6, 8);
    const date = new Date(`${year}-${month}-${day}`);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const latestData = weatherData[weatherData.length - 1];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <Card 
          className="backdrop-blur-xl bg-card/40 border-card-border p-6 shadow-lg hover-elevate transition-all"
          data-testid="card-temperature"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <Thermometer className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold">Temperature</h3>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-chart-3" data-testid="text-temp-max">
                {latestData.tempMax.toFixed(1)}°C
              </span>
              <span className="text-sm text-muted-foreground">Max</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-chart-5" data-testid="text-temp-min">
                {latestData.tempMin.toFixed(1)}°C
              </span>
              <span className="text-sm text-muted-foreground">Min</span>
            </div>
            <p className="text-xs text-muted-foreground pt-2">
              {formatDate(latestData.date)}
            </p>
          </div>
        </Card>

        <Card 
          className="backdrop-blur-xl bg-card/40 border-card-border p-6 shadow-lg hover-elevate transition-all"
          data-testid="card-wind"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-chart-5/10">
              <Wind className="w-5 h-5 text-chart-5" />
            </div>
            <h3 className="font-semibold">Wind Speed</h3>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold" data-testid="text-wind-speed">
                {latestData.windSpeed.toFixed(1)}
              </span>
              <span className="text-sm text-muted-foreground">m/s</span>
            </div>
            <p className="text-xs text-muted-foreground pt-2">
              {formatDate(latestData.date)}
            </p>
          </div>
        </Card>

        <Card 
          className="backdrop-blur-xl bg-card/40 border-card-border p-6 shadow-lg hover-elevate transition-all"
          data-testid="card-humidity"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-chart-2/10">
              <Droplets className="w-5 h-5 text-chart-2" />
            </div>
            <h3 className="font-semibold">Humidity</h3>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold" data-testid="text-humidity">
                {latestData.humidity.toFixed(1)}
              </span>
              <span className="text-sm text-muted-foreground">%</span>
            </div>
            <p className="text-xs text-muted-foreground pt-2">
              {formatDate(latestData.date)}
            </p>
          </div>
        </Card>

        <Card 
          className="backdrop-blur-xl bg-card/40 border-card-border p-6 shadow-lg hover-elevate transition-all"
          data-testid="card-precipitation"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-chart-1/10">
              <CloudRain className="w-5 h-5 text-chart-1" />
            </div>
            <h3 className="font-semibold">Precipitation</h3>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold" data-testid="text-precipitation">
                {latestData.precipitation.toFixed(2)}
              </span>
              <span className="text-sm text-muted-foreground">mm</span>
            </div>
            <p className="text-xs text-muted-foreground pt-2">
              {formatDate(latestData.date)}
            </p>
          </div>
        </Card>

        <Card 
          className="backdrop-blur-xl bg-card/40 border-card-border p-6 shadow-lg hover-elevate transition-all"
          data-testid="card-solar"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-chart-3/10">
              <Sun className="w-5 h-5 text-chart-3" />
            </div>
            <h3 className="font-semibold">Solar Radiation</h3>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold" data-testid="text-solar">
                {latestData.solarRadiation.toFixed(2)}
              </span>
              <span className="text-sm text-muted-foreground">kW/m²</span>
            </div>
            <p className="text-xs text-muted-foreground pt-2">
              {formatDate(latestData.date)}
            </p>
          </div>
        </Card>
      </div>

      <Card className="backdrop-blur-xl bg-card/40 border-card-border p-6 shadow-lg">
        <h3 className="font-semibold mb-4">7-Day History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-2">Date</th>
                <th className="text-right py-2 px-2">Max Temp</th>
                <th className="text-right py-2 px-2">Min Temp</th>
                <th className="text-right py-2 px-2">Wind</th>
                <th className="text-right py-2 px-2">Humidity</th>
                <th className="text-right py-2 px-2">Precip</th>
              </tr>
            </thead>
            <tbody>
              {weatherData.map((day, index) => (
                <tr key={index} className="border-b border-border/50 hover-elevate">
                  <td className="py-2 px-2 text-muted-foreground">{formatDate(day.date)}</td>
                  <td className="text-right py-2 px-2">{day.tempMax.toFixed(1)}°C</td>
                  <td className="text-right py-2 px-2">{day.tempMin.toFixed(1)}°C</td>
                  <td className="text-right py-2 px-2">{day.windSpeed.toFixed(1)} m/s</td>
                  <td className="text-right py-2 px-2">{day.humidity.toFixed(0)}%</td>
                  <td className="text-right py-2 px-2">{day.precipitation.toFixed(2)} mm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
