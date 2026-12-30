/**
 * Sole source of truth for all personal data.
 * Strictly grounded in Srinadh Pandula's attached resume.
 * Any missing URL, date, or image is explicitly marked with TODO.
 */

export const PROFILE = {
  firstName: "SRINADH",
  lastName: "PANDULA",
  fullName: "Srinadh Pandula",
  role: "DevOps Engineer",
  eyebrowLeft: "DEVOPS ENGINEER",
  eyebrowSub: "HYDERABAD, INDIA",
  availabilityPill: "AWS PARTNER ACCREDITED",
  location: "Hyderabad, India",
  phone: "+91 8688033383",
  phoneHref: "tel:+918688033383",
  email: "srinadhpandula@gmail.com",
  emailHref: "mailto:srinadhpandula@gmail.com",

  // Portrait image (frameless transparent cutout for 3D layered Hero depth)
  portraitImage: "/images/srinadh-cutout.png",
  portraitCutout: true,
  portraitOriginal: "/images/srinadh-portrait.jpg",
  // TODO: Add your workspace/setup photo (e.g. "/images/workspace.jpg")
  workspaceImage: null,
  // TODO: Add your downloadable resume PDF URL (e.g. "/Srinadh_Pandula_Resume.pdf")
  resumeUrl: null,

  // TODO: Add external profile URLs not listed on the resume
  socials: {
    github: null, // TODO: Add GitHub profile URL if available
    linkedin: "https://www.linkedin.com/in/srinadh-goud-b3ab57278",
    email: "mailto:srinadhpandula@gmail.com",
    phone: "tel:+918688033383",
  },

  heroHook:
    "Building production-grade Kubernetes pipelines, Terraform cloud infrastructure, and observability stacks that cut failures and MTTR.",

  heroStats: [
    { value: "3+", label: "Years experience" },
    { value: "40%", label: "Faster CI/CD provisioning" },
  ],
};

export const ABOUT = {
  eyebrow: "01 / BACKGROUND",
  heading: "Background & approach",
  metadata: [
    { label: "Role", value: "DevOps Engineer (3+ yrs)" },
    { label: "Based in", value: "Hyderabad, India" },
    {
      label: "Education",
      value: "B.Sc. Nutrition Sciences, Osmania University (8.22 CGPA)",
    },
    { label: "Cloud", value: "AWS & Azure" },
    { label: "Accredited", value: "AWS Partner (June 2024)" },
  ],
  lead: {
    before: "I'm a DevOps Engineer specializing in ",
    highlight1: "cloud infrastructure, CI/CD automation, and observability",
    middle: " — turning fragile delivery workflows into ",
    highlight2: "reliable, production-grade systems",
    after: " across AWS and Kubernetes.",
  },
  body: "Over 3+ years I have worked with Terraform, Ansible, Kubernetes, Docker, Jenkins, Bamboo, Bitbucket, and AWS (EC2, VPC, IAM, S3, RDS, ELB, Auto Scaling). I have built production-grade Kubernetes pipelines and monitoring systems for enterprise clients, including a Fortune 500 account — with a proven record of reducing pipeline failures and MTTR through better tooling and automation.",
  highlights: [
    { label: "Platform", value: "eFuse" },
    { label: "Enterprise Client", value: "7-Eleven" },
    { label: "Self-Directed", value: "MCP & RAG" },
  ],
};

