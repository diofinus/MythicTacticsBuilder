import { Separator } from '@/components/ui/separator';

export function Footer() {
  return (
    <footer className="mt-auto">
      <Separator />
      <div className="text-muted-foreground container mx-auto space-y-1 px-4 py-6 text-center text-sm">
        <p>Mythic Tactics Builder &mdash; Plan, Build, Dominate</p>
        <p className="text-xs italic">
          Fan-made tool &mdash; not affiliated with or endorsed by the official game
        </p>
      </div>
    </footer>
  );
}
