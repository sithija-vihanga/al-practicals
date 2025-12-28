'use client';

import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import { Play, Loader2 } from 'lucide-react';

// Dynamically import simulators to reduce initial bundle size
// Using realistic versions of instruments for better visual experience
const VernierCaliper = dynamic(
  () => import('./VernierCaliperRealistic').then((mod) => ({ default: mod.VernierCaliperRealistic })),
  {
    loading: () => <SimulatorLoading name="Vernier Caliper" />,
    ssr: false
  }
);

const MicrometerScrew = dynamic(
  () => import('./MicrometerRealistic').then((mod) => ({ default: mod.MicrometerRealistic })),
  {
    loading: () => <SimulatorLoading name="Micrometer Screw Gauge" />,
    ssr: false
  }
);

const SimplePendulum = dynamic(
  () => import('./SimplePendulum').then((mod) => ({ default: mod.SimplePendulum })),
  {
    loading: () => <SimulatorLoading name="Simple Pendulum" />,
    ssr: false
  }
);

const OhmsLaw = dynamic(
  () => import('./OhmsLaw').then((mod) => ({ default: mod.OhmsLaw })),
  {
    loading: () => <SimulatorLoading name="Ohm's Law Circuit" />,
    ssr: false
  }
);

const ConvexLens = dynamic(
  () => import('./ConvexLens').then((mod) => ({ default: mod.ConvexLens })),
  {
    loading: () => <SimulatorLoading name="Convex Lens" />,
    ssr: false
  }
);

const Titration = dynamic(
  () => import('./Titration').then((mod) => ({ default: mod.Titration })),
  {
    loading: () => <SimulatorLoading name="Titration" />,
    ssr: false
  }
);

function SimulatorLoading({ name }: { name: string }) {
  return (
    <div className="flex h-[400px] flex-col items-center justify-center">
      <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
      <p className="mt-4 text-muted-foreground">Loading {name} Simulator...</p>
    </div>
  );
}

function ComingSoon({ practicalTitle, simulationType }: { practicalTitle: string; simulationType: string }) {
  return (
    <div className="flex h-[400px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted/30">
      <Play className="h-16 w-16 text-muted-foreground/50" />
      <h3 className="mt-4 text-lg font-semibold">Simulation Coming Soon</h3>
      <p className="mt-2 max-w-md text-center text-sm text-muted-foreground">
        Interactive {simulationType} simulation for {practicalTitle} is currently under development.
      </p>
      <Button className="mt-6" variant="outline">
        Notify When Ready
      </Button>
    </div>
  );
}

interface SimulatorLoaderProps {
  practicalId: string;
  practicalTitle: string;
  simulationType: string;
  graphConfig?: {
    xAxis: { label: string; unit: string };
    yAxis: { label: string; unit: string };
  };
}

export function SimulatorLoader({ practicalId, practicalTitle, simulationType, graphConfig }: SimulatorLoaderProps) {
  // Map practical IDs to their simulators
  switch (practicalId) {
    case 'phy-001':
      return <VernierCaliper />;

    case 'phy-002':
      return <MicrometerScrew />;

    case 'phy-003':
      return <SimplePendulum graphConfig={graphConfig} />;

    case 'phy-004':
      return <OhmsLaw />;

    case 'phy-005':
      return <ConvexLens />;

    // Chemistry practicals
    case 'chem-001':
    case 'chem-002':
    case 'chem-003':
      return <Titration />;

    default:
      return <ComingSoon practicalTitle={practicalTitle} simulationType={simulationType} />;
  }
}
