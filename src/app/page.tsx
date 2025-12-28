import Link from 'next/link';
import { Atom, FlaskConical, LineChart, BookOpen, ChevronRight, Beaker, Zap, Eye, Thermometer } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { physicsPracticals, physicsUnits } from '@/data/physics-practicals';

const features = [
  {
    icon: Eye,
    title: 'Interactive Simulations',
    description: 'Realistic virtual experiments with real-time feedback and animations.',
  },
  {
    icon: LineChart,
    title: 'Graph Plotting',
    description: 'Professional graph tool with best-fit lines and gradient calculations.',
  },
  {
    icon: Beaker,
    title: 'Virtual Instruments',
    description: 'Practice with vernier calipers, micrometers, burettes, and more.',
  },
  {
    icon: BookOpen,
    title: 'Step-by-Step Guides',
    description: 'Detailed procedures with tips, warnings, and precautions.',
  },
];

const physicsCategories = [
  { name: 'Measurements', icon: '📏', count: physicsUnits.find(u => u.id === 1)?.practicalCount || 0 },
  { name: 'Mechanics', icon: '⚙️', count: physicsUnits.find(u => u.id === 2)?.practicalCount || 0 },
  { name: 'Oscillations', icon: '🌊', count: physicsUnits.find(u => u.id === 3)?.practicalCount || 0 },
  { name: 'Optics', icon: '🔦', count: physicsUnits.find(u => u.id === 4)?.practicalCount || 0 },
  { name: 'Electricity', icon: '⚡', count: physicsUnits.find(u => u.id === 8)?.practicalCount || 0 },
];

const chemistryCategories = [
  { name: 'Titrations', icon: '🧪', count: 12 },
  { name: 'Qualitative Analysis', icon: '🔬', count: 18 },
  { name: 'Organic Tests', icon: '🧬', count: 10 },
  { name: 'Gas Preparations', icon: '💨', count: 5 },
];

export default function Home() {
  const implementedCount = physicsPracticals.length;
  const totalPhysics = physicsUnits.reduce((sum, u) => sum + u.practicalCount, 0);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-background to-background dark:from-blue-950/20">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">
              Based on NIE Sri Lanka A/L Syllabus 2017
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              <span className="text-blue-600">Physics</span> &{' '}
              <span className="text-emerald-600">Chemistry</span>
              <br />
              Interactive Practicals
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Master your A/L laboratory experiments with our interactive virtual simulations.
              Practice anytime, anywhere with step-by-step guidance and real-time feedback.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link href="/physics">
                  <Atom className="mr-2 h-5 w-5" />
                  Start Physics
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50">
                <Link href="/chemistry">
                  <FlaskConical className="mr-2 h-5 w-5" />
                  Start Chemistry
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-y bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 text-white">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subject Cards */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Choose Your Subject</h2>
            <p className="mt-2 text-muted-foreground">
              Select a subject to explore all available practicals
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Physics Card */}
            <Card className="group relative overflow-hidden border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-background transition-all hover:border-blue-400 hover:shadow-lg dark:from-blue-950/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 text-white">
                      <Atom className="h-7 w-7" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Physics</CardTitle>
                      <CardDescription>{totalPhysics} Practicals</CardDescription>
                    </div>
                  </div>
                  <Badge className="bg-blue-100 text-blue-700">
                    {implementedCount} Available
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm text-muted-foreground">
                  Explore mechanics, optics, electricity, magnetism, and more with interactive simulations.
                </p>
                <div className="mb-6 flex flex-wrap gap-2">
                  {physicsCategories.map((cat) => (
                    <Badge key={cat.name} variant="outline" className="text-xs">
                      {cat.icon} {cat.name} ({cat.count})
                    </Badge>
                  ))}
                </div>
                <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                  <Link href="/physics">
                    Explore Physics
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Chemistry Card */}
            <Card className="group relative overflow-hidden border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-background transition-all hover:border-emerald-400 hover:shadow-lg dark:from-emerald-950/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-white">
                      <FlaskConical className="h-7 w-7" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Chemistry</CardTitle>
                      <CardDescription>45 Practicals</CardDescription>
                    </div>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700">
                    Coming Soon
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm text-muted-foreground">
                  Master titrations, qualitative analysis, organic tests, and chemical reactions.
                </p>
                <div className="mb-6 flex flex-wrap gap-2">
                  {chemistryCategories.map((cat) => (
                    <Badge key={cat.name} variant="outline" className="text-xs">
                      {cat.icon} {cat.name} ({cat.count})
                    </Badge>
                  ))}
                </div>
                <Button asChild variant="outline" className="w-full border-emerald-600 text-emerald-600 hover:bg-emerald-50">
                  <Link href="/chemistry">
                    Explore Chemistry
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Practicals */}
      <section className="border-t bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Featured Practicals</h2>
              <p className="mt-1 text-muted-foreground">
                Start with these popular experiments
              </p>
            </div>
            <Button asChild variant="ghost">
              <Link href="/physics">
                View All
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {physicsPracticals.slice(0, 6).map((practical) => (
              <Link
                key={practical.id}
                href={`/physics/practicals/${practical.id}`}
                className="group"
              >
                <Card className="h-full transition-all hover:border-blue-300 hover:shadow-md">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <Badge variant="outline" className="mb-2 text-xs">
                        Unit {practical.unit}
                      </Badge>
                      <Badge
                        className={
                          practical.difficulty === 'basic'
                            ? 'bg-green-100 text-green-700'
                            : practical.difficulty === 'intermediate'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }
                      >
                        {practical.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="line-clamp-2 text-base group-hover:text-blue-600">
                      {practical.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="line-clamp-2 text-sm text-muted-foreground">
                      {practical.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <span>{practical.duration}</span>
                      <span className="flex items-center gap-1">
                        {practical.graphType !== 'none' && (
                          <LineChart className="h-3 w-3" />
                        )}
                        {practical.category}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Ready to Start Practicing?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Our interactive simulations help you understand concepts better and prepare for your practical exams.
            Start with the measurement instruments or dive into your preferred topic.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/physics/practicals/phy-001">
                Start with Vernier Caliper
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/graphing-tool">
                Try Graph Plotter
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
