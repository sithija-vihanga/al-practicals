'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SimulatorLoader } from '@/components/simulators/SimulatorLoader';

interface SimulationSectionProps {
  practicalId: string;
  practicalTitle: string;
  simulationType: string;
  graphConfig?: {
    xAxis: { label: string; unit: string };
    yAxis: { label: string; unit: string };
  };
}

export function SimulationSection({ practicalId, practicalTitle, simulationType, graphConfig }: SimulationSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Interactive Simulation</CardTitle>
        <CardDescription>
          Practice the experiment with our virtual simulation
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SimulatorLoader
          practicalId={practicalId}
          practicalTitle={practicalTitle}
          simulationType={simulationType}
          graphConfig={graphConfig}
        />
      </CardContent>
    </Card>
  );
}
