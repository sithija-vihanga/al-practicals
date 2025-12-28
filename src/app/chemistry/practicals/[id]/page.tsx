import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowLeft, Clock, ChevronRight, Play, FileQuestion, BookOpen, Beaker, Palette } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { chemistryPracticals } from '@/data/chemistry-practicals';
import { SimulationSection } from '@/components/physics/SimulationSection';
import { PastPaperQuiz } from '@/components/PastPaperQuiz';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const practical = chemistryPracticals.find((p) => p.id === id);

  if (!practical) {
    return { title: 'Practical Not Found | AL Practicals' };
  }

  return {
    title: `${practical.title} | AL Practicals`,
    description: practical.description,
  };
}

export async function generateStaticParams() {
  return chemistryPracticals.map((practical) => ({
    id: practical.id,
  }));
}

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

export default async function ChemistryPracticalPage({ params }: PageProps) {
  const { id } = await params;
  const practical = chemistryPracticals.find((p) => p.id === id);

  if (!practical) {
    notFound();
  }

  const currentIndex = chemistryPracticals.findIndex((p) => p.id === id);
  const prevPractical = currentIndex > 0 ? chemistryPracticals[currentIndex - 1] : null;
  const nextPractical = currentIndex < chemistryPracticals.length - 1 ? chemistryPracticals[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-background">
      {/* Compact Header */}
      <div className="border-b bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm">
              <Link href="/chemistry" className="text-muted-foreground hover:text-foreground flex items-center gap-1">
                <ArrowLeft className="h-4 w-4" />
                Chemistry
              </Link>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">{practical.id.toUpperCase()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={getDifficultyColor(practical.difficulty)}>
                {practical.difficulty}
              </Badge>
              <Badge variant="secondary">
                <Clock className="mr-1 h-3 w-3" />
                {practical.duration}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6">
        {/* Title Section */}
        <div className="mb-6">
          <Badge variant="outline" className="mb-2">
            {practical.category}
          </Badge>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {practical.title}
          </h1>
          {practical.titleSinhala && (
            <p className="mt-1 text-muted-foreground">
              {practical.titleSinhala}
            </p>
          )}
        </div>

        {/* Main Tabs - Simplified */}
        <Tabs defaultValue="simulation" className="w-full">
          <TabsList className="mb-6 w-full justify-start border-b bg-transparent p-0">
            <TabsTrigger
              value="simulation"
              className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              <Play className="h-4 w-4" />
              Simulation
            </TabsTrigger>
            <TabsTrigger
              value="guide"
              className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              <BookOpen className="h-4 w-4" />
              Guide
            </TabsTrigger>
            <TabsTrigger
              value="pastpapers"
              className="gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              <FileQuestion className="h-4 w-4" />
              Past Papers
            </TabsTrigger>
          </TabsList>

          {/* Simulation Tab */}
          <TabsContent value="simulation" className="mt-0">
            <SimulationSection
              practicalId={practical.id}
              practicalTitle={practical.title}
              simulationType={practical.simulationType}
              graphConfig={practical.graphConfig}
            />
          </TabsContent>

          {/* Guide Tab */}
          <TabsContent value="guide" className="mt-0">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Quick Summary */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{practical.description}</p>
                  </CardContent>
                </Card>

                {/* Color Changes (for chemistry) */}
                {practical.colorChanges && practical.colorChanges.length > 0 && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Palette className="h-5 w-5" />
                        Color Changes
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {practical.colorChanges.map((change, idx) => (
                          <div key={idx} className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                            <div className="flex items-center gap-2">
                              <div
                                className="h-8 w-8 rounded-full border-2 border-white shadow"
                                style={{ backgroundColor: change.fromColor }}
                              />
                              <ChevronRight className="h-4 w-4" />
                              <div
                                className="h-8 w-8 rounded-full border-2 border-white shadow"
                                style={{ backgroundColor: change.toColor }}
                              />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-sm">{change.stage}</p>
                              <p className="text-xs text-muted-foreground">{change.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Theory - Collapsible */}
                <details className="group rounded-lg border" open>
                  <summary className="flex cursor-pointer items-center justify-between p-4 font-semibold">
                    Theory & Background
                    <ChevronRight className="h-5 w-5 transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="border-t px-4 py-3">
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                      {practical.theory.split('\n\n').map((paragraph, idx) => (
                        <p key={idx} className="mb-3 whitespace-pre-wrap text-sm">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </details>

                {/* Procedure - Collapsible */}
                <details className="group rounded-lg border">
                  <summary className="flex cursor-pointer items-center justify-between p-4 font-semibold">
                    Step-by-Step Procedure
                    <ChevronRight className="h-5 w-5 transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="border-t px-4 py-3">
                    <ol className="space-y-4">
                      {practical.procedure.map((step) => (
                        <li key={step.step} className="flex gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">
                            {step.step}
                          </span>
                          <div className="flex-1">
                            <p className="text-sm">{step.instruction}</p>
                            {step.tip && (
                              <p className="mt-1 text-xs text-blue-600 dark:text-blue-400">
                                Tip: {step.tip}
                              </p>
                            )}
                            {step.warning && (
                              <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">
                                Warning: {step.warning}
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </details>

                {/* Precautions - Collapsible */}
                <details className="group rounded-lg border">
                  <summary className="flex cursor-pointer items-center justify-between p-4 font-semibold">
                    Precautions
                    <ChevronRight className="h-5 w-5 transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="border-t px-4 py-3">
                    <ul className="space-y-2">
                      {practical.precautions.map((precaution, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                          {precaution}
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                {/* Apparatus */}
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Beaker className="h-4 w-4" />
                      Apparatus
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1.5">
                      {practical.apparatus.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Expected Results */}
                {practical.expectedResults && practical.expectedResults.length > 0 && (
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">Expected Results</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {practical.expectedResults.map((result, idx) => (
                          <li key={idx} className="rounded-lg bg-muted/50 p-2">
                            <p className="text-xs text-muted-foreground">{result.parameter}</p>
                            <p className="font-semibold">
                              {result.expectedValue} {result.unit}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Past Papers Tab */}
          <TabsContent value="pastpapers" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileQuestion className="h-5 w-5" />
                  Past Paper Questions (2014-2024)
                </CardTitle>
                <CardDescription>
                  Practice with actual A/L examination questions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PastPaperQuiz practicalId={practical.id} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Bottom Navigation */}
        <div className="mt-8 flex items-center justify-between border-t pt-6">
          {prevPractical ? (
            <Button asChild variant="outline" size="sm">
              <Link href={`/chemistry/practicals/${prevPractical.id}`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">
                  {prevPractical.title.length > 25
                    ? prevPractical.title.substring(0, 25) + '...'
                    : prevPractical.title}
                </span>
                <span className="sm:hidden">Previous</span>
              </Link>
            </Button>
          ) : (
            <div />
          )}
          {nextPractical && (
            <Button asChild size="sm" className="bg-emerald-600 hover:bg-emerald-700">
              <Link href={`/chemistry/practicals/${nextPractical.id}`}>
                <span className="hidden sm:inline">
                  {nextPractical.title.length > 25
                    ? nextPractical.title.substring(0, 25) + '...'
                    : nextPractical.title}
                </span>
                <span className="sm:hidden">Next</span>
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
