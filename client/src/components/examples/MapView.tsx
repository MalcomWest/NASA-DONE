import { MapView } from "../MapView";

export default function MapViewExample() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(200,95%,90%)] to-[hsl(195,85%,88%)] dark:from-[hsl(220,30%,8%)] dark:to-[hsl(215,35%,12%)] p-8">
      <div className="max-w-4xl mx-auto">
        <MapView latitude={51.5074} longitude={-0.1278} />
      </div>
    </div>
  );
}
