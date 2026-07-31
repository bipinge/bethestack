import LegalPage from "@/components/layout/LegalPage";

const Privacy = () => (
  <LegalPage
    title="Privacy"
    highlight="policy"
    intro="How Beyond the Stack collects, uses, and protects information from this website and from client engagements."
    updated="31 July 2026"
    note="This page is maintained by Beyond the Stack and describes current practices. It is general information, not legal advice. For a signed data processing agreement, contact hello@bethestack.com."
    sections={[
      {
        heading: "Who we are",
        body: [
          "Beyond the Stack provides infrastructure, hosting operations, migration, and security engineering services. For questions about this policy or your data, contact hello@bethestack.com.",
        ],
      },
      {
        heading: "Information we collect",
        body: ["We keep data collection to the minimum needed to respond to you and deliver services."],
        list: [
          "Contact details you submit through the contact form or send by email or WhatsApp (name, email, company, message).",
          "Engagement information shared during a project, such as environment details and technical documentation.",
          "Basic technical data from your browser (IP address, user agent) processed by our hosting provider for security and availability.",
        ],
      },
      {
        heading: "How we use it",
        body: ["Information is used only for the purposes it was provided for."],
        list: [
          "Responding to enquiries and preparing proposals.",
          "Delivering and supporting agreed services.",
          "Meeting legal, accounting, and contractual obligations.",
          "Maintaining the security and availability of this website.",
        ],
      },
      {
        heading: "What we do not do",
        body: [
          "We do not sell or rent personal data. We do not use your information for advertising profiling, and we do not share client environment details with third parties except where required to deliver an agreed service or by law.",
        ],
      },
      {
        heading: "Service providers",
        body: [
          "This website is hosted on a managed cloud platform, and email is handled by a standard business email provider. These providers process data on our behalf under their own terms and security controls. A current list of subprocessors used in a specific engagement is available on request.",
        ],
      },
      {
        heading: "Client system access",
        body: [
          "Where an engagement requires access to your systems, access is least-privilege, limited to the agreed scope, and revoked when the engagement ends. Credentials are handled through secure channels and never stored in plain text.",
        ],
      },
      {
        heading: "Retention",
        body: [
          "Enquiry correspondence is retained for as long as needed to respond and for a reasonable follow-up period. Contract and billing records are retained for the period required by law. Client technical documentation is retained for the term of the engagement unless a different period is agreed in writing.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "Depending on your jurisdiction, you may request access to, correction of, or deletion of your personal data, and object to certain processing. Send requests to hello@bethestack.com and we will respond within the timeframe required by applicable law.",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "This website does not use advertising or cross-site tracking cookies. Any storage used is strictly functional and required for the site to work.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "This policy may be updated as services or providers change. The date at the top of this page reflects the most recent revision.",
        ],
      },
    ]}
  />
);

export default Privacy;
