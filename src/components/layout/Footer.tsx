import Link from 'next/link';
import { Atom, FlaskConical, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500">
                <Atom className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold">AL Practicals</span>
            </div>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Interactive platform for Sri Lankan A/L Physics and Chemistry practicals.
              Learn, practice, and master laboratory experiments with our virtual simulations.
            </p>
            <div className="mt-4 flex gap-4">
              <Link
                href="https://www.nie.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                NIE Sri Lanka <ExternalLink className="ml-1 inline h-3 w-3" />
              </Link>
              <Link
                href="https://www.exams.gov.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Dept. of Examinations <ExternalLink className="ml-1 inline h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Physics Links */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <Atom className="h-4 w-4 text-blue-500" />
              Physics
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/physics" className="text-muted-foreground hover:text-foreground">
                  All Practicals
                </Link>
              </li>
              <li>
                <Link href="/physics/instruments/vernier-caliper" className="text-muted-foreground hover:text-foreground">
                  Vernier Caliper
                </Link>
              </li>
              <li>
                <Link href="/physics/instruments/micrometer" className="text-muted-foreground hover:text-foreground">
                  Micrometer
                </Link>
              </li>
              <li>
                <Link href="/graphing-tool" className="text-muted-foreground hover:text-foreground">
                  Graph Plotter
                </Link>
              </li>
            </ul>
          </div>

          {/* Chemistry Links */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <FlaskConical className="h-4 w-4 text-emerald-500" />
              Chemistry
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/chemistry" className="text-muted-foreground hover:text-foreground">
                  All Practicals
                </Link>
              </li>
              <li>
                <Link href="/chemistry/titrations" className="text-muted-foreground hover:text-foreground">
                  Titrations
                </Link>
              </li>
              <li>
                <Link href="/chemistry/qualitative-analysis" className="text-muted-foreground hover:text-foreground">
                  Qualitative Analysis
                </Link>
              </li>
              <li>
                <Link href="/chemistry/organic-tests" className="text-muted-foreground hover:text-foreground">
                  Organic Tests
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-border/40 pt-8">
          <p className="text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} AL Practicals. Based on NIE Sri Lanka A/L Syllabus (2017).
            For educational purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
