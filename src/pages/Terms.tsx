import LegalPage from "@/components/layout/LegalPage";

const Terms = () => (
  <LegalPage
    title="Terms of"
    highlight="service"
    intro="The terms that apply to the use of this website and to engagements with Beyond the Stack."
    updated="31 July 2026"
    note="These terms are general and are superseded by any signed agreement or statement of work between you and Beyond the Stack. They are not legal advice."
    sections={[
      {
        heading: "Use of this website",
        body: [
          "The content on this site is provided for general information about our services. It may be updated or changed at any time without notice, and it does not constitute a binding offer or a technical guarantee.",
        ],
      },
      {
        heading: "Engagements and scope",
        body: [
          "All work is performed under a written scope, proposal, or statement of work agreed in advance. Work outside that scope requires a separate agreement or an approved change request.",
        ],
      },
      {
        heading: "Client responsibilities",
        body: ["Successful delivery depends on timely cooperation from your side."],
        list: [
          "Provide accurate environment information and required access.",
          "Nominate a decision-maker for approvals and maintenance windows.",
          "Maintain your own licences, provider accounts, and third-party contracts.",
          "Confirm that you are authorised to grant access to the systems involved.",
        ],
      },
      {
        heading: "Fees and payment",
        body: [
          "Fees, billing frequency, and payment terms are stated in the applicable proposal or retainer agreement. Unless otherwise agreed, invoices are payable within the term stated on the invoice. Retainer hours are agreed per period and do not automatically roll over.",
        ],
      },
      {
        heading: "Confidentiality",
        body: [
          "Each party keeps the other's non-public information confidential and uses it only to perform the engagement. An NDA can be signed before any environment access is granted.",
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          "Configuration, scripts, and documentation produced specifically for you as part of a paid engagement belong to you on payment. Pre-existing tools, templates, and know-how remain the property of Beyond the Stack, and you receive a licence to use them as part of the delivered work.",
        ],
      },
      {
        heading: "Warranties and limitations",
        body: [
          "Services are delivered with professional skill and care. No warranty is given that any system will be free of downtime, defects, or security incidents. To the maximum extent permitted by law, liability for any claim is limited to the fees paid for the specific engagement giving rise to the claim, and indirect or consequential losses are excluded.",
        ],
      },
      {
        heading: "Backups and data",
        body: [
          "You remain responsible for retaining independent backups of your data unless backup management is explicitly part of the agreed scope. Where backup management is in scope, the agreed retention and verification schedule applies.",
        ],
      },
      {
        heading: "Termination",
        body: [
          "Project engagements end on completion of the agreed scope. Retainers may be terminated by either party with 30 days' written notice. Fees for work already performed remain payable, and access credentials are revoked on termination.",
        ],
      },
      {
        heading: "Governing terms",
        body: [
          "Where a signed agreement exists, that agreement prevails over these terms. Contact hello@bethestack.com with any questions before engaging.",
        ],
      },
    ]}
  />
);

export default Terms;
