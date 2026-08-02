import { images } from "./images";

export const companyData = {
  services: [
    {
      slug: 'b2b-lead-generation',
      title: 'B2B Lead Generation',
      description: 'Data-driven outbound campaigns targeting precise buyer personas.',
      image: images.serviceLeadGen,
      includes: [
        'Ideal Customer Profile (ICP) definition',
        'Multi-channel outreach (Email, LinkedIn, Phone)',
        'A/B testing of messaging variants',
        'Lead qualification and scoring'
      ],
      forWho: 'Manufacturers looking to expand their client base beyond referrals.'
    },
    {
      slug: 'appointment-setting',
      title: 'Appointment Setting',
      description: 'Generating highly qualified meetings with decision-makers.',
      image: images.serviceAppointmentSetting,
      includes: [
        'Dedicated sales development representatives (SDRs)',
        'Objection handling and pitch refinement',
        'Calendar management and meeting reminders',
        'Post-meeting follow-up sequences'
      ],
      forWho: 'Engineering firms needing more at-bats for their senior closers.'
    },
    {
      slug: 'account-based-marketing',
      title: 'Account-Based Marketing',
      description: 'Precision targeting for high-value enterprise accounts.',
      image: images.serviceABM,
      includes: [
        'Tier 1 account identification and mapping',
        'Personalized content and messaging per account',
        'Multi-stakeholder engagement strategies',
        'Executive-to-executive outreach facilitation'
      ],
      forWho: 'B2B Technology companies targeting Fortune 500 enterprises.'
    },
    {
      slug: 'sales-outsourcing',
      title: 'Sales Outsourcing',
      description: 'End-to-end commercial execution without the overhead.',
      image: images.serviceSalesOutsourcing,
      includes: [
        'Full-cycle sales management',
        'Pipeline building and closing',
        'CRM setup and management',
        'Weekly reporting and forecasting'
      ],
      forWho: 'International companies entering the Indian market.'
    },
    {
      slug: 'b2b-market-research',
      title: 'Market Research & Account Mapping',
      description: 'Actionable intelligence to penetrate new segments.',
      image: images.serviceMarketResearch,
      includes: [
        'Total Addressable Market (TAM) analysis',
        'Competitor landscape mapping',
        'Organizational structure mapping',
        'Buying trigger identification'
      ],
      forWho: 'Industrial machinery companies exploring new verticals.'
    },
    {
      slug: 'digital-visibility-authority',
      title: 'Digital Visibility & Authority',
      description: 'Building trust before the first conversation happens.',
      image: images.serviceDigitalVisibility,
      includes: [
        'LinkedIn executive branding',
        'Industry-specific content creation',
        'Case study development',
        'Technical whitepaper writing'
      ],
      forWho: 'Professional services needing to demonstrate thought leadership.'
    }
  ],
  painPoints: [
    'Inconsistent Pipeline',
    'Poor Lead Quality',
    'High Sales Hiring Cost',
    'Weak Follow-Up',
    'Limited Digital Credibility',
    'Difficulty Entering New Segments'
  ],
  industries: [
    { slug: 'manufacturing', name: 'Manufacturing', image: images.industryManufacturing, pains: ['High reliance on legacy relationships', 'Long sales cycles'], solution: 'Targeted outreach to procurement and plant heads.', buyerRoles: ['Plant Head', 'Procurement Director', 'VP Manufacturing'], channels: ['Email', 'LinkedIn', 'Direct Mail'] },
    { slug: 'industrial-machinery', name: 'Industrial Machinery', image: images.industryIndustrialMachinery, pains: ['High ticket size requires multiple touchpoints', 'Technical complexity'], solution: 'Educational sequences and technical qualification.', buyerRoles: ['Technical Director', 'Chief Engineer', 'CFO'], channels: ['Phone', 'Email', 'Trade Shows'] },
    { slug: 'engineering-products', name: 'Engineering Products', image: images.industryEngineering, pains: ['Commoditization of products', 'Price wars'], solution: 'Value-based selling and spec-in campaigns.', buyerRoles: ['Design Engineer', 'Project Manager', 'Quality Head'], channels: ['LinkedIn', 'Email', 'Webinars'] },
    { slug: 'industrial-automation', name: 'Industrial Automation', image: images.industryAutomation, pains: ['Complex integration requirements', 'Resistance to change'], solution: 'ROI-focused messaging and proof-of-concept generation.', buyerRoles: ['CIO', 'Operations Director', 'Maintenance Head'], channels: ['Email', 'LinkedIn', 'Phone'] },
    { slug: 'pumps-valves', name: 'Pumps & Valves', image: images.industryPumpsValves, pains: ['Fierce competition', 'Dealer network dependence'], solution: 'Direct-to-end-user lead generation.', buyerRoles: ['Maintenance Engineer', 'Plant Manager', 'Purchase Head'], channels: ['Phone', 'Email', 'Direct Mail'] },
    { slug: 'electrical-electronics', name: 'Electrical & Electronics', image: images.industryElectrical, pains: ['Rapid technological shifts', 'Supply chain issues'], solution: 'Agile outreach targeting specific project needs.', buyerRoles: ['Electrical Engineer', 'Project Director', 'Sourcing Manager'], channels: ['LinkedIn', 'Email', 'Events'] },
    { slug: 'precision-manufacturing', name: 'Precision Manufacturing', image: images.industryPrecision, pains: ['Niche applications', 'Quality trust deficit'], solution: 'Capability showcasing and sample requests.', buyerRoles: ['Quality Director', 'Production Head', 'R&D Manager'], channels: ['Email', 'Direct Mail', 'Phone'] },
    { slug: 'packaging-equipment', name: 'Packaging Equipment', image: images.industryPackaging, pains: ['Capital expenditure delays', 'Demonstrating ROI'], solution: 'Efficiency-focused campaigns and plant audits.', buyerRoles: ['Packaging Head', 'Supply Chain Director', 'COO'], channels: ['Phone', 'LinkedIn', 'Email'] },
    { slug: 'industrial-services', name: 'Industrial Services', image: images.industryIndustrialServices, pains: ['Intangible offerings', 'Contract renewals'], solution: 'Account mapping and relationship-building sequences.', buyerRoles: ['Facility Manager', 'Operations Head', 'HSE Director'], channels: ['LinkedIn', 'Phone', 'Email'] },
    { slug: 'energy-renewables', name: 'Energy & Renewables', image: images.industryEnergy, pains: ['Regulatory hurdles', 'Long project timelines'], solution: 'Stakeholder mapping and early-stage project engagement.', buyerRoles: ['Project Developer', 'Sustainability Head', 'Government Liaison'], channels: ['Email', 'Events', 'LinkedIn'] },
    { slug: 'b2b-technology', name: 'B2B Technology & SaaS', image: images.industryB2BTech, pains: ['High customer acquisition cost', 'Saturated market'], solution: 'Hyper-personalized Account-Based Marketing.', buyerRoles: ['CTO', 'VP Engineering', 'IT Director'], channels: ['Email', 'LinkedIn', 'Ads'] },
    { slug: 'professional-services', name: 'Professional Services', image: images.industryProfessionalServices, pains: ['Partner-led sales bottleneck', 'Differentiating expertise'], solution: 'Thought leadership distribution and targeted meeting generation.', buyerRoles: ['CEO', 'CFO', 'HR Director'], channels: ['LinkedIn', 'Email', 'Webinars'] }
  ],
  qualificationStages: [
    { stage: 'Target Account', desc: 'Identified within ICP parameters.' },
    { stage: 'Engaged Contact', desc: 'Decision-maker showing initial interest.' },
    { stage: 'MQL', desc: 'Marketing Qualified Lead matching basic criteria.' },
    { stage: 'SQL', desc: 'Sales Qualified Lead with identified pain point.' },
    { stage: 'Qualified Appointment', desc: 'Meeting secured with confirmed agenda.' },
    { stage: 'Opportunity', desc: 'Pipeline deal with defined budget and timeline.' }
  ],
  differentiators: [
    { title: 'Industrial Focus', desc: 'We speak the language of engineering, manufacturing, and complex B2B.' },
    { title: 'Data-Led Execution', desc: 'Every campaign is built on meticulous account mapping and verified intelligence.' },
    { title: 'Human + AI', desc: 'Leveraging technology for scale, but relying on human expertise for nuance and relationship building.' },
    { title: 'End-to-End Accountability', desc: 'From research to closed-won, we take ownership of the commercial outcome.' },
    { title: 'No Fluff Metrics', desc: 'We measure success in pipeline value and revenue, not likes or impressions.' },
    { title: 'Transparent Process', desc: 'Weekly MIS, open communication, and completely visible campaign execution.' }
  ],
  caseStudies: [
    { slug: 'industrial-manufacturer', title: 'Industrial Manufacturer Expanding into New Applications', challenge: 'Reliance on legacy automotive clients, needed to diversify into aerospace and medical devices.', services: ['Market Research', 'B2B Lead Generation'], outcome: 'Identified 400+ net-new accounts, generated consistent monthly meetings with R&D heads, reducing automotive revenue concentration.', image: images.caseStudyManufacturer },
    { slug: 'b2b-software', title: 'B2B Software Company Building Enterprise Pipeline', challenge: 'High churn in SMB segment, required transition to enterprise-level deals with 12-month sales cycles.', services: ['Account-Based Marketing', 'Appointment Setting'], outcome: 'Mapped decision-making committees in top 50 target accounts, secured introductory meetings with C-level executives, generated substantial qualified pipeline.', image: images.caseStudySoftware },
    { slug: 'engineering-service', title: 'Engineering Service Company Reducing Referral Dependence', challenge: 'Unpredictable revenue due to 90% reliance on word-of-mouth and repeat business.', services: ['Sales Outsourcing', 'Digital Visibility'], outcome: 'Established a predictable outbound engine, built authority through targeted content, and created a steady stream of net-new consultations.', image: images.caseStudyEngineering }
  ]
};
