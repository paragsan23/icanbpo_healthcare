import {
  BarChart3,
  Building2,
  FileCheck2,
  Headphones,
  HeartPulse,
  ShieldCheck
} from "lucide-react";

export const logoUrl = "https://icanbpo.com/images/logo.gif";
export const heroImage = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80";
export const teamImage = "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=1200&q=80";

export const servicePages = [
  {
    key: "payer",
    title: "Healthcare Payer Services",
    path: "/services/healthcare-payer",
    icon: ShieldCheck,
    summary: "Claims, enrollment, provider data, member services, and payer back-office support.",
    points: ["Claims intake and adjudication support", "Eligibility and enrollment operations", "Provider directory maintenance", "Member inquiry and escalation support"],
    outcomes: ["Lower claims backlog", "Higher clean-claim accuracy", "Improved member experience"]
  },
  {
    key: "provider",
    title: "Provider Services",
    path: "/services/provider-services",
    icon: Building2,
    summary: "Provider onboarding, credentialing support, contract data, and directory accuracy workflows.",
    points: ["Credentialing file preparation", "Provider onboarding support", "Contract data abstraction", "Network data quality checks"],
    outcomes: ["Cleaner provider data", "Fewer downstream errors", "Faster onboarding cycles"]
  },
  {
    key: "rcm",
    title: "Revenue Cycle Management",
    path: "/services/rcm",
    icon: BarChart3,
    summary: "RCM support for billing teams, denial research, payment posting, and revenue operations.",
    points: ["Charge entry and payment posting support", "Denial research and AR follow-up", "Eligibility verification", "Operational reporting"],
    outcomes: ["Reduced AR days", "Improved cash acceleration", "Better denial visibility"]
  },
  {
    key: "support",
    title: "Customer Support Services",
    path: "/services/customer-support",
    icon: Headphones,
    summary: "Healthcare customer support across voice, email, chat, benefits questions, and issue resolution.",
    points: ["Voice, email, and chat support", "Benefits and claims status inquiries", "Escalation routing", "QA coaching and CSAT analytics"],
    outcomes: ["Higher first-contact resolution", "Reduced hold times", "Better service consistency"]
  }
];

export const industryItems = [
  {
    key: "industryHealthcare",
    title: "Healthcare",
    path: "/industries/healthcare",
    icon: HeartPulse,
    summary: "Support for payers, providers, TPAs, RCM teams, and digital health platforms.",
    points: ["Claims and payer operations", "Provider data and credentialing", "Member and patient support", "Clinical admin workflow support"]
  },
  {
    key: "industryInsurance",
    title: "Insurance",
    path: "/industries/insurance",
    icon: ShieldCheck,
    summary: "Administrative workflows for claims, policyholder support, data validation, and reporting.",
    points: ["Claims intake support", "Customer service operations", "Data validation", "Exception research and reporting"]
  },
  {
    key: "industryBilling",
    title: "Billing Companies",
    path: "/industries/billing-companies",
    icon: FileCheck2,
    summary: "Scalable RCM and back-office support for billing operations with fluctuating volumes.",
    points: ["Charge entry support", "Payment posting support", "AR follow-up", "Denial research"]
  }
];

export const metrics = [
  ["98%", "QA accuracy target"],
  ["30-45%", "backlog reduction range"],
  ["24/7", "coverage across time zones"],
  ["4M+", "healthcare transactions supported"]
];

export const caseStudies = [
  ["Regional payer claims backlog", "Reduced aging inventory by 41% in 90 days through workflow segmentation and QA calibration."],
  ["Member experience transformation", "Improved first-contact resolution by 28% with knowledge-base tuning and escalation routing."],
  ["Provider data quality program", "Raised directory accuracy to 99% while lowering rework across network maintenance queues."]
];

export const pageMeta = {
  home: ["iCAN BPO | Enterprise Healthcare BPO Services", "Home"],
  services: ["Services | iCAN BPO", "Services"],
  payer: ["Healthcare Payer Services | iCAN BPO", "Healthcare Payer Services"],
  provider: ["Provider Services | iCAN BPO", "Provider Services"],
  rcm: ["Revenue Cycle Management | iCAN BPO", "Revenue Cycle Management"],
  support: ["Customer Support Services | iCAN BPO", "Customer Support Services"],
  industries: ["Industries | iCAN BPO", "Industries"],
  industryHealthcare: ["Healthcare Industry | iCAN BPO", "Healthcare"],
  industryInsurance: ["Insurance Industry | iCAN BPO", "Insurance"],
  industryBilling: ["Billing Companies | iCAN BPO", "Billing Companies"],
  about: ["About Us | iCAN BPO", "About Us"],
  caseStudies: ["Case Studies | iCAN BPO", "Case Studies"],
  careers: ["Careers | iCAN BPO", "Careers"],
  contact: ["Contact | iCAN BPO", "Contact"]
};
