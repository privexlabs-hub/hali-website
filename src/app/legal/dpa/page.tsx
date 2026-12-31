import type { Metadata } from "next";
import NextLink from "next/link";
import { DraftNotice } from "../DraftNotice";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Data Processing Agreement — Hali",
  description: "Terms on which Hali processes personal data for agencies, under the NDPA 2023.",
};

export default function DpaPage() {
  return (
    <>
      <h1>Data Processing Agreement</h1>
      <p className="meta">Effective 22 October 2026 · Version 1.0 (beta)</p>
      <DraftNotice />
      <p>
        This agreement forms part of the <NextLink href="/legal/terms">Terms of Use</NextLink> between the Agency (
        <strong>controller</strong>) and PrivexLabs Limited, the company that builds and owns Hali (“Hali”, <strong>processor</strong>). It applies to personal
        data about the Agency&apos;s clients, prospects and contacts that Hali processes for the Agency (“Client Data”), as
        required by NDPA section 29.
      </p>

      <h2>1. Processing details</h2>
      <div className="tw">
        <table>
          <tbody>
            <tr><th scope="row">Subject matter</th><td>Providing the Hali service</td></tr>
            <tr><th scope="row">Duration</th><td>The term of the Terms of Use, plus the deletion period</td></tr>
            <tr>
              <th scope="row">Nature and purpose</th>
              <td>Hosting, storing, displaying, sending notifications about, and securing Client Data for scope, review, approval and billing records</td>
            </tr>
            <tr><th scope="row">Data subjects</th><td>The Agency&apos;s clients, prospects and their staff</td></tr>
            <tr>
              <th scope="row">Data types</th>
              <td>Names, emails, company, enquiry answers, files, feedback, decisions and verification events, IP and device data in security logs</td>
            </tr>
            <tr>
              <th scope="row">Sensitive data</th>
              <td>Not intended. The Agency will not instruct Hali to process it without a written addendum</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>2. Hali&apos;s obligations</h2>
      <ol>
        <li>
          Process Client Data only on the Agency&apos;s documented instructions (these terms and the Agency&apos;s use of
          product features), unless the law requires otherwise; in that case Hali will tell the Agency where lawful.
        </li>
        <li>Ensure staff with access are bound by confidentiality.</li>
        <li>Implement appropriate technical and organisational measures (section 5).</li>
        <li>Engage sub-processors only as set out in section 4.</li>
        <li>
          Assist the Agency with data-subject requests, data protection impact assessments and NDPC consultations, as far as
          reasonably possible.
        </li>
        <li>
          Notify the Agency <strong>without undue delay, and within 48 hours</strong>, after becoming aware of a breach
          affecting Client Data, so that the Agency can meet its 72-hour duty to notify the NDPC.
        </li>
        <li>
          At the end of the service, delete Client Data within 30 days, or return it via export on request, unless the law
          requires it to be kept.
        </li>
        <li>
          Make available the information needed to demonstrate compliance, and allow reasonable audits (once a year, with 30
          days&apos; notice, or after a breach).
        </li>
      </ol>

      <h2 id="agency">3. The Agency&apos;s obligations</h2>
      <p>
        The Agency has a lawful basis for the Client Data, gives its clients a privacy notice that mentions Hali, and
        configures retention and access appropriately.
      </p>

      <h2 id="subprocessors">4. Sub-processors</h2>
      <p>
        The Agency authorises the sub-processors below. Hali will give 30 days&apos; notice of any new sub-processor; the
        Agency may object on reasonable data protection grounds. Hali remains responsible for its sub-processors. Providers for file storage, transactional email and error
        monitoring will be added to this list, with that notice, before they process Client Data.
      </p>
      <div className="tw">
        <table>
          <thead>
            <tr><th>Sub-processor</th><th>Purpose</th><th>Location</th></tr>
          </thead>
          <tbody>
            <tr><td>Vercel Inc.</td><td>Application hosting</td><td>Outside Nigeria</td></tr>
            <tr><td>Neon</td><td>Database hosting</td><td>Outside Nigeria</td></tr>
            <tr><td>Canva (only if a member connects it)</td><td>Design export and links</td><td>Outside Nigeria</td></tr>
          </tbody>
        </table>
      </div>

      <h2>5. Security measures</h2>
      <p>
        Encryption in transit and at rest; tenant isolation in the application and the database; role-based access; email
        verification for consequential decisions; malware scanning; encrypted integration tokens; audit logging; backups with
        tested restores; vulnerability management; staff training.
      </p>

      <h2>6. International transfers</h2>
      <p>
        Transfers of Client Data outside Nigeria take place only under NDPA Part VIII, with the safeguards recorded by Hali
        and available to the Agency on request.
      </p>

      <h2>7. Liability and precedence</h2>
      <p>
        Liability is as set out in the Terms of Use. If this agreement conflicts with the Terms on data protection, this
        agreement prevails.
      </p>
    </>
  );
}