export const EXPERIENCE = {
  eyebrow: "02 / EXPERIENCE",
  heading: "MY",
  headingAccent: "EXPERIENCE.",
  subtitle:
    "Production Kubernetes pipelines, AWS Infrastructure as Code, DevSecOps automation, and enterprise observability engineering.",
  items: [
    {
      id: "cloudgen-efuse",
      role: "DevOps Engineer",
      company: "CloudGen Systems Pvt. Ltd.",
      location: "Hyderabad, India",
      project: "Project: eFuse — Platform Engineering",
      period: null, // TODO: Add employment dates (not specified on resume)
      periodLabel: "Platform Engineering",
      type: "Full-time",
      impact: [
        {
          title: "Kubernetes CI/CD migration",
          detail:
            "Migrated Jenkins CI/CD build agents from static VMs to Kubernetes pods using Docker-in-Docker (DinD), reducing agent provisioning time by about 40% and improving compute resource utilization.",
        },
        {
          title: "Standardized build environments",
          detail:
            "Designed and maintained a library of standardized Docker images for CI/CD pipelines across multiple engineering teams, cutting environment-related pipeline failures by about 30%.",
        },
        {
          title: "Infrastructure as Code",
          detail:
            "Provisioned and managed AWS infrastructure using Terraform, including EC2, VPC, IAM, S3, RDS, Elastic Load Balancers (ELB), and Auto Scaling groups.",
        },
        {
          title: "Configuration management",
          detail:
            "Automated server configuration and application deployment tasks using Ansible playbooks and Shell scripts to reduce manual effort and improve consistency.",
        },
        {
          title: "CI/CD pipelines",
          detail:
            "Built and maintained CI/CD pipelines using Jenkins and Bamboo, with source code managed in Bitbucket, GitHub, and GitLab.",
        },
        {
          title: "DevSecOps",
          detail:
            "Integrated security practices into CI/CD pipelines, including container image vulnerability scanning with Trivy and IAM-based access controls.",
        },
        {
          title: "Observability stack ownership",
          detail:
            "Set up and managed a production monitoring stack (Grafana, Prometheus, ELK) for the eFuse platform, building custom dashboards and alert rules for proactive incident detection and resolving configuration issues across containerized microservices to reduce deployment rollbacks.",
        },
      ],
      stack: [
        "Kubernetes",
        "Jenkins",
        "DinD",
        "Docker",
        "Terraform",
        "AWS",
        "Ansible",
        "Bamboo",
        "Bitbucket",
        "Trivy",
        "Grafana",
        "Prometheus",
        "ELK",
      ],
    },
    {
      id: "cloudgen-7eleven",
      role: "DevOps Engineer",
      company: "CloudGen Systems Pvt. Ltd.",
      location: "Hyderabad, India",
      project: "Client Project: 7-Eleven — Observability Engineering",
      period: null, // TODO: Add engagement dates (not specified on resume)
      periodLabel: "Observability Engineering",
      type: "Client Project",
      impact: [
        {
          title: "Centralized logging",
          detail:
            "Deployed and configured the ELK stack across multiple client environments to enable centralized log aggregation and analysis.",
        },
        {
          title: "Monitoring and alerting",
          detail:
            "Built Grafana dashboards and Prometheus alerting rules for infrastructure and application monitoring, enabling SLA-based alert routing and structured on-call response.",
        },
        {
          title: "Distributed tracing",
          detail:
            "Integrated Jaeger and OpenTelemetry across microservices to provide end-to-end request visibility within Kubernetes environments, contributing to a 25% MTTR reduction.",
        },
        {
          title: "Observability consolidation",
          detail:
            "Replaced separate Node Exporter, Filebeat, and OTel Exporter pods with a single OpenTelemetry Collector pod per node, cutting resource overhead.",
        },
        {
          title: "Production support",
          detail:
            "Triaged and resolved monitoring stack issues, including data ingestion failures, alert fatigue, and dashboard performance degradation.",
        },
      ],
      stack: [
        "OpenTelemetry",
        "Jaeger",
        "Prometheus",
        "Grafana",
        "ELK Stack",
        "Kubernetes",
        "SLA Alerting",
      ],
    },
    {
      id: "f13-intern",
      role: "AWS Cloud Intern",
      company: "F13 Technologies",
      location: "India",
      project: "Cloud Infrastructure & Migration",
      period: null, // TODO: Add internship dates (not specified on resume)
      periodLabel: "Internship",
      type: "Internship",
      impact: [
        {
          title: "Core AWS services",
          detail:
            "Worked hands-on with EC2, S3, Route 53, RDS, and VPC to provision, configure, and manage cloud infrastructure components.",
        },
        {
          title: "Cloud migration and deployment",
          detail:
            "Migrated an application from an on-premises setup to AWS (lift-and-shift) and deployed multiple applications.",
        },
      ],
      stack: ["AWS", "EC2", "S3", "Route 53", "RDS", "VPC", "Lift-and-Shift"],
    },
  ],
};

