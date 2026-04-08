import ServiceLandingPage from "@/components/services/ServiceLandingPage";

const CmsInfrastructureManagement = () => (
  <ServiceLandingPage
    seoTitle="WordPress, Joomla & Drupal Server Management | Beyond the Stack"
    seoDescription="Infrastructure management for WordPress, Joomla, Drupal, and custom CMS platforms with performance tuning, security hardening, updates, and operational support."
    heroTitle="WordPress & CMS Infrastructure Management"
    heroSubtitle="Manage server environments for WordPress, Joomla, Drupal, and custom CMS platforms with performance tuning, updates, security hardening, and operational oversight."
    intro="A CMS is only as stable as the infrastructure behind it. Beyond the Stack helps businesses run content-driven and application-driven platforms on well-maintained hosting environments built for uptime, speed, and recoverability. We support the server side of CMS operations so your platform performs reliably under real production conditions."
    sections={[
      {
        title: "What this service covers",
        bullets: [
          "Web stack tuning for performance and stability",
          "PHP, database, and caching optimization",
          "Security hardening and update planning",
          "Backup configuration and recovery readiness",
          "Troubleshooting slowdowns, errors, and server-side faults",
          "High-load incident review and remediation",
          "Resource planning for growth and traffic changes",
          "Ongoing server maintenance and operational support",
        ],
      },
      {
        title: "CMS platforms supported",
        bullets: [
          "WordPress",
          "Joomla",
          "Drupal",
          "Custom CMS applications",
          "Mixed CMS and hosting environments",
        ],
      },
      {
        title: "Ideal for",
        content:
          "This service fits agencies, publishers, eCommerce teams, membership platforms, and businesses that rely on CMS-driven sites but need stronger infrastructure management behind the scenes.",
      },
      {
        title: "What makes this different",
        content:
          "This is not plugin support or theme development. This is server-side CMS infrastructure management focused on uptime, performance, security, and hosting reliability.",
      },
      {
        title: "Why Beyond the Stack",
        content:
          "We understand that CMS environments often fail because of weak hosting architecture, not just application issues. Our role is to keep the underlying environment stable, scalable, and operationally sound.",
      },
    ]}
    ctaTitle="Running WordPress, Joomla, Drupal, or a custom CMS in production?"
    ctaText="Get a technical review of your hosting environment and operational risks."
    ctaButton="Contact Us"
    relatedLinks={[
      { label: "Linux Server Management", to: "/linux-server-management" },
      { label: "Hosting Control Panel Management", to: "/hosting-control-panel-management" },
      { label: "Backup & Disaster Recovery", to: "/backup-disaster-recovery-management" },
    ]}
  />
);

export default CmsInfrastructureManagement;
