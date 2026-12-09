import { Link } from 'react-router-dom';
import {
  ArrowRight, Baby, Building2, Cloud, Globe, HeartPulse, LockKeyhole, Pill, Scale,
  ShieldAlert, ShieldCheck, Stethoscope, type LucideIcon,
} from 'lucide-react';
import { SitePage, PageHero, SectionHeading, Reveal, CtaBand } from '../../components/site/SiteLayout';
import { SiteCard } from '../../components/site/Cards';
import { TONES, TONE_CYCLE, type Tone } from '../../components/site/tones';

// Content mirrors the published Privacy Policy and Terms of Service
// (client/src/legal). Suwela operates only in Sri Lanka, so these are the
// Sri Lankan laws those documents rely on. Keep this page in step with them.

type Item = { icon: LucideIcon; tone: Tone; name: string; desc: string };

const CORE_RULES: Item[] = [
  { icon: Scale,       tone: 'blue',   name: 'Personal Data Protection Act',      desc: 'No. 9 of 2022, as amended in 2025. Special protection for health data, your rights to see, correct and erase it, and a Data Protection Officer.' },
  { icon: Stethoscope, tone: 'green',  name: 'Medical Ordinance',                 desc: 'No. 26 of 1927. Every doctor and dentist is checked against the Sri Lanka Medical Council register before joining, and yearly after.' },
  { icon: Building2,   tone: 'purple', name: 'Private Medical Institutions Act',  desc: 'No. 21 of 2006. Hospitals, clinics and laboratories must be registered with the Private Health Services Regulatory Council.' },
  { icon: Pill,        tone: 'orange', name: 'NMRA Act',                          desc: 'No. 5 of 2015. Prescriptions name medicines generically, and pharmacies are licensed with a qualified pharmacist in charge.' },
];

const SITUATIONAL_RULES: Item[] = [
  { icon: Baby,        tone: 'green',  name: "Children's data",     desc: 'Under the PDPA a child is under 16. A parent or guardian adds the child, consents for them and acts on their behalf.' },
  { icon: ShieldAlert, tone: 'purple', name: 'Controlled medicines', desc: 'Under the Poisons, Opium and Dangerous Drugs Ordinance, narcotic and psychotropic medicines are handled electronically only where the law allows.' },
  { icon: Globe,       tone: 'blue',   name: 'Storage outside Sri Lanka', desc: "Data is stored on Amazon Web Services in Mumbai, India, under the safeguards in section 26 of the PDPA, with 60 days' notice before any move." },
];

const STANDARDS: { icon: LucideIcon; name: string; desc: string }[] = [
  { icon: ShieldCheck, name: 'ISO/IEC 27001', desc: 'Information security management, with ISO/IEC 27002 controls' },
  { icon: HeartPulse,  name: 'ISO 27799',     desc: 'Security for health information' },
  { icon: LockKeyhole, name: 'ISO/IEC 27701', desc: 'Privacy information management' },
  { icon: Cloud,       name: 'ISO/IEC 27017 & 27018', desc: 'Security and personal data in the cloud' },
];

function RuleGrid({ items, cols }: { items: Item[]; cols: string }) {
  return (
    <div className={`grid sm:grid-cols-2 ${cols} gap-5`}>
      {items.map((r, i) => (
        <Reveal key={r.name} delay={i * 80} className="h-full">
          <SiteCard tone={r.tone} icon={r.icon} title={r.name}>
            <p className="relative mt-2 text-sm text-suwela-slate leading-relaxed">{r.desc}</p>
          </SiteCard>
        </Reveal>
      ))}
    </div>
  );
}

export default function Compliance() {
  return (
    <SitePage>
      <PageHero
        eyebrow="Compliance"
        title="Built around the rules that"
        highlight="protect health data."
        subtitle="The Sri Lankan laws and international standards that guide how Suwela stores, shares and secures your information."
      />

      {/* ── Core regulations ─────────────────────────────────────── */}
      <section id="regulations" className="pt-8 pb-20 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Regulations" title="Sri Lankan health & data laws" />
          <RuleGrid items={CORE_RULES} cols="lg:grid-cols-4" />
        </div>
      </section>

      {/* ── Situational regulations ──────────────────────────────── */}
      <section className="py-20 lg:py-24 bg-gradient-to-b from-[#EAF6FF] to-[#EDFBF4] rounded-[56px]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="When they apply" title="Rules for specific services" subtitle="These come into play for children's data, controlled medicines and where your data is stored." />
          <RuleGrid items={SITUATIONAL_RULES} cols="lg:grid-cols-3" />
        </div>
      </section>

      {/* ── Voluntary / industry standards ───────────────────────── */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Industry standards"
            title="Standards we align with"
            subtitle="We also use ISO/IEC 29100 and 29184, the ISO/IEC 27035 series, ISO 22301, the ISACA Privacy Principles and COBIT 2019. Suwela designs its controls with these standards but does not currently hold a certification to any of them."
          />
        </div>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto rounded-[44px] px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center"
               style={{ backgroundColor: '#0E2C52', backgroundImage: 'linear-gradient(135deg, #0E2C52, #123E6E 50%, #0B5E6E)' }}>
            {STANDARDS.map((s, i) => {
              const t = TONES[TONE_CYCLE[i]];
              return (
                <Reveal key={s.name} delay={i * 80}>
                  <span className="mx-auto w-14 h-14 rounded-2xl flex items-center justify-center text-white"
                        style={{ backgroundImage: `linear-gradient(135deg, ${t.from}, ${t.to})` }}>
                    <s.icon className="w-7 h-7 sw-wiggle" strokeWidth={1.9} />
                  </span>
                  <p className="mt-4 font-display text-2xl text-transparent bg-clip-text" style={{ backgroundImage: `linear-gradient(90deg, ${t.from}, #ffffff)` }}>{s.name}</p>
                  <p className="mt-1 text-sm text-white/70">{s.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
        <p className="mt-10 text-center text-suwela-slate px-4">
          Questions about how we handle your data? Contact our Data Protection Officer at{' '}
          <a href="mailto:dilantha@suwela.com" className="font-semibold text-suwela-navy hover:underline">dilantha@suwela.com</a>, or{' '}
          <Link to="/privacy" className="group inline-flex items-center gap-1 font-semibold text-suwela-navy underline underline-offset-4 decoration-suwela-mint decoration-2">
            read our privacy policy <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </p>
      </section>

      <CtaBand title="Your health data, handled with care" subtitle="Join patients and providers across Sri Lanka on a platform built with privacy first." />
    </SitePage>
  );
}
