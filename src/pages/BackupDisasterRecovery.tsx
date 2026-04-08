import ServiceLandingPage from "@/components/services/ServiceLandingPage";

const BackupDisasterRecovery = () => (
  <ServiceLandingPage
    seoTitle="Backup & Disaster Recovery Management | Beyond the Stack"
    seoDescription="Backup strategy, recovery planning, validation, restoration support, and disaster recovery management for hosting and server environments."
    heroTitle="Backup & Disaster Recovery Management"
    heroSubtitle="Implement and validate backup strategies with tested recovery procedures built for real operational resilience."
    intro="Backups only matter if they restore cleanly when the business needs them. Beyond the Stack helps organizations design, manage, and verify backup and recovery processes for server, hosting, and platform environments where downtime, data loss, and failed restores carry real cost."
    sections={[
      {
        title: "What this service covers",
        bullets: [
          "Backup strategy design and review",
          "Retention planning and storage layout",
          "Backup job configuration and monitoring",
          "Restore testing and recovery validation",
          "Disaster recovery procedure development",
          "File, database, and account-level recovery support",
          "Backup platform troubleshooting",
          "Risk reduction for single points of failure",
        ],
      },
      {
        title: "Common use cases",
        bullets: [
          "No confidence in current backups",
          "Backups are running, but restores have not been tested",
          "Need recovery planning before a migration or platform change",
          "Repeated storage or backup job failures",
          "Need stronger operational readiness for client or business workloads",
        ],
      },
      {
        title: "Ideal for",
        content:
          "This service is built for hosting businesses, agencies, SaaS teams, eCommerce operations, and companies that need to reduce recovery risk without building an internal disaster recovery practice from scratch.",
      },
      {
        title: "Why Beyond the Stack",
        content:
          "We do not treat backup as a checkbox. We treat it as an operational discipline. That means clear recovery objectives, repeatable procedures, and tested outcomes that support business continuity.",
      },
    ]}
    ctaTitle="Need confidence in your backups and recovery process?"
    ctaText="Let's assess your current setup and define a practical recovery plan."
    ctaButton="Contact Us"
    relatedLinks={[
      { label: "Linux Server Management", to: "/linux-server-management" },
      { label: "Server Migration & Onboarding", to: "/server-migration-onboarding" },
      { label: "CMS Infrastructure Management", to: "/cms-infrastructure-management" },
    ]}
  />
);

export default BackupDisasterRecovery;
