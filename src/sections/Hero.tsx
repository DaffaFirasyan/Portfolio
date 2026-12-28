import { useLanguage } from '@/context/LanguageContext';
import { usePassport } from '@/passport/PassportProvider';
import { useStampOnRead } from '@/passport/useStampOnRead';
import PassportPage from './PassportPage';

const PILL =
  'inline-flex min-h-11 items-center rounded-full border border-edge px-5 text-sm font-medium text-primary transition-colors hover:border-primary';

/**
 * Reading-mode Hero: balanced 2-column above-the-fold layout (name, role,
 * tagline, and primary CTAs on the left; portrait & arrival stamp plate on the right).
 */
export default function Hero() {
  const { profile, t } = useLanguage();
  const { earn } = usePassport();
  const ref = useStampOnRead<HTMLElement>('home');

  return (
    <section
      ref={ref}
      id="home"
      className="flex min-h-[calc(100svh-3.5rem)] scroll-mt-14 items-center px-6 pt-24 pb-16 md:px-10 md:pt-28 md:pb-20"
    >
      <div className="mx-auto grid w-full max-w-[1120px] items-center gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1
            aria-label={profile.name}
            className="font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] font-normal tracking-[-0.03em] text-primary"
          >
            {profile.name.split(' ').map((word) => (
              <span key={word}>
                <span className="block">{word}</span>{' '}
              </span>
            ))}
          </h1>

          <p className="mt-6 text-xl text-primary md:text-2xl">
            {profile.roles.slice(0, 2).join(' · ')}
          </p>
          <p className="mt-3 max-w-[42ch] text-lg text-muted text-pretty">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => earn('reach')}
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
            >
              {t.downloadCv} ↗
            </a>
            <a href={`mailto:${profile.email}`} className={PILL}>
              {t.emailMe}
            </a>
            <a href="#projects" className={PILL}>
              {t.viewProjects}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <PassportPage />
        </div>
      </div>
    </section>
  );
}
