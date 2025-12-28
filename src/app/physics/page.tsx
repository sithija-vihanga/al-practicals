import Link from 'next/link';
import { Atom, Clock, LineChart, Filter, Search } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { physicsPracticals, physicsUnits } from '@/data/physics-practicals';

export const metadata = {
  title: 'Physics Practicals | AL Practicals',
  description: 'Explore all A/L Physics practicals with interactive simulations and step-by-step guides.',
};

function getDifficultyColor(difficulty: string) {
  switch (difficulty) {
    case 'basic':
      return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    case 'intermediate':
      return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
    case 'advanced':
      return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    default:
      return 'bg-gray-100 text-gray-700';
  }
}

function getSimulationTypeIcon(type: string) {
  switch (type) {
    case 'measurement':
      return '📏';
    case 'circuit':
      return '⚡';
    case 'optics':
      return '🔦';
    case 'mechanics':
      return '⚙️';
    default:
      return '🔬';
  }
}

export default function PhysicsPage() {
  const totalPracticals = physicsUnits.reduce((sum, u) => sum + u.practicalCount, 0);
  const implementedCount = physicsPracticals.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/50 to-background dark:from-blue-950/10">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500 text-white shadow-lg">
                <Atom className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Physics Practicals</h1>
                <p className="text-muted-foreground">
                  {implementedCount} of {totalPracticals} practicals available
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                NIE Syllabus 2017
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Units Overview */}
        <div className="mb-8">
          <h2 className="mb-4 text-xl font-semibold">Units Overview</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {physicsUnits.map((unit) => {
              const unitPracticals = physicsPracticals.filter((p) => p.unit === unit.id);
              return (
                <Card key={unit.id} className="transition-all hover:border-blue-300 hover:shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                        {unit.id}
                      </span>
                      <div className="flex-1 truncate">
                        <p className="truncate text-sm font-medium">{unit.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {unitPracticals.length}/{unit.practicalCount}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Tabs for filtering */}
        <Tabs defaultValue="all" className="w-full">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TabsList>
              <TabsTrigger value="all">All Practicals</TabsTrigger>
              <TabsTrigger value="measurement">Measurements</TabsTrigger>
              <TabsTrigger value="circuit">Circuits</TabsTrigger>
              <TabsTrigger value="mechanics">Mechanics</TabsTrigger>
              <TabsTrigger value="optics">Optics</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all" className="mt-0">
            <PracticalsList practicals={physicsPracticals} />
          </TabsContent>
          <TabsContent value="measurement" className="mt-0">
            <PracticalsList practicals={physicsPracticals.filter((p) => p.simulationType === 'measurement')} />
          </TabsContent>
          <TabsContent value="circuit" className="mt-0">
            <PracticalsList practicals={physicsPracticals.filter((p) => p.simulationType === 'circuit')} />
          </TabsContent>
          <TabsContent value="mechanics" className="mt-0">
            <PracticalsList practicals={physicsPracticals.filter((p) => p.simulationType === 'mechanics')} />
          </TabsContent>
          <TabsContent value="optics" className="mt-0">
            <PracticalsList practicals={physicsPracticals.filter((p) => p.simulationType === 'optics')} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function PracticalsList({ practicals }: { practicals: typeof physicsPracticals }) {
  if (practicals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
          <Search className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="mt-4 text-lg font-semibold">No practicals found</h3>
        <p className="text-muted-foreground">More practicals will be added soon.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {practicals.map((practical) => (
        <Link key={practical.id} href={`/physics/practicals/${practical.id}`} className="group">
          <Card className="h-full transition-all hover:border-blue-300 hover:shadow-md">
            <CardHeader>
              <div className="mb-2 flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{getSimulationTypeIcon(practical.simulationType)}</span>
                  <Badge variant="outline" className="text-xs">
                    Unit {practical.unit}
                  </Badge>
                </div>
                <Badge className={getDifficultyColor(practical.difficulty)}>
                  {practical.difficulty}
                </Badge>
              </div>
              <CardTitle className="line-clamp-2 text-lg transition-colors group-hover:text-blue-600">
                {practical.title}
              </CardTitle>
              <CardDescription className="line-clamp-2">
                {practical.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {practical.duration}
                </span>
                {practical.graphType !== 'none' && (
                  <span className="flex items-center gap-1">
                    <LineChart className="h-4 w-4" />
                    Graph Required
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <Badge variant="secondary" className="text-xs">
                  {practical.category}
                </Badge>
                <Button variant="ghost" size="sm" className="text-blue-600">
                  View Practical →
                </Button>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
