'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ChevronRight, Atom, FlaskConical } from 'lucide-react';
import { physicsPracticals, physicsUnits } from '@/data/physics-practicals';

interface SidebarProps {
  subject: 'physics' | 'chemistry';
}

export function Sidebar({ subject }: SidebarProps) {
  const pathname = usePathname();
  const isPhysics = subject === 'physics';

  const units = isPhysics ? physicsUnits : [];
  const practicals = isPhysics ? physicsPracticals : [];

  const SubjectIcon = isPhysics ? Atom : FlaskConical;
  const subjectColor = isPhysics ? 'text-blue-500' : 'text-emerald-500';
  const subjectBg = isPhysics ? 'bg-blue-500/10' : 'bg-emerald-500/10';

  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex lg:w-72 lg:flex-col lg:pt-16">
      <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-border/40 bg-background px-6 py-6">
        {/* Subject Header */}
        <div className={cn('flex items-center gap-3 rounded-lg p-3', subjectBg)}>
          <SubjectIcon className={cn('h-6 w-6', subjectColor)} />
          <div>
            <h2 className="text-lg font-semibold capitalize">{subject}</h2>
            <p className="text-xs text-muted-foreground">
              {practicals.length} Practicals
            </p>
          </div>
        </div>

        {/* Units Navigation */}
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-2">
            {units.map((unit) => {
              const unitPracticals = practicals.filter((p) => p.unit === unit.id);
              const isExpanded = pathname.includes(`/${subject}/practicals/phy-`) &&
                unitPracticals.some((p) => pathname.includes(p.id));

              return (
                <li key={unit.id}>
                  <details open={isExpanded} className="group">
                    <summary className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
                      <span className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-muted text-xs font-bold">
                          {unit.id}
                        </span>
                        <span className="truncate">{unit.name}</span>
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0 transition-transform group-open:rotate-90" />
                    </summary>
                    <ul className="mt-1 space-y-1 pl-4">
                      {unitPracticals.map((practical) => {
                        const isActive = pathname === `/${subject}/practicals/${practical.id}`;
                        return (
                          <li key={practical.id}>
                            <Link
                              href={`/${subject}/practicals/${practical.id}`}
                              className={cn(
                                'block truncate rounded-md px-3 py-1.5 text-sm transition-colors',
                                isActive
                                  ? 'bg-accent font-medium text-accent-foreground'
                                  : 'text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground'
                              )}
                            >
                              {practical.title}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
