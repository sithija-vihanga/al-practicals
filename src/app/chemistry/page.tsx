import Link from 'next/link';
import { FlaskConical, Clock, Search, Beaker, Flame, TestTube } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { chemistryPracticals, chemistryUnits } from '@/data/chemistry-practicals';

export const metadata = {
  title: 'Chemistry Practicals | AL Practicals',
  description: 'Explore all A/L Chemistry practicals with interactive simulations and step-by-step guides.',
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
    case 'titration':
      return '🧪';
    case 'qualitative':
      return '🔬';
    case 'organic':
      return '🧬';
    case 'gas':
      return '💨';
    default:
      return '⚗️';
  }
}

export default function ChemistryPage() {
  const totalPracticals = chemistryUnits.reduce((sum, u) => sum + u.practicalCount, 0);
  const implementedCount = chemistryPracticals.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/50 to-background dark:from-emerald-950/10">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg">
                <FlaskConical className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Chemistry Practicals</h1>
                <p className="text-muted-foreground">
                  {implementedCount} of {totalPracticals} practicals available
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                NIE Syllabus 2017
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Category Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-background transition-all hover:shadow-md dark:from-emerald-950/20">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <Beaker className="h-10 w-10 text-emerald-600" />
              <h3 className="mt-2 font-semibold">Titrations</h3>
              <p className="text-sm text-muted-foreground">Volumetric Analysis</p>
              <Badge variant="secondary" className="mt-2">
                {chemistryPracticals.filter(p => p.simulationType === 'titration').length} Available
              </Badge>
            </CardContent>
          </Card>
          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-background transition-all hover:shadow-md dark:from-purple-950/20">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <TestTube className="h-10 w-10 text-purple-600" />
              <h3 className="mt-2 font-semibold">Qualitative</h3>
              <p className="text-sm text-muted-foreground">Ion Identification</p>
              <Badge variant="secondary" className="mt-2">
                {chemistryPracticals.filter(p => p.simulationType === 'qualitative').length} Available
              </Badge>
            </CardContent>
          </Card>
          <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-background transition-all hover:shadow-md dark:from-orange-950/20">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <Flame className="h-10 w-10 text-orange-600" />
              <h3 className="mt-2 font-semibold">Organic Tests</h3>
              <p className="text-sm text-muted-foreground">Functional Groups</p>
              <Badge variant="secondary" className="mt-2">
                {chemistryPracticals.filter(p => p.simulationType === 'organic').length} Available
              </Badge>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-background transition-all hover:shadow-md dark:from-blue-950/20">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <FlaskConical className="h-10 w-10 text-blue-600" />
              <h3 className="mt-2 font-semibold">Gas Prep</h3>
              <p className="text-sm text-muted-foreground">Gas Properties</p>
              <Badge variant="secondary" className="mt-2">
                {chemistryPracticals.filter(p => p.simulationType === 'gas').length} Available
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for filtering */}
        <Tabs defaultValue="all" className="w-full">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TabsList>
              <TabsTrigger value="all">All Practicals</TabsTrigger>
              <TabsTrigger value="titration">Titrations</TabsTrigger>
              <TabsTrigger value="qualitative">Qualitative</TabsTrigger>
              <TabsTrigger value="organic">Organic</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all" className="mt-0">
            <PracticalsList practicals={chemistryPracticals} />
          </TabsContent>
          <TabsContent value="titration" className="mt-0">
            <PracticalsList practicals={chemistryPracticals.filter((p) => p.simulationType === 'titration')} />
          </TabsContent>
          <TabsContent value="qualitative" className="mt-0">
            <PracticalsList practicals={chemistryPracticals.filter((p) => p.simulationType === 'qualitative')} />
          </TabsContent>
          <TabsContent value="organic" className="mt-0">
            <PracticalsList practicals={chemistryPracticals.filter((p) => p.simulationType === 'organic')} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function PracticalsList({ practicals }: { practicals: typeof chemistryPracticals }) {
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
        <Link key={practical.id} href={`/chemistry/practicals/${practical.id}`} className="group">
          <Card className="h-full transition-all hover:border-emerald-300 hover:shadow-md">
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
              <CardTitle className="line-clamp-2 text-lg transition-colors group-hover:text-emerald-600">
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
                {practical.colorChanges && practical.colorChanges.length > 0 && (
                  <div className="flex gap-1">
                    {practical.colorChanges.slice(0, 3).map((change, idx) => (
                      <span
                        key={idx}
                        className="h-4 w-4 rounded-full border"
                        style={{ backgroundColor: change.toColor }}
                        title={change.description}
                      />
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <Badge variant="secondary" className="text-xs">
                  {practical.category}
                </Badge>
                <Button variant="ghost" size="sm" className="text-emerald-600">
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
