'use client';

import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';
import AnimatedSection from '@/components/AnimatedSection';
import { usePageTitle } from '@/hooks/usePageTitle';
import {
  DEFAULT_CONTACT_ADDRESS,
  DEFAULT_CONTACT_PHONE,
  toWhatsAppNumber,
} from '@/lib/contact';
import { DEFAULT_CONTACT_EMAIL } from '@/lib/site-config';

const STEPS = [
  {
    n: '1',
    title: 'Tell us what you need',
    body: 'Share item types, brands (if any), quantities, and delivery location — or send your stock list.',
    icon: 'ri-file-list-3-line',
  },
  {
    n: '2',
    title: 'We prepare your quote',
    body: 'Our team responds with pricing, availability, and lead times for stationery, equipment, or mixed orders.',
    icon: 'ri-calculator-line',
  },
  {
    n: '3',
    title: 'Confirm & fulfil',
    body: 'Approve the quote, arrange payment, and we schedule delivery or pickup in Tema, Accra, or wider Ghana.',
    icon: 'ri-truck-line',
  },
];

const BENEFITS = [
  {
    title: 'Volume savings',
    desc: 'Competitive rates when you buy cartons, pallets, or recurring monthly volumes.',
    icon: 'ri-price-tag-3-line',
  },
  {
    title: 'One supplier',
    desc: 'Paper, pens, printers, toners, safes, and maintenance — fewer vendors to manage.',
    icon: 'ri-stack-line',
  },
  {
    title: 'Reliable quality',
    desc: 'Trusted brands and products suited for schools, banks, and busy offices.',
    icon: 'ri-shield-check-line',
  },
  {
    title: 'Local support',
    desc: 'Based in Tema & Accra with servicing and technical help for equipment you buy from us.',
    icon: 'ri-customer-service-2-line',
  },
];

const WHO = [
  { label: 'Schools & training centres', icon: 'ri-building-4-line' },
  { label: 'Corporate & government offices', icon: 'ri-briefcase-line' },
  { label: 'Retailers & resellers', icon: 'ri-store-2-line' },
  { label: 'Churches & organisations', icon: 'ri-team-line' },
];

const SAMPLE_LINES = [
  'A4 copier paper (reams / boxes)',
  'Pens, files, staplers, and general stationery',
  'Printer / copier toners and consumables',
  'Money counters, detectors, safes & POS accessories',
  'Desktops, printers, UPS & office furniture (large orders)',
];

export default function BulkPurchasePage() {
  usePageTitle('Bulk Purchase');
  const { getSetting } = useCMS();

  const contactEmail = getSetting('contact_email') || DEFAULT_CONTACT_EMAIL;
  const contactPhone = getSetting('contact_phone') || DEFAULT_CONTACT_PHONE;
  const contactAddress = getSetting('contact_address') || DEFAULT_CONTACT_ADDRESS;
  const tel = (contactPhone || '').replace(/\s/g, '');
  const wa = toWhatsAppNumber(contactPhone);
  const waText = encodeURIComponent(
    `Hello Profile Logistics — I'd like a bulk / wholesale quote. Please advise.`
  );
  const waHref = wa ? `https://wa.me/${wa}?text=${waText}` : '#';
  const mailSubject = encodeURIComponent('Bulk purchase / wholesale quote request');
  const mailHref = `mailto:${contactEmail}?subject=${mailSubject}`;

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-primary/5 via-white to-amber-50/80 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary/80 mb-3">Wholesale &amp; institutions</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Bulk purchase &amp; volume supply</h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              Stock your office, school, or store with quality stationery and equipment — better pricing at scale, with
              support from <strong className="text-gray-800">Profile Logistics</strong> in{' '}
              <strong className="text-gray-800">Tema &amp; Accra</strong>.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#25D366] text-white px-8 py-3.5 rounded-full font-semibold hover:brightness-110 transition-all shadow-lg hover:-translate-y-0.5"
              >
                <i className="ri-whatsapp-line text-xl" aria-hidden />
                WhatsApp us
              </a>
              <a
                href={mailHref}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-primary text-white px-8 py-3.5 rounded-full font-semibold hover:opacity-95 transition-all shadow-lg hover:-translate-y-0.5"
              >
                <i className="ri-mail-send-line text-xl" aria-hidden />
                Email a quote request
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border-2 border-primary text-primary px-8 py-3.5 rounded-full font-semibold hover:bg-primary/5 transition-all"
              >
                <i className="ri-edit-line text-xl" aria-hidden />
                Contact form
              </Link>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              On the contact form, choose <strong>Wholesale / Bulk Quote</strong> as the subject.
            </p>
          </AnimatedSection>
        </div>
      </div>

      <AnimatedSection direction="up" delay={0.05} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-primary/30 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <i className={`${b.icon} text-2xl`} aria-hidden />
              </div>
              <h2 className="text-lg font-bold text-gray-900 mb-2">{b.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-0">{b.desc}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection direction="up" delay={0.08} className="bg-gray-50/80 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-10">Who we supply</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHO.map((w) => (
              <div
                key={w.label}
                className="flex items-center gap-3 rounded-xl bg-white border border-gray-200 px-5 py-4 shadow-sm"
              >
                <i className={`${w.icon} text-2xl text-primary shrink-0`} aria-hidden />
                <span className="font-medium text-gray-800">{w.label}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection direction="up" delay={0.1} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">How bulk orders work</h2>
            <ol className="space-y-6">
              {STEPS.map((s) => (
                <li key={s.n} className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-primary text-white font-black flex items-center justify-center">
                    {s.n}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <i className={`${s.icon} text-primary text-lg`} aria-hidden />
                      <h3 className="text-lg font-bold text-gray-900">{s.title}</h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-0">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border-2 border-gray-200 bg-white p-8 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Popular bulk lines</h3>
            <p className="text-gray-600 text-sm mb-6">
              We can quote single SKU runs or mixed pallets. Examples:
            </p>
            <ul className="space-y-3">
              {SAMPLE_LINES.map((line) => (
                <li key={line} className="flex gap-2 text-gray-700 text-sm">
                  <i className="ri-check-line text-cyan shrink-0 mt-0.5" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-2 text-primary font-semibold hover:underline"
            >
              Browse the catalogue
              <i className="ri-arrow-right-line" aria-hidden />
            </Link>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection direction="up" delay={0.12} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-2xl bg-primary text-white p-8 sm:p-10 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Ready for a quote?</h2>
          <p className="text-white/85 max-w-2xl mx-auto mb-8">
            Call us, message on WhatsApp, or email — we&apos;ll get back with numbers you can budget around.{' '}
            {contactAddress ? (
              <>
                <span className="block sm:inline mt-2 sm:mt-0">
                  <i className="ri-map-pin-line align-middle" aria-hidden /> {contactAddress}
                </span>
              </>
            ) : null}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {tel ? (
              <a
                href={`tel:${tel}`}
                className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                <i className="ri-phone-line text-lg" aria-hidden />
                {contactPhone}
              </a>
            ) : null}
            <span className="text-white/70 text-sm sm:px-2">{contactEmail}</span>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
