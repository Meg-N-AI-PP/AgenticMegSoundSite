import { pageMetadata } from '@/lib/seo'
import { LegalPage } from '@/components/sections/LegalPage'

export const metadata = { ...pageMetadata({ title: 'Terms of use', description: 'Terms for using this website.', path: '/terms' }), robots: { index: false } }

export default function TermsPage() {
  return (
    <LegalPage id="terms-title" title="Terms of use" path="/terms">
      <section>
        <h2>Website content</h2>
        <p>Content on this website is provided for general information about our services. It is not an offer or a binding commitment. Scope, estimates, service levels and commercial terms are agreed separately for each engagement.</p>
      </section>
      <section>
        <h2>Trademarks</h2>
        <p>Microsoft, Dynamics 365, Power Platform, Power Apps, Power Automate, Power BI, Power Pages, Microsoft Fabric, Copilot Studio, Azure, Dataverse and Microsoft 365 are trademarks of the Microsoft group of companies. Replit is a trademark of Replit, Inc. Their use on this website does not imply partnership or endorsement.</p>
      </section>
      <section>
        <h2>Case studies</h2>
        <p>Case studies are anonymised. Projects labelled “team experience” were delivered by team members, including while working for previous employers.</p>
      </section>
      <section>
        <h2>External websites</h2>
        <p>Links to the MAI product website and the D365 VN blog lead to separate websites with their own terms.</p>
      </section>
      <section>
        <h2>Governing law</h2>
        <p>[Jurisdiction to be confirmed.]</p>
      </section>
    </LegalPage>
  )
}
