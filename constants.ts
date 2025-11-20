import { VariantType, Opportunity } from './types';

export const CONTENT = {
  hero: {
    [VariantType.ENTERPRISE]: {
      tagline: "Agentic product delivery for builders who need results, fast.",
      headline: "Build and validate AI products in days, not months.",
      subhead: "Discover opportunities, generate a one-pager, and spin up a working preview — all with guided, low-friction pilots.",
      body: "We turn ideas into working pilots using a repeatable, agent-powered process. Start with a quick, scoped scan of public signals to surface the highest-impact opportunities for your business. From there we generate a concise plan and scaffold a secure demo you can share. No long vendor hoops — just rapid clarity and a path to value.",
      primaryCta: "Discover Opportunities",
      secondaryCta: "Book a Pilot"
    },
    [VariantType.STARTUP]: {
      tagline: "From idea to demo — faster than you think.",
      headline: "Launch AI-enabled products without the usual friction.",
      subhead: "Get tailored opportunity ideas, a ready one-pager, and a working preview — all in a few clicks.",
      body: "We help small product teams and founders find real, practical AI product opportunities and turn them into working demos. Tell us a little about your company and we’ll surface the top fits, draft a short plan, and generate a shareable preview — quick, pragmatic, and built to iterate.",
      primaryCta: "Discover Opportunities",
      secondaryCta: "Talk to Sales"
    }
  },
  depthProof: {
    cards: [
      {
        title: "Demo in Days",
        body: "Working, shareable preview + short one-pager delivered within your pilot window — see example timelines and sample run IDs.",
        stat: "Pilot → demo in 5 business days"
      },
      {
        title: "Reusable Product Blueprints",
        body: "A library of opinionated templates that include auth, data mocks, and audit trails — tailored to SMB use cases.",
        tags: ["Auth", "Payments", "Telemetry"]
      },
      {
        title: "Built for Safe Validation",
        body: "Human review gates, data handling rules, red-team checks and a documented handover playbook for every pilot.",
        visualLabel: "Audit Snapshot"
      }
    ],
    expandable: {
      trigger: "How we deliver depth",
      artifacts: [
        "Product one-pager with 30/60/90 success metrics",
        "Shareable demo URL + run ID + rollback plan",
        "Audit log of scans and red-team findings (redacted)",
        "Handover pack: code repo link, test cases, next-step roadmap"
      ]
    }
  },
  advantage: {
    tagline: "Agentic product delivery + scaffolded previews — we turn signals into testable demos in days, not months.",
    description: "We combine signal-driven discovery with opinionated scaffolds and human-in-loop guardrails to convert ideas into validated demos fast. Our approach gives you rapid clarity — real demos, measurable success criteria, and clear handover artifacts so teams can scale what works.",
    items: [
      {
        title: "Agentic Speed — Decisions Automated, Humans in Control",
        desc: "We run scoped discovery scans, rank opportunities, and generate working previews fast — with human approval before any external action."
      },
      {
        title: "Scaffolded IP — Repeatable, Composable Product Blueprints",
        desc: "Pre-built scaffolds and templates let us produce shareable demos that include auth, sample data, and audit-ready logs — so you validate the idea, not the scaffolding."
      },
      {
        title: "Operational Depth — Safety, Audit Trails & Playbooks",
        desc: "Every pilot ships with audit logs, explainable outputs, and a documented playbook so your team can push to production with confidence."
      }
    ]
  },
  features: [
    {
      title: "Opportunity Discovery",
      description: "Continuous, signal-driven scanning that surfaces practical AI product ideas tailored to your business context.",
      benefits: [
        "Find high-potential, low-friction product ideas specific to your sector.",
        "Save weeks of market research with ready-to-experiment opportunities.",
        "Prioritized suggestions that favor SMB-friendly, OSS-anchored solutions."
      ]
    },
    {
      title: "One-Pager to Working Preview",
      description: "We convert an opportunity into a crisp one-pager and scaffold a working preview you can demo.",
      benefits: [
        "Turn concepts into shareable demos in hours, not weeks.",
        "Opinionated defaults (auth, sample data, UI) accelerate validation.",
        "Easy handoff to your team for follow-up development."
      ]
    },
    {
      title: "Safe, Low-Risk Pilots",
      description: "Lightweight pilots designed to minimize operational and regulatory risk while proving value early.",
      benefits: [
        "Scoped 2-week pilots with clear success criteria.",
        "Human-in-loop checks before any outreach or production changes.",
        "Transparent reports and audit trails for decision-making."
      ]
    }
  ],
  howItWorks: [
    {
      step: "Discover",
      desc: "Tell us about your company; we run a scoped scan of public signals and surface tailored opportunities."
    },
    {
      step: "Generate",
      desc: "We draft a short, action-oriented one-pager with success metrics and scaffold choices for a working preview."
    },
    {
      step: "Demo",
      desc: "We spin a secure, shareable preview for you to test with stakeholders and decide the next steps."
    }
  ],
  trust: {
    teaser: "We take privacy, security, and responsible AI seriously. Our discovery scans use only publicly available signals and are designed to minimize exposure of sensitive data. Every pilot includes human oversight, audit-friendly reporting, and options for data residency and handling that meet your organizational needs.",
    badges: [
      { title: "Privacy-first", desc: "We use only public signals for discovery and give you control over any data you share." },
      { title: "Secure by design", desc: "Scaffolds and demos are deployed in isolated previews with audit trails and role-based controls." },
      { title: "Responsible AI", desc: "Human review and explainability are integral to any automated decision flow." }
    ]
  },
  pilot: {
    bullets: [
      "A tailored, working preview (scaffolded demo) you can share with stakeholders.",
      "A concise one-pager with 30/60/90 success metrics and pricing hypothesis.",
      "Up to two iterations of the demo based on your feedback.",
      "A short handover document for next steps (technical & GTM suggestions)."
    ],
    pricingTeaser: "Pilot pricing starts at a small fixed fee — ask us for an estimate tailored to your needs.",
    criteria: [
      "Demo acceptance by stakeholders (yes/no) within pilot window.",
      "Agreed primary metric improvement.",
      "Decision & next steps defined (continue/extend/stop)."
    ]
  },
  legal: {
    consent: "By clicking Discover Opportunities you consent to a scoped scan of public signals for your company; see our Privacy Policy for details.",
    footerPrivacy: "By using this site you agree to our Privacy Policy and Cookie Notice.",
    trustModal: "We use only public signals for discovery scans. Sensitive data is never pulled without your explicit permission, and human review is required before any external outreach."
  }
};

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-01',
    title: 'Automated Invoice Reconciliation',
    insight: 'High friction detected in current AP workflows based on sector averages.',
    impact: 'High',
    risk: 'Low',
    scaffoldable: true
  },
  {
    id: 'opp-02',
    title: 'Customer Support Triage Agent',
    insight: 'Scalable L1 support automation opportunity using existing helpdesk data.',
    impact: 'Medium',
    risk: 'Medium',
    scaffoldable: true,
    regulatoryFlag: true
  },
  {
    id: 'opp-03',
    title: 'Dynamic Inventory Forecasting',
    insight: 'Seasonal demand patterns suggest high ROI for predictive stocking models.',
    impact: 'High',
    risk: 'Low',
    scaffoldable: true
  }
];