import { Link } from 'react-router';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Crown, Layers, Trophy, Share2, Swords } from 'lucide-react';
import logoImg from '@/assets/logo.avif';

const FEATURES = [
  {
    icon: Users,
    title: 'Unit Database',
    description: 'Browse all units with stats, abilities, and faction info',
    link: '/units',
  },
  {
    icon: Crown,
    title: 'God Database',
    description: 'Explore gods, their skills, and synergy alignments',
    link: '/gods',
  },
  {
    icon: Layers,
    title: 'Team Builder',
    description: 'Drag-and-drop team builder with 2×3 grid positioning',
    link: '/builder',
  },
  {
    icon: Trophy,
    title: 'Community Builds',
    description: 'Browse and search community team compositions by build ID',
    link: '/builds',
  },
  {
    icon: Swords,
    title: 'Combat Simulation',
    description: 'Simulate fights and analyze DPS/survivability',
    link: '/builder',
  },
  {
    icon: Share2,
    title: 'Share Builds',
    description: 'Generate shareable links for your team compositions',
    link: '/builder',
  },
];

export function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="space-y-4 py-12 text-center">
        <div className="flex flex-col items-center justify-center">
          <img src={logoImg} alt="Mythic Tactics" className="h-60 w-60 object-contain" />
          <h1 className="-mt-14 text-2xl font-bold tracking-tight md:text-3xl">Builder</h1>
        </div>
        <p className="text-muted-foreground text-xs italic">
          Fan-made tool &mdash; not affiliated with the official game
        </p>
        <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
          Plan your team compositions, explore synergies, simulate combat, and share your builds.
          The ultimate companion for Mythic Tactics.
        </p>
        <div className="flex justify-center gap-3 pt-4">
          <Link to="/builder" className={cn(buttonVariants({ size: 'lg' }))}>
            Open Builder
          </Link>
          <Link to="/units" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}>
            Browse Units
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <Link key={feature.title} to={feature.link}>
            <Card className="hover:border-primary/50 h-full cursor-pointer transition-colors">
              <CardHeader>
                <feature.icon className="text-primary mb-2 h-8 w-8" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </section>

      {/* How to Play */}
      <section className="mx-auto max-w-3xl space-y-4">
        <h2 className="text-center text-2xl font-bold">How to Play</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">1. Choose a God</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Pick a god that defines your comp direction with global modifiers and synergy bonuses.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">2. Build Your Team</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Select units from the pool and position them on the 2×3 board strategically.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">3. Position Wisely</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Frontline tanks absorb damage. Backline DPS deals damage. Mispositioning = defeat.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">4. Dominate</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Combat resolves automatically based on stats, abilities, positioning, and synergies.
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
