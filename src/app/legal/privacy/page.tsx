import type { Metadata } from "next";
import NextLink from "next/link";
import { DraftNotice } from "../DraftNotice";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Privacy Policy — Hali",
  description: "How Hali collects, uses and protects personal data under the Nigeria Data Protection Act 2023.",
};

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="meta">Effective 22 October 2026 · Version 1.0 (beta)</p>
      <DraftNotice />
      <p>
        This policy explains how PrivexLabs Limited, the company that builds and owns Hali (“Hali”, “we”, “us”), RC 8917932,
        10 Mogbonjubola Street, Bajulaiye, Lagos, Nigeria, handles personal data when you visit our website, use the Hali service, or interact with an agency that
        uses Hali. We follow the <strong>Nigeria Data Protection Act 2023 (NDPA)</strong> and the NDPC&apos;s{" "}
        <strong>General Application and Implementation Directive (GAID) 2025</strong>.
      </p>
      <nav className="toc" aria-label="Contents">
        <strong className="meta">Contents</strong>
        <ol>
          <li><a href="#roles">Who is responsible</a></li>
          <li><a href="#data">What we collect</a></li>
          <li><a href="#use">Why we use it (lawful bases)</a></li>
          <li><a href="#share">Who we share it with</a></li>
          <li><a href="#transfer">Transfers outside Nigeria</a></li>
          <li><a href="#keep">How long we keep it</a></li>
          <li><a href="#security">How we protect it</a></li>
          <li><a href="#rights">Your rights</a></li>
          <li><a href="#children">Children</a></li>
          <li><a href="#changes">Changes</a></li>
          <li><a href="#contact">Contact and complaints</a></li>
        </ol>
      </nav>

      <h2 id="roles">1. Who is responsible for your data</h2>
      <ul>
        <li>
          <strong>Hali is the data controller</strong> for data about our website visitors, people who sign up for the pilot,
          and agency team members&apos; account data.
        </li>
        <li>
          <strong>Agencies are the data controllers</strong> for data about their own clients and prospects (enquiries,
          projects, feedback, approvals). Hali processes that data <strong>on the agency&apos;s instructions</strong> as a
          data processor, under our <NextLink href="/legal/dpa">Data Processing Agreement</NextLink>. If you&apos;re an
          agency&apos;s client, contact that agency first about your data. We&apos;ll help them respond.
        </li>
      </ul>

      <h2 id="data">2. What we collect</h2>
      <div className="tw">
        <table>
          <thead>
            <tr><th>Who you are</th><th>Data</th><th>Source</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Website visitor</td>
              <td>Device and browser information, pages viewed, approximate location from IP, cookie choices</td>
              <td>Your browser (see <NextLink href="/legal/cookies">Cookie Policy</NextLink>)</td>
            </tr>
            <tr>
              <td>Pilot applicant</td>
              <td>Name, agency name, work email, team size, what you tell us about your workflow</td>
              <td>You</td>
            </tr>
            <tr>
              <td>Agency member</td>
              <td>
                Name, email, role, password hash or sign-in links, two-factor settings, activity in the product, support
                messages; if you connect Canva: account email, plan and access tokens
              </td>
              <td>You, your agency, Canva</td>
            </tr>
            <tr>
              <td>Agency client or prospect</td>
              <td>
                Name, email, company, enquiry answers and files, feedback, requests, approvals and decisions (with time and
                verification method), files you download
              </td>
              <td>You, or the agency</td>
            </tr>
            <tr>
              <td>Everyone using Hali</td>
              <td>Security logs: IP address, device, time and outcome of sign-ins and consequential actions</td>
              <td>Our systems</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        We do not ask for sensitive personal data (for example health, religion or biometrics). Please don&apos;t include it
        in enquiries or files. We do not collect or process payment card data: Hali records that a payment happened but never
        takes payments.
      </p>

      <h2 id="use">3. Why we use it (lawful bases under NDPA section 25)</h2>
      <div className="tw">
        <table>
          <thead>
            <tr><th>Purpose</th><th>Lawful basis</th></tr>
          </thead>
          <tbody>
            <tr><td>Providing the Hali service to agencies and their clients</td><td>Contract with the agency; agency&apos;s instructions for client data</td></tr>
            <tr><td>Verifying identity for approvals (email codes) and keeping an audit trail of decisions</td><td>Contract; legitimate interest in reliable commercial records</td></tr>
            <tr><td>Security, fraud and abuse prevention</td><td>Legitimate interest; legal obligation</td></tr>
            <tr><td>Service emails (invitations, decisions, reminders)</td><td>Contract</td></tr>
            <tr><td>Responding to pilot applications and support requests</td><td>Steps at your request before a contract; legitimate interest</td></tr>
            <tr><td>Product analytics on our marketing site</td><td><strong>Consent</strong> (opt-in), withdrawable at any time</td></tr>
            <tr><td>Marketing emails</td><td><strong>Consent</strong>, with an unsubscribe link in every email</td></tr>
            <tr><td>Compliance with tax, accounting and regulatory duties</td><td>Legal obligation</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Where we rely on legitimate interests, we&apos;ve assessed that they don&apos;t override your rights; you can ask us
        for that assessment. <strong>AI features:</strong> Hali may compare an agency&apos;s requests with its agreed scope to
        suggest a reading. These suggestions are shown only to the agency and never make decisions about you. You will not be
        subject to decisions based solely on automated processing.
      </p>

      <h2 id="share">4. Who we share it with</h2>
      <p>We don&apos;t sell personal data. We share it only with:</p>
      <ul>
        <li>
          <strong>Service providers (sub-processors)</strong> who host, store, email and monitor the service under written
          contracts. The current list is in the <NextLink href="/legal/dpa#subprocessors">Data Processing Agreement</NextLink>.
        </li>
        <li>
          <strong>Google (Google Forms)</strong>, which stores pilot applications submitted on this website.
        </li>
        <li>
          <strong>Integrations an agency member chooses to connect</strong>, such as Canva, only for what that feature needs.
        </li>
        <li>
          <strong>The agency you work with</strong>: if you&apos;re a client, the agency sees what you submit.
        </li>
        <li>
          <strong>Authorities</strong> when the law requires it, or to protect rights and safety.
        </li>
        <li>
          <strong>A successor business</strong>, under the same protections, if Hali is reorganised or acquired.
        </li>
      </ul>

      <h2 id="transfer">5. Transfers outside Nigeria</h2>
      <p>
        Hali is hosted on <strong>Vercel</strong>, its database runs on <strong>Neon</strong>, and pilot applications are
        stored in <strong>Google Forms</strong>. These providers store and process data outside Nigeria. Where personal data
        is transferred outside Nigeria, we do so only under NDPA Part VIII. That means a destination with an adequate level of protection, or appropriate
        safeguards such as contractual clauses approved or recognised by the NDPC, or another basis permitted by section 43.
        We record each transfer and its basis and will share the details on request.
      </p>

      <h2 id="keep">6. How long we keep it</h2>
      <div className="tw">
        <table>
          <thead>
            <tr><th>Data</th><th>Retention</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Agency account and project records</td>
              <td>
                For the life of the subscription; deleted 30 days after the workspace is deleted, except where law requires
                longer (for example tax records for 6 years)
              </td>
            </tr>
            <tr>
              <td>Enquiries declined or not progressed</td>
              <td>12 months, then deleted unless the agency keeps them longer for a stated reason</td>
            </tr>
            <tr>
              <td>Approval and decision records</td>
              <td>For the life of the engagement plus 6 years, as commercial evidence for the agency</td>
            </tr>
            <tr><td>Security logs</td><td>12 months</td></tr>
            <tr><td>Backups</td><td>Overwritten within 35 days</td></tr>
            <tr><td>Pilot applications not progressed</td><td>12 months</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="security">7. How we protect it</h2>
      <p>
        Encryption in transit (TLS) and at rest; separation of each agency&apos;s data, enforced in the application and the
        database; least-privilege staff access with audit logging; verified email codes for consequential decisions; malware
        scanning of uploads; regular backups and restore tests; and staff training. If a breach is likely to put your rights
        at risk, we will notify the NDPC <strong>within 72 hours</strong> of becoming aware, and notify you without undue
        delay where required.
      </p>

      <h2 id="rights">8. Your rights (NDPA sections 34–38)</h2>
      <ul>
        <li>Be informed, and access a copy of your data</li>
        <li>Correct inaccurate data</li>
        <li>Erase data (subject to legal and commercial-record obligations)</li>
        <li>Restrict or object to processing, including direct marketing</li>
        <li>Data portability, in a commonly used format</li>
        <li>Withdraw consent at any time, without affecting earlier processing</li>
        <li>Not be subject to solely automated decisions with significant effects</li>
        <li>Complain to the Nigeria Data Protection Commission</li>
      </ul>
      <p>
        Email <a href="mailto:privacy@gethali.xyz">privacy@gethali.xyz</a>. We respond within <strong>30 days</strong> and may
        need to verify your identity. If your data is held for an agency, we&apos;ll pass your request to them and support
        their response.
      </p>

      <h2 id="children">9. Children</h2>
      <p>Hali is a business service and is not intended for anyone under 18. We don&apos;t knowingly collect children&apos;s data.</p>

      <h2 id="changes">10. Changes to this policy</h2>
      <p>
        We&apos;ll post updates here with a new effective date. For material changes we&apos;ll notify agency owners by email
        at least 30 days in advance.
      </p>

      <h2 id="contact">11. Contact and complaints</h2>
      <p>
        <strong>Data Protection Officer:</strong> PrivexLabs Limited, 10 Mogbonjubola Street, Bajulaiye, Lagos, Nigeria ·{" "}
        <a href="mailto:privacy@gethali.xyz">privacy@gethali.xyz</a>.
        <br />
        You can also complain to the <strong>Nigeria Data Protection Commission</strong> (ndpc.gov.ng).
      </p>
    </>
  );
}