export const PROJECTS = {
  eyebrow: "03 / SELECTED WORK",
  heading: "BUILT.",
  subtitle:
    "AI infrastructure prototypes and production DevOps platforms — focused on speed, reliability, and clear observability.",
  items: [
    {
      id: "mcp-servers",
      category: "AI Infrastructure · Self-Directed",
      title: "Custom MCP Servers",
      summary:
        "Built Model Context Protocol (MCP) servers for Kubernetes, Elasticsearch, and OpenTelemetry, enabling AI agents to query and interact with live infrastructure.",
      previewType: "mcp",
      metricLabel: "3 Integrations",
      tags: ["MCP", "Kubernetes", "Elasticsearch", "OpenTelemetry"],
      repoUrl: null, // TODO: Add GitHub repository URL
      demoUrl: null, // TODO: Add live demo / walkthrough URL
      accent: "#3B82F6",
      details: [
        "Connects AI agents directly to live Kubernetes clusters, Elasticsearch indices, and OpenTelemetry telemetry via MCP.",
        "Enables structured infrastructure querying and interactive operational workflows.",
      ],
    },
    {
      id: "rag-runbooks",
      category: "AI Infrastructure · Self-Directed",
      title: "Incident Response RAG Pipeline",
      summary:
        "Prototyped retrieval-augmented generation (RAG) pipelines combining vector search with operational runbooks to accelerate incident response.",
      previewType: "rag",
      metricLabel: "Vector + Runbooks",
      tags: ["RAG", "Vector Search", "Runbooks", "Incident Response"],
      repoUrl: null, // TODO: Add GitHub repository URL
      demoUrl: null, // TODO: Add live demo / write-up URL
      accent: "#38BDF8",
      details: [
        "Pairs vector similarity search with operational runbook knowledge bases.",
        "Designed to surface actionable remediation steps quickly during incidents.",
      ],
    },
    {
      id: "efuse-platform",
      category: "CloudGen Systems · Platform",
      title: "eFuse CI/CD & Cloud Platform",
      summary:
        "Migrated Jenkins build agents to Kubernetes DinD pods (~40% faster provisioning), standardized Docker images (~30% fewer env failures), and automated AWS via Terraform & Ansible.",
      previewType: "efuse",
      metricLabel: "~40% Faster Builds",
      tags: ["Kubernetes", "Jenkins", "DinD", "Terraform", "AWS", "Trivy"],
      repoUrl: null, // TODO: Proprietary client project — add public case study URL if available
      demoUrl: null,
      accent: "#3B82F6",
      details: [
        "Static VM Jenkins agents migrated to ephemeral Kubernetes pods using Docker-in-Docker (DinD).",
        "Standardized Docker image library maintained across multiple engineering teams.",
        "Integrated Trivy container image vulnerability scanning and IAM-based access controls.",
      ],
    },
    {
      id: "seven-eleven-otel",
      category: "CloudGen Systems · Client Project",
      title: "7-Eleven Observability Stack",
      summary:
        "Centralized ELK logging, Grafana/Prometheus SLA alerting, and Jaeger + OpenTelemetry tracing across Kubernetes — reducing MTTR by 25% and consolidating 3 exporter pods into 1.",
      previewType: "otel",
      metricLabel: "25% Lower MTTR",
      tags: ["OpenTelemetry", "Jaeger", "Prometheus", "Grafana", "ELK Stack"],
      repoUrl: null, // TODO: Proprietary client project — add public case study URL if available
      demoUrl: null,
      accent: "#38BDF8",
      details: [
        "Deployed ELK stack across multiple client environments for centralized log aggregation.",
        "Replaced separate Node Exporter, Filebeat, and OTel Exporter pods with one OTel Collector pod per node.",
        "Enabled SLA-based alert routing and structured on-call response.",
      ],
    },
  ],
  kpis: [
    {
      value: "~40%",
      title: "Faster Agent Provisioning",
      description:
        "Migrated Jenkins build agents from static VMs to Kubernetes pods using DinD (eFuse).",
      ctaLabel: "View Platform",
      targetId: "efuse-platform",
    },
    {
      value: "~30%",
      title: "Fewer Env Failures",
      description:
        "Standardized Docker image library for CI/CD pipelines across engineering teams.",
      ctaLabel: "View Platform",
      targetId: "efuse-platform",
    },
    {
      value: "25%",
      title: "MTTR Reduction",
      description:
        "Jaeger and OpenTelemetry distributed tracing across microservices (7-Eleven).",
      ctaLabel: "View Stack",
      targetId: "seven-eleven-otel",
    },
    {
      value: "3 → 1",
      title: "Node Pod Consolidation",
      description:
        "Unified Node Exporter, Filebeat, and OTel Exporter into one OTel Collector pod.",
      ctaLabel: "View Stack",
      targetId: "seven-eleven-otel",
    },
    {
      value: "2",
      title: "AI Infra Prototypes",
      description:
        "Self-directed MCP servers (K8s, ES, OTel) and RAG pipelines over runbooks.",
      ctaLabel: "Explore AI",
      targetId: "mcp-servers",
    },
  ],
};

