import { Metadata } from 'next';
import { LineChart } from 'lucide-react';
import { GraphPlotter } from '@/components/shared/GraphPlotter';

export const metadata: Metadata = {
  title: 'Graph Plotting Tool | AL Practicals',
  description: 'Professional graph plotting tool for A/L Physics and Chemistry practicals with linear regression analysis.',
};

export default function GraphingToolPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50/50 to-background dark:from-purple-950/10">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-lg">
              <LineChart className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Graph Plotting Tool</h1>
              <p className="text-muted-foreground">
                Plot experimental data with automatic best-fit line and analysis
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <GraphPlotter
          initialConfig={{
            xLabel: 'Length (L)',
            yLabel: 'Period² (T²)',
            xUnit: 'm',
            yUnit: 's²',
            title: 'Simple Pendulum: T² vs L',
          }}
        />
      </div>
    </div>
  );
}
