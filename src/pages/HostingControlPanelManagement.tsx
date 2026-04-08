import ServiceLandingPage from "@/components/services/ServiceLandingPage";

const HostingControlPanelManagement = () => (
  <ServiceLandingPage
    seoTitle="cPanel, Plesk & Hosting Control Panel Management | Beyond the Stack"
    seoDescription="Deployment, optimization, hardening, troubleshooting, and lifecycle management for cPanel, Plesk, DirectAdmin, and hosting control panel environments."
    heroTitle="Hosting Control Panel Management"
    heroSubtitle="Deploy, optimize, harden, and maintain hosting control panel environments built for stability, efficiency, and long-term operations."
    intro="Beyond the Stack provides control panel management for hosting providers, agencies, resellers, and businesses running shared or dedicated hosting environments. We handle installation, configuration, optimization, maintenance, and troubleshooting for platforms that need to stay fast, secure, and operational."
    sections={[
      {
        title: "What this service covers",
        bullets: [
          "Initial installation and setup",
          "Service configuration and performance tuning",
          "Security hardening and access controls",
          "Mail, DNS, and web stack configuration",
          "Account migration and panel-to-panel moves",
          "Backup integration and recovery validation",
          "Ongoing updates, patching, and maintenance",
          "Troubleshooting service failures and platform issues",
        ],
      },
      {
        title: "Control panels we support",
        bullets: [
          "cPanel & WHM",
          "Plesk",
          "DirectAdmin",
          "CyberPanel",
          "Webmin / Virtualmin",
          "Other hosting-oriented management stacks where operational support is required",
        ],
      },
      {
        title: "Ideal for",
        content:
          "This service is designed for teams that run hosting environments and need a partner who understands real operational issues — not just software installation, but service reliability, stack health, and production support.",
      },
      {
        title: "Common outcomes",
        content:
          "Clients typically need this service when they want to standardize deployments, improve server performance, reduce recurring issues, tighten security, or recover from control panel instability that is affecting customers.",
      },
      {
        title: "Why Beyond the Stack",
        content:
          "We approach control panel management as infrastructure operations, not just panel administration. That means attention to the underlying web stack, mail flow, DNS behavior, backups, and platform health as a whole.",
      },
    ]}
    ctaTitle="Need expert support for cPanel, Plesk, or another hosting control panel?"
    ctaText="Let's review your environment and define the right support scope."
    ctaButton="Contact Us"
    relatedLinks={[
      { label: "Linux Server Management", to: "/linux-server-management" },
      { label: "CMS Infrastructure Management", to: "/cms-infrastructure-management" },
      { label: "Server Migration & Onboarding", to: "/server-migration-onboarding" },
    ]}
  />
);

export default HostingControlPanelManagement;