export const TOOLKIT = {
  eyebrow: "04 / CAPABILITIES",
  heading: "THE",
  headingAccent: "TOOLKIT.",
  subtitle:
    "Cloud infrastructure, containers, CI/CD automation, DevSecOps, and observability tooling used across production environments.",
  categories: [
    {
      id: "cicd",
      title: "CI/CD & Source Control",
      description:
        "Automated build, test, and deployment pipelines with multi-platform Git workflows.",
      items: [
        "Jenkins",
        "Bamboo",
        "GitLab CI/CD",
        "ArgoCD",
        "Git",
        "GitHub",
        "GitLab",
        "Bitbucket",
        "Maven",
      ],
      span: "normal",
    },
    {
      id: "containers",
      title: "Containers & Orchestration",
      description:
        "Kubernetes cluster orchestration, ephemeral CI pods, packaging, and CNI networking.",
      items: [
        "Kubernetes (K8s)",
        "Docker",
        "Docker-in-Docker (DinD)",
        "Helm",
        "Calico",
        "Cilium",
      ],
      span: "normal",
    },
    {
      id: "cloud",
      title: "Cloud Platforms",
      description:
        "Production AWS infrastructure services and multi-cloud foundations with Azure.",
      items: [
        "AWS EC2",
        "VPC",
        "IAM",
        "S3",
        "RDS",
        "ELB",
        "Auto Scaling",
        "Route 53",
        "Azure",
      ],
      span: "normal",
    },
    {
      id: "observability",
      title: "Observability",
      description:
        "End-to-end metrics, centralized logging, SLA alerting, and distributed tracing.",
      items: [
        "Grafana",
        "Prometheus",
        "Elasticsearch",
        "Logstash",
        "Kibana",
        "Jaeger",
        "OpenTelemetry",
      ],
      span: "normal",
    },
    {
      id: "devsecops",
      title: "DevSecOps & Security",
      description:
        "Pipeline vulnerability scanning, identity federation, and access governance.",
      items: ["DevSecOps", "Trivy", "Keycloak", "LDAP", "IAM"],
      span: "normal",
    },
    {
      id: "iac",
      title: "IaC & Config Management",
      description:
        "Repeatable cloud provisioning and consistent server configuration automation.",
      items: ["Terraform", "Ansible"],
      span: "normal",
    },
    {
      id: "scripting",
      title: "Scripting & Operating Systems",
      description:
        "Linux systems administration and shell automation for reliable operations.",
      items: ["Shell Scripting", "Bash", "Linux (RHEL, Ubuntu)"],
      span: "wide",
    },
    {
      id: "storage",
      title: "Object Storage & AI Infra",
      description:
        "S3-compatible storage alongside self-directed MCP and RAG infrastructure tooling.",
      items: ["MinIO", "MCP Servers", "RAG Pipelines"],
      span: "wide",
    },
  ],
};

