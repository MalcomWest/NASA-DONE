import { LocationSearch } from "../LocationSearch";

export default function LocationSearchExample() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(200,95%,90%)] to-[hsl(195,85%,88%)] dark:from-[hsl(220,30%,8%)] dark:to-[hsl(215,35%,12%)] p-8">
      <div className="max-w-2xl mx-auto">
        <LocationSearch
          onLocationSelect={(lat, lon, name) => {
            console.log("Selected location:", { lat, lon, name });
          }}
        />
      </div>
    </div>
  );
}
