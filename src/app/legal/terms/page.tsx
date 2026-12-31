import type { Metadata } from "next";
import NextLink from "next/link";
import { DraftNotice } from "../DraftNotice";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Terms of Use — Hali",
  description: "The agreement between Hali and the agencies and people who use it.",
};

export default function TermsPage() {
  return (
    <>
      <h1>Terms of Use</h1>
      <p className="meta">Effective 22 October 2026 · Version 1.0 (beta)</p>
      <DraftNotice />
      <p>
        These terms are an agreement between PrivexLabs Limited, the company that builds and owns Hali (“Hali”), and the agency that creates a Hali
        workspace (“Agency”, “you”). By creating a workspace or using Hali you accept them. If you accept on behalf of an
        organisation, you confirm you&apos;re authorised to do so. Clients and prospects of an Agency who use Hali through a
        link are covered by <a href="#client">section 12</a>.
      </p>

      <h2>1. The service</h2>
      <p>
        Hali helps agencies record agreed scope, client requests, change decisions, approvals, delivery and billing status.
        Hali <strong>records</strong> commercial information; it does not give legal, tax or accounting advice, and it does
        not collect or process payments.
      </p>

      <h2>2. Accounts and security</h2>
      <ul>
        <li>Keep sign-in details confidential and enable two-factor authentication for owners.</li>
        <li>You&apos;re responsible for activity in your workspace and for the roles you give team members.</li>
        <li>
          Tell us promptly at <a href="mailto:security@gethali.xyz">security@gethali.xyz</a> about any unauthorised use.
        </li>
      </ul>

      <h2>3. Your content and your clients&apos; data</h2>
      <ul>
        <li>You own the content you and your clients put into Hali.</li>
        <li>You give Hali a limited licence to host, process and display it only to provide and secure the service.</li>
        <li>
          You are the <strong>data controller</strong> for your clients&apos; and prospects&apos; personal data. Our{" "}
          <NextLink href="/legal/dpa">Data Processing Agreement</NextLink> forms part of these terms.
        </li>
        <li>
          You confirm you have a lawful basis to share that data with Hali, and that your own privacy notice tells your
          clients you use Hali.
        </li>
      </ul>

      <h2>4. Records, approvals and AI suggestions</h2>
      <ul>
        <li>
          Approvals recorded in Hali show who approved what, when, and how they were verified. Whether a record is legally
          binding between you and your client depends on your agreement with them and on applicable law.
        </li>
        <li>
          Hali&apos;s AI suggestions (for example, whether a request may be outside scope) are aids to your judgement. You
          remain responsible for classifications, prices and what you send to clients.
        </li>
      </ul>

      <h2>5. Acceptable use</h2>
      <p>
        Don&apos;t use Hali to: break the law or anyone&apos;s rights; upload malware; send spam; attempt to access other
        workspaces; probe or overload the service; process sensitive personal data unless necessary and lawful; or resell the
        service without our written agreement.
      </p>

      <h2>6. Integrations</h2>
      <p>
        Integrations you connect (such as Canva) are governed by their own terms. Each team member connects their own
        account, and you&apos;re responsible for what they connect. We may change or suspend an integration if the provider
        changes its service.
      </p>

      <h2>7. Fees</h2>
      <p>
        During the beta pilot, Hali is provided on the terms agreed in writing with you. After launch, fees will be shown
        at sign-up or in your order. They&apos;ll be billed in advance in Naira or US dollars, exclusive of VAT and other
        applicable taxes, and are non-refundable except where the law or these terms say otherwise. We&apos;ll give 30
        days&apos; notice of price changes.
      </p>

      <h2>8. Availability and support</h2>
      <p>
        We aim for 99.9% monthly availability and provide email support on Nigerian working days. Planned maintenance is
        announced in advance where possible.
      </p>

      <h2>9. Suspension and termination</h2>
      <ul>
        <li>You may close your workspace at any time from Settings. It can be recovered for 30 days, then it&apos;s deleted.</li>
        <li>We may suspend access for serious breach, non-payment after notice, or to protect the service or others.</li>
        <li>Before deletion, owners can export records. Sections 3, 4, 10, 11 and 13 survive termination.</li>
      </ul>

      <h2>10. Warranties and liability</h2>
      <ul>
        <li>
          We&apos;ll provide the service with reasonable skill and care. Otherwise it&apos;s provided “as is”, to the extent
          the law allows.
        </li>
        <li>Neither party is liable for indirect or consequential loss or lost profits.</li>
        <li>
          Our total liability in any 12 months is limited to the fees you paid us in that period [or ₦[amount] during the
          pilot].
        </li>
        <li>Nothing limits liability that can&apos;t be limited by law, including for fraud.</li>
      </ul>

      <h2>11. Intellectual property</h2>
      <p>
        Hali, its software and brand belong to PrivexLabs Limited. Feedback you give may be used to improve the
        service without obligation.
      </p>

      <h2 id="client">12. Clients and prospects of an Agency</h2>
      <p>
        If you use Hali through an Agency&apos;s page or link, your relationship is with that Agency. You may use Hali only
        to communicate with them about your project. Don&apos;t share your personal link, because it identifies you when you
        approve or decline. Your personal data is handled by the Agency as controller, and by Hali as their processor, as
        described in our <NextLink href="/legal/privacy">Privacy Policy</NextLink>.
      </p>

      <h2>13. Governing law and disputes</h2>
      <p>
        These terms are governed by the laws of the Federal Republic of Nigeria. The parties will first try to resolve
        disputes in good faith within 30 days. Failing that, disputes go to arbitration in Lagos under the Arbitration and
        Mediation Act 2023, by a sole arbitrator, in English. Either party may seek urgent relief from Nigerian courts.
      </p>

      <h2>14. Changes</h2>
      <p>
        We may update these terms. We&apos;ll give 30 days&apos; notice of material changes. Continuing to use Hali after
        that means you accept them.
      </p>

      <h2>15. Contact</h2>
      <p>
        PrivexLabs Limited, 10 Mogbonjubola Street, Bajulaiye, Lagos, Nigeria ·{" "}
        <a href="mailto:legal@gethali.xyz">legal@gethali.xyz</a>
      </p>
    </>
  );
}
