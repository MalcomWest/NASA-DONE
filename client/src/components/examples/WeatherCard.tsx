import { WeatherCard } from "../WeatherCard";

export default function WeatherCardExample() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(200,95%,90%)] to-[hsl(195,85%,88%)] dark:from-[hsl(220,30%,8%)] dark:to-[hsl(215,35%,12%)] p-8">
      <div className="max-w-6xl mx-auto grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <WeatherCard
          title="Now"
          temperature={18}
          condition="cloudy"
          time="Current"
        />
        <WeatherCard
          title="Morning"
          temperature={15}
          condition="rainy"
          time="06:00 AM"
        />
        <WeatherCard
          title="Afternoon"
          temperature={22}
          condition="sunny"
          time="02:00 PM"
        />
        <WeatherCard
          title="Evening"
          temperature={16}
          condition="windy"
          time="08:00 PM"
        />
      </div>
    </div>
  );
}
