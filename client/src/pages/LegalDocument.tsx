import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SitePage, PageHero } from '../components/site/SiteLayout';
import { LEGAL_VERSION, LEGAL_REVIEWED } from '../legal';

// Shared shell for the Privacy Policy and Terms pages, inside the public site
// layout (nav, hero, footer). Public — these have to be readable before anyone
// has an account, which is the whole point.
const LegalDocument = ({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) => (
  <SitePage>
    <PageHero eyebrow="Legal" title={title} subtitle={subtitle}>
      <p className="text-sm text-suwela-slate">
        Suwela (PVT) Ltd · Version {LEGAL_VERSION}
      </p>
    </PageHero>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
      {!LEGAL_REVIEWED && (
        // COMP-02 requires a lawyer's review because this is health data.
        // Saying so plainly is more honest than presenting unreviewed text as
        // final, and it stops this being mistaken for a closed item.
        <div className="mb-10 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <strong>Draft pending legal review.</strong> This document has not yet
          been reviewed by a qualified lawyer and is not yet a final legal
          agreement. Sri Lanka's Personal Data Protection Act and the local rules
          for medical records and prescriptions apply to this service and must be
          confirmed by a lawyer before launch.
        </div>
      )}

      {children}

      <div className="mt-14 flex flex-wrap gap-3 border-t border-gray-200 pt-8 text-sm font-semibold">
        <Link to="/privacy" className="rounded-full bg-suwela-paper px-5 py-2 text-suwela-navy hover:bg-gray-100 transition-colors">Privacy Policy</Link>
        <Link to="/terms" className="rounded-full bg-suwela-paper px-5 py-2 text-suwela-navy hover:bg-gray-100 transition-colors">Terms of Service</Link>
        <Link to="/compliance" className="rounded-full bg-suwela-paper px-5 py-2 text-suwela-navy hover:bg-gray-100 transition-colors">Compliance</Link>
      </div>
    </div>
  </SitePage>
);

export default LegalDocument;
