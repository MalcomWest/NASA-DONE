import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Thermometer, Droplets, Wind } from "lucide-react";

export function ComfortSettings() {
  const [temperature, setTemperature] = useState([15, 25]);
  const [humidity, setHumidity] = useState([40, 60]);
  const [airQuality, setAirQuality] = useState([50]);
  const [conditions, setConditions] = useState({
    asthma: false,
    allergies: false,
    coldSensitive: false,
  });

  return (
    <Card className="backdrop-blur-xl bg-card/40 border-card-border p-6 shadow-lg">
      <h2 className="text-xl font-semibold mb-6 flex items-center gap-2" data-testid="text-settings-title">
        <Thermometer className="w-5 h-5 text-primary" />
        Comfort Preferences
      </h2>

      <div className="space-y-8">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Temperature Range (°C)</Label>
            <span className="text-sm font-semibold text-primary" data-testid="text-temperature-value">
              {temperature[0]}°C - {temperature[1]}°C
            </span>
          </div>
          <Slider
            min={-10}
            max={45}
            step={1}
            value={temperature}
            onValueChange={setTemperature}
            className="w-full"
            data-testid="slider-temperature"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>-10°C</span>
            <span>45°C</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Droplets className="w-4 h-4" />
              Humidity Range (%)
            </Label>
            <span className="text-sm font-semibold text-chart-2" data-testid="text-humidity-value">
              {humidity[0]}% - {humidity[1]}%
            </span>
          </div>
          <Slider
            min={0}
            max={100}
            step={5}
            value={humidity}
            onValueChange={setHumidity}
            className="w-full"
            data-testid="slider-humidity"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0%</span>
            <span>100%</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Wind className="w-4 h-4" />
              Air Quality Index
            </Label>
            <span className="text-sm font-semibold text-chart-4" data-testid="text-air-quality-value">
              {airQuality[0]}
            </span>
          </div>
          <Slider
            min={0}
            max={100}
            step={1}
            value={airQuality}
            onValueChange={setAirQuality}
            className="w-full"
            data-testid="slider-air-quality"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0 (Good)</span>
            <span>100 (Poor)</span>
          </div>
        </div>

        <div className="space-y-4 pt-2 border-t border-border">
          <Label className="text-sm font-medium">Respiratory Conditions</Label>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Checkbox
                id="asthma"
                checked={conditions.asthma}
                onCheckedChange={(checked) =>
                  setConditions({ ...conditions, asthma: checked as boolean })
                }
                data-testid="checkbox-asthma"
              />
              <label htmlFor="asthma" className="text-sm cursor-pointer">
                Asthma
              </label>
            </div>
            <div className="flex items-center gap-3">
              <Checkbox
                id="allergies"
                checked={conditions.allergies}
                onCheckedChange={(checked) =>
                  setConditions({ ...conditions, allergies: checked as boolean })
                }
                data-testid="checkbox-allergies"
              />
              <label htmlFor="allergies" className="text-sm cursor-pointer">
                Allergies
              </label>
            </div>
            <div className="flex items-center gap-3">
              <Checkbox
                id="coldSensitive"
                checked={conditions.coldSensitive}
                onCheckedChange={(checked) =>
                  setConditions({ ...conditions, coldSensitive: checked as boolean })
                }
                data-testid="checkbox-cold-sensitive"
              />
              <label htmlFor="coldSensitive" className="text-sm cursor-pointer">
                Cold Sensitive
              </label>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
