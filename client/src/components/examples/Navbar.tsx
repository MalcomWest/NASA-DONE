import { ThemeProvider } from "../ThemeProvider";
import { Navbar } from "../Navbar";

export default function NavbarExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-[hsl(200,95%,90%)] to-[hsl(195,85%,88%)] dark:from-[hsl(220,30%,8%)] dark:to-[hsl(215,35%,12%)]">
        <Navbar />
        <div className="pt-24 px-4 text-center">
          <p className="text-muted-foreground">Navbar with theme toggle</p>
        </div>
      </div>
    </ThemeProvider>
  );
}
