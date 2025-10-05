import { Card } from "@/components/ui/card";
import { Cloud, CloudRain, Sun, Wind } from "lucide-react";

interface WeatherCardProps {
  title: string;
  temperature: number;
  condition: "sunny" | "cloudy" | "rainy" | "windy";
  time: string;
}

const iconMap = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
  windy: Wind,
};

const colorMap = {
  sunny: "text-chart-3",
  cloudy: "text-muted-foreground",
  rainy: "text-chart-2",
  windy: "text-chart-5",
};

export function WeatherCard({ title, temperature, condition, time }: WeatherCardProps) {
  const Icon = iconMap[condition];

  return (
    <Card 
      className="backdrop-blur-xl bg-card/40 border-card-border p-6 shadow-lg hover-elevate transition-all duration-200 hover:shadow-xl cursor-pointer"
      data-testid={`card-weather-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm text-muted-foreground">{title}</h3>
          <Icon className={`w-8 h-8 ${colorMap[condition]}`} />
        </div>
        <div className="space-y-1">
          <p className="text-4xl font-bold" data-testid={`text-temperature-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {temperature}°
          </p>
          <p className="text-sm text-muted-foreground capitalize">{condition}</p>
        </div>
        <p className="text-xs text-muted-foreground">{time}</p>
      </div>
    </Card>
  );
}
