import { ComfortSettings } from "../ComfortSettings";

export default function ComfortSettingsExample() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(200,95%,90%)] to-[hsl(195,85%,88%)] dark:from-[hsl(220,30%,8%)] dark:to-[hsl(215,35%,12%)] p-8">
      <div className="max-w-md mx-auto">
        <ComfortSettings />
      </div>
    </div>
  );
}
