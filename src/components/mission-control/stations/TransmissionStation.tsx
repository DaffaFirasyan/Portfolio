import { useState } from 'react';

import GlassPanel from '@/components/mission-control/GlassPanel';
import TelemetryBadge from '@/components/mission-control/TelemetryBadge';
import ContactForm from '@/components/ui/ContactForm';
import { useLanguage } from '@/context/LanguageContext';
import { usePassport } from '@/passport/PassportProvider';

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY ?? '';

/**
 * Station 06 — Transmission Center.
 * Pairs direct communication channels (Email, WhatsApp, GitHub, LinkedIn) with
 * the validated Web3Forms transmission console framed in a GlassPanel.
 */
export default function TransmissionStation() {
  const { profile, sections, t, language } = useLanguage();
  const { earn } = usePassport();
  const [copied, setCopied] = useState(false);
  const [local, domain] = profile.email.split('@');
  const heading = sections.find((s) => s.id === 'contact')?.title ?? t.stationContact;

  const linkClass =
    'inline-flex min-h-10 items-center text-sm font-medium text-primary underline underline-offset-4 transition-colors hover:text-telemetry';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      earn('reach');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="mx-auto w-full max-w-[1120px]">
      <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="mc-stagger-1 lg:col-span-6">
          <TelemetryBadge tone="online" pulse>
            COMMS-06 · DIRECT UPLINK
          </TelemetryBadge>
          <h2 className="mt-3 font-display text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-primary md:text-5xl">
            {heading}
          </h2>
          <p className="mt-4 max-w-[46ch] text-base text-muted text-pretty sm:text-lg md:text-justify md:hyphens-auto">
            {t.fastestWay}
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="sweep mt-4 inline-block break-all text-xl font-normal tracking-[-0.03em] text-primary sm:mt-5 sm:break-normal sm:text-3xl xl:text-4xl"
          >
            {local}
            <wbr />@{domain}
          </a>

          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 border-t border-edge pt-3 sm:mt-5 sm:flex sm:flex-wrap sm:gap-x-5">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? t.emailCopied : t.copyEmail}
              className={linkClass}
            >
              {copied ? t.emailCopied : t.copyEmail}
            </button>
            {profile.whatsapp && (
              <a
                href={`https://wa.me/62${profile.whatsapp.replace(/^0/, '').replace(/\D/g, '')}?text=${encodeURIComponent(
                  language === 'id'
                    ? 'Halo Daffa, saya melihat portofolio Anda dan tertarik untuk berdiskusi lebih lanjut.'
                    : 'Hi Daffa, I came across your portfolio and would like to connect with you.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {t.chatOnWhatsApp} ↗
              </a>
            )}
            <ul aria-label={t.socialLinks} className="contents">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {social.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-3 max-w-[46ch] text-xs text-muted sm:text-sm md:text-justify md:hyphens-auto">
            {t.directEmailNotice}
          </p>
        </div>

        <div className="mc-stagger-2 lg:col-span-6">
          <GlassPanel
            code="UPLINK"
            title="TRANSMISSION CONSOLE"
            headerRight={<TelemetryBadge tone="telemetry">WEB3FORMS</TelemetryBadge>}
            active
            tilt
          >
            <div className="p-5 sm:p-6">
              <ContactForm accessKey={ACCESS_KEY} />
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}
