import ServiceLandingPage from "@/components/services/ServiceLandingPage";

const LinuxServerManagement = () => (
  <ServiceLandingPage
    seoTitle="Linux Server Management Services | Beyond the Stack"
    seoDescription="Expert Linux server management for production hosting environments. Hardening, patching, monitoring, troubleshooting, and ongoing operational support."
    heroTitle="Linux Server Management"
    heroSubtitle="Build, secure, optimize, and maintain Linux servers with senior-level operational support for production hosting environments."
    intro="At Beyond the Stack, we manage Linux infrastructure for businesses that need stable systems, fast response, and clean operational execution. Whether you run a single dedicated server, a fleet of VPS instances, or a complex hosting environment, we provide hands-on support across performance, patching, hardening, monitoring, and incident response."
    sections={[
      {
        title: "What this service covers",
        bullets: [
          "Server provisioning and baseline configuration",
          "OS hardening and security updates",
          "Performance tuning and resource optimization",
          "Service troubleshooting and root cause analysis",
          "Log review and operational monitoring",
          "Backup verification and recovery readiness",
          "Capacity planning and environment review",
          "Patch management and maintenance execution",
        ],
      },
      {
        title: "Platforms we support",
        bullets: [
          "AlmaLinux",
          "Rocky Linux",
          "Ubuntu",
          "Debian",
          "RHEL-compatible stacks",
          "CloudLinux",
          "CentOS-based legacy environments",
        ],
      },
      {
        title: "Ideal for",
        content:
          "This service is a strong fit for SaaS platforms, eCommerce stores, hosting businesses, agencies, and growing teams that rely on Linux infrastructure but do not want the cost or overhead of building a full internal ops team.",
      },
      {
        title: "How we work",
        content:
          "We focus on practical operations, not generic support. That means structured changes, risk-aware execution, clear communication, and infrastructure decisions based on uptime, recoverability, and long-term maintainability.",
      },
      {
        title: "Why Beyond the Stack",
        content:
          "You are not hiring basic server administration. You are getting experienced infrastructure support built around reliability, clarity, and technical accountability.",
      },
    ]}
    ctaTitle="Need dependable Linux server management for production systems?"
    ctaText="Get in touch to review your environment and support requirements."
    ctaButton="Contact Us"
    relatedLinks={[
      { label: "Hosting Control Panel Management", to: "/hosting-control-panel-management" },
      { label: "Backup & Disaster Recovery", to: "/backup-disaster-recovery-management" },
      { label: "Server Migration & Onboarding", to: "/server-migration-onboarding" },
    ]}
  />
);

export default LinuxServerManagement;
