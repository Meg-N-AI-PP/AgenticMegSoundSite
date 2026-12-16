import { pageMetadata } from '@/lib/seo'
import { site } from '@/config/site'
import { LegalPage } from '@/components/sections/LegalPage'

export const metadata = { ...pageMetadata({ title: 'Privacy notice', description: 'How this website handles personal information.', path: '/privacy' }), robots: { index: false } }

export default function PrivacyPage() {
  return (
    <LegalPage id="privacy-title" title="Privacy notice" path="/privacy">
      <section>
        <h2>Who we are</h2>
        <p>{site.isNamePlaceholder ? '[Company legal name, address and contact to be confirmed]' : site.name} operates this website.</p>
      </section>
      <section>
        <h2>Information you send us</h2>
        <p>When you submit the inquiry form we receive your name, business email, company, the service you are interested in, your project description and, optionally, your timeline.</p>
        <p>We use this information only to respond to your inquiry and discuss potential work. Please do not include sensitive or confidential business data in the form.</p>
      </section>
      <section>
        <h2>Where it is stored</h2>
        <p>Inquiries are sent securely to our lead-management system [system to be confirmed, e.g. Dataverse / CRM] and notification email. Retention period: [to be confirmed].</p>
      </section>
      <section>
        <h2>Cookies and local storage</h2>
        <ul>
          <li>Your colour-theme choice (light, dark or system) is stored in your browser’s local storage. It is not sent to us.</li>
          <li>No advertising or analytics cookies are set by default. If analytics are added, this notice will be updated and consent requested where required.</li>
        </ul>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>You may ask to access, correct or delete the information you sent us by contacting {site.contactEmail ?? '[contact email to be confirmed]'}.</p>
      </section>
    </LegalPage>
  )
}
