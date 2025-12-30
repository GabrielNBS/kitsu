import { ToggleThemeButton } from "@/ui/ToggleThemeButton";

export default function Home() {
  return (
    <div className="h-dvh bg-background">
      <h1 className="text-2xl font-bold text-accent">No inicio era verbo, e o verbo se fez carne.</h1>
      <ToggleThemeButton />
    </div>
  );
}
