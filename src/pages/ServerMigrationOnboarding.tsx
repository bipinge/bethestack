import ServiceLandingPage from "@/components/services/ServiceLandingPage";

const ServerMigrationOnboarding = () => (
  <ServiceLandingPage
    seoTitle="Server Migration & Onboarding Services | Beyond the Stack"
    seoDescription="Managed server and hosting migrations with planning, validation, cutover support, and post-move stabilization for production environments."
    heroTitle="Server Migration & Onboarding"
    heroSubtitle="Plan, execute, and stabilize server migrations with structured onboarding built to reduce risk, downtime, and operational disruption."
    intro="Beyond the Stack provides migration and onboarding support for businesses moving between servers, providers, platforms, or environments. We manage the technical process from planning through validation so your workloads land cleanly and your team is not left dealing with avoidable post-migration issues."
    sections={[
      {
        title: "What this service covers",
        bullets: [
          "Pre-migration review and dependency mapping",
          "Destination environment preparation",
          "Data, application, and account migration",
          "DNS and cutover planning",
          "Validation and post-move testing",
          "Rollback planning and risk control",
          "Performance review after migration",
          "Environment cleanup and onboarding documentation",
        ],
      },
      {
        title: "Migration scenarios",
        bullets: [
          "Dedicated server to dedicated server",
          "VPS to VPS or cloud instance",
          "Control panel to control panel",
          "Legacy hosting environment modernization",
          "New server onboarding for growth or replacement",
          "Consolidation of multiple workloads into a cleaner environment",
        ],
      },
      {
        title: "Ideal for",
        content:
          "This service is best for businesses that cannot afford a messy move, unclear ownership, or prolonged instability after migration. It is especially valuable for hosting-dependent workloads, eCommerce systems, business-critical web applications, and CMS environments.",
      },
      {
        title: "Why Beyond the Stack",
        content:
          "A successful migration is not just copying files and databases. It requires preparation, compatibility review, validation, and post-cutover operational support. That is where we focus.",
      },
    ]}
    ctaTitle="Planning a server move or onboarding a new environment?"
    ctaText="Start with a migration review to map risks, dependencies, and execution steps."
    ctaButton="Contact Us"
    relatedLinks={[
      { label: "Linux Server Management", to: "/linux-server-management" },
      { label: "Hosting Control Panel Management", to: "/hosting-control-panel-management" },
      { label: "Backup & Disaster Recovery", to: "/backup-disaster-recovery-management" },
    ]}
  />
);

export default ServerMigrationOnboarding;
