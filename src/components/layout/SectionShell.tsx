import type { ReactNode } from 'react';

import { useLanguage } from '@/context/LanguageContext';
import { usePassport } from '@/passport/PassportProvider';
import StampMark from '@/passport/StampMark';
import { isStampId } from '@/passport/stamps';
import { useStampOnRead } from '@/passport/useStampOnRead';

interface SectionShellProps {
  id: string;
  index: number;
  label: string;
  title: string;
  /** A working control for the left columns, set under the title (a filter, say). */
  aside?: ReactNode;
  children: ReactNode;
}

/**
 * One section of the Reading-mode editorial column: a hairline across the top,
 * twelve columns from `lg` with title + optional aside in the left four and
 * evidence in the right eight, ending with its Night Passport stamp slot.
 */
export default function SectionShell({ id, label, title, aside, children }: SectionShellProps) {
  const { t } = useLanguage();
  const { has, justEarned } = usePassport();
  const ref = useStampOnRead<HTMLElement>(id);
  const earned = has(id);

  return (
    <section ref={ref} id={id} className="scroll-mt-14 px-6 md:px-10">
      <div className="mx-auto grid w-full max-w-[1120px] gap-x-10 gap-y-10 pb-20 md:pb-28 lg:grid-cols-12">
        <div aria-hidden="true" className="rule h-px bg-edge lg:col-span-12" />
        <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <h2 className="font-display text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-primary text-balance md:text-5xl">
            {title}
          </h2>
          {aside && <div className="mt-8">{aside}</div>}
        </div>
        <div className="min-w-0 lg:col-span-8">
          {children}
          {isStampId(id) && (
            <div className="mt-16 flex items-center gap-4">
              <StampMark
                stampId={id}
                label={label}
                earned={earned}
                fresh={justEarned === id}
                className="h-16 w-16"
              />
              <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
                {earned ? t.stamped : t.notStamped}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
