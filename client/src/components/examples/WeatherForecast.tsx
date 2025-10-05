import { WeatherForecast } from "../WeatherForecast";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";

export default function WeatherForecastExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gradient-to-br from-[hsl(200,95%,90%)] to-[hsl(195,85%,88%)] dark:from-[hsl(220,30%,8%)] dark:to-[hsl(215,35%,12%)] p-8">
        <div className="max-w-6xl mx-auto">
          <WeatherForecast latitude={23.1890757} longitude={79.9394503} />
        </div>
      </div>
    </QueryClientProvider>
  );
}
