import { useLanguage } from '@/context/LanguageContext';
import { usePassport } from '@/passport/PassportProvider';
import StampMark from '@/passport/StampMark';
import { stampName } from '@/passport/stampName';

/** A credit-row label: small, mono, wide-tracked, never above a heading. */
const LABEL = 'font-mono text-xs uppercase tracking-[0.14em] text-muted';

/**
 * The data page of the passport: the portrait in the photo slot, where he is and
 * whether he is open to work and the arrival stamp slot. Reading mode shows it
 * beside the Hero title; Map mode shows it at the top of the About panel.
 */
export default function PassportPage() {
  const { profile, t, sections } = useLanguage();
  const { has, justEarned } = usePassport();
  const status = profile.openToWork ? t.openToWork : t.notLooking;
  const home = stampName('home', sections, t);

  return (
    <div className="plate max-w-[46rem] bg-surface/70">
      <div className="grid gap-x-6 gap-y-6 p-5 sm:grid-cols-[12rem_1fr] md:p-6">
        {/* srcSet and sizes come before src so the browser picks the right candidate first.
            width={240} height={320} matches avatar.webp's 0.750 aspect ratio (guarded by hero-avatar.test.ts). */}
        <img
          srcSet={profile.avatarSrcSet}
          sizes="192px"
          src={profile.avatarUrl}
          alt={`${profile.name} avatar`}
          width={240}
          height={320}
          decoding="async"
          fetchPriority="high"
          className="mx-auto aspect-[3/4] w-48 object-cover sm:mx-0"
        />

        <div className="flex flex-col justify-between gap-6">
          <dl className="border-t border-edge">
            <div className="border-b border-edge py-3">
              <dt className={LABEL}>{t.location}</dt>
              <dd className="mt-1 text-primary">{profile.location}</dd>
            </div>
            <div className="border-b border-edge py-3">
              <dt className={LABEL}>{t.status}</dt>
              <dd className="mt-1 text-primary">{status}</dd>
            </div>
          </dl>

          <div className="flex items-end justify-between gap-4">
            <div>
              <p className={LABEL}>{t.arrival}</p>
              <p className="mt-1 text-sm text-muted">{has('home') ? t.stamped : t.notStamped}</p>
            </div>
            <StampMark
              stampId="home"
              label={home}
              earned={has('home')}
              fresh={justEarned === 'home'}
              className="h-18 w-18"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