export const CERTIFICATES = {
  eyebrow: "05 / CREDENTIALS",
  heading: "MY",
  headingAccent: "CERTIFICATES.",
  subtitle: "Verified AWS Partner accreditations earned in June 2024.",
  items: [
    {
      id: "aws-technical",
      title: "AWS Partner: Technical Accredited",
      issuer: "Amazon Web Services",
      date: "June 2024",
      shortBadge: "AWS TECHNICAL",
      summary:
        "AWS Partner technical accreditation awarded by Amazon Web Services in June 2024.",
      // TODO: Add credential verification URL or certificate image path
      verifyUrl: null,
      imageUrl: null,
    },
    {
      id: "aws-economics",
      title: "AWS Partner: Cloud Economics Essentials",
      issuer: "Amazon Web Services",
      date: "June 2024",
      shortBadge: "CLOUD ECONOMICS",
      summary:
        "AWS Partner accreditation in cloud economics essentials awarded by Amazon Web Services in June 2024.",
      // TODO: Add credential verification URL or certificate image path
      verifyUrl: null,
      imageUrl: null,
    },
  ],
};

export const JOURNEY = {
  eyebrow: "06 / TIMELINE",
  heading: "MY",
  headingAccent: "JOURNEY.",
  subtitle: "From Osmania University in Hyderabad to enterprise Kubernetes, observability, and AI infrastructure.",
  milestones: [
    {
      phase: "2020–23",
      title: "B.Sc. Nutrition Sciences",
      org: "Osmania University",
      description:
        "Graduated from Saketha Degree College, Osmania University, Hyderabad with an 8.22 CGPA.",
      tag: "Education",
    },
    {
      phase: "Intern",
      title: "AWS Cloud Intern",
      org: "F13 Technologies",
      description:
        "Provisioned EC2, S3, Route 53, RDS, and VPC. Migrated an on-premises app to AWS (lift-and-shift).",
      tag: "Cloud",
    },
    {
      phase: "Jun 2024",
      title: "AWS Partner Accredited",
      org: "Amazon Web Services",
      description:
        "Completed Technical Accredited and Cloud Economics Essentials AWS Partner credentials.",
      tag: "Credential",
    },
    {
      phase: "Platform",
      title: "DevOps Engineer",
      org: "CloudGen Systems",
      description:
        "Delivered eFuse platform engineering and 7-Eleven observability across Kubernetes, Terraform, and OpenTelemetry.",
      tag: "Enterprise",
    },
    {
      phase: "Now",
      title: "AI Infrastructure",
      org: "Self-Directed",
      description:
        "Building custom MCP servers for K8s, Elasticsearch & OTel plus RAG pipelines over operational runbooks.",
      tag: "Next",
    },
  ],
};

export const CONTACT = {
  eyebrow: "07 / CONTACT",
  headingTop: "LET'S BUILD",
  headingAccent: "SOMETHING.",
  subtitle:
    "Reach out about DevOps, platform engineering, observability, or cloud infrastructure roles.",
  formTitle: "Visiting? Tell me who you are",
  web3formsAccessKey: "efe98258-e388-4c40-bd1d-30d82c45ed61",
  footerMeta: "© 2026 Srinadh Pandula · Hyderabad, India",
};

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
