export type Fact = { label: string; value: string };
export type QA = { q: string; a: string; cat: string };
export type Story = { title: string; st: string; a: string; r: string; sb: string };
export type PlanItem = { title: string; detail: string };

export const companyFacts: Fact[] = [
  { label: 'Founded', value: '1977 (trading) → 1988 (manufacturing)' },
  { label: 'What they do', value: 'Pressure-sensitive adhesives & self-adhesive tapes' },
  { label: 'Scale', value: "ASEAN's largest tape manufacturer" },
  { label: 'Annual sales', value: 'US$100M+' },
  { label: 'Employees', value: '250–300 (office + production)' },
  { label: 'Export', value: '60+ countries · 44 reference markets (37 named)' },
  { label: 'Plants', value: 'Malaysia + Vietnam + Indonesia (4 locations)' },
  { label: 'Certification', value: 'ISO 9001:2015 (cert 601340)' },
  { label: 'Ownership', value: 'Family-run, 3 generations (Toh family)' },
];

export const history: Fact[] = [
  { label: '1977', value: 'Sweet Tape Enterprise founded (trading)' },
  { label: '1988', value: 'Self-adhesive tape manufacturing (KL head office)' },
  { label: '1995', value: 'Export supply begins · automation introduced' },
  { label: '2006', value: '2nd-gen handover → Mr Toh Chee Hui (Group MD)' },
  { label: '2022', value: '3rd-gen CEO Ms Faith Toh Mei Mei · "sustainable competitiveness"' },
];

export const leadership: Fact[] = [
  { label: 'Group MD', value: 'Mr Toh Chee Hui' },
  { label: 'CEO', value: 'Ms Faith Toh Mei Mei (2022)' },
  { label: 'Green Practices', value: 'Mr Azmi Nassaruddin' },
  { label: 'Product Excellence', value: 'Mr Kian Law' },
  { label: 'Manufacturing Excellence', value: 'Mr Muhammad Haiqal Shukri' },
  { label: 'Customer Service Excellence', value: 'Mr Chian Swee Siong' },
];

export const extendedFacts: Fact[] = [
  { label: 'Employees', value: '250–300 across office & production' },
  { label: 'Branches', value: '4 locations / 3 countries: Malaysia (Head Office + Sales Office, Seri Kembangan) · Vietnam (Power Joy, Binh Duong) · Indonesia (PT Asian Pack Chem, Jakarta)' },
  { label: 'Sales regions', value: 'Middle East 8 · Turkiye 1 · Europe 8 · Asia 12 · N.America 3 · L.America 3 · Africa 6 · Oceania 3' },
  { label: 'Languages', value: 'English (business/export) + Bahasa Malaysia (local) + Mandarin (Chinese family + China+1) + Vietnamese/Indonesian (plants)' },
  { label: 'Workforce diversity', value: '64% women in top/middle management · 55% women overall. Malaysian multi-ethnic workforce, Chinese founding family.' },
];

export const qa: QA[] = [
  {
    cat: 'Intro',
    q: 'Tell me about yourself',
    a: "I'm an automation and data person who spent 10 years turning manual, repetitive processes into automated, measurable systems — and the last 2 years building with AI. I've cut report workloads by 50–90%, tracked 150,000 COVID samples through a live-forecast system, and led an IT migration of 50 devices in 3 days. Lately I've been building agentic AI workflows with OpenClaw and local LLMs. I'm not a pure technologist — I come from the process side, so I think in outcomes: cost, waste, lead time, quality. That's why the Head of IT, AI & Digital Transformation role at SB makes sense to me.",
  },
  {
    cat: 'Motivation',
    q: 'Why SB? Why this role?',
    a: "SB is a 45-year-old family business that's already run automation since 1995 — so you understand operational efficiency. What's exciting is the next chapter: a young CEO realigning around 'sustainable competitiveness,' the China+1 export opportunity, and now digital and AI. That's a rare moment — a company with manufacturing maturity and a family culture, now investing in digital transformation. I want to be the person who turns that into systems: digitize the plant floor, connect the three-country footprint, and use AI to make manufacturing and customer service measurably better.",
  },
  {
    cat: 'Strategy',
    q: 'How would you digitize a manufacturer like SB?',
    a: "Three stages. First, audit — walk the floor across the three plants and map where work is manual, repetitive, or error-prone. Second, quick wins — automate the highest-friction processes first (reporting, document handling, data entry), each with a measurable ROI, so the organization feels the value fast. Third, foundation + roadmap — a data layer (ERP/MES integration) and a 12-month digital roadmap tied to the four Key Result Areas: green practice, product, manufacturing, and customer service. I'd sequence it so every technology maps to a business outcome, not tech for its own sake.",
  },
  {
    cat: 'AI',
    q: 'What can AI practically do for manufacturing — not hype?',
    a: "Four things, in order of payback. 1) Document and report automation — SB exports to 60+ countries, so certificates, product data, and shipment docs are a huge manual burden; AI can draft and route those. 2) Predictive quality control — use production data to catch defects earlier, tying to the Product Excellence KRA. 3) Demand forecasting — smoother planning across Malaysia, Vietnam, Indonesia. 4) Energy and waste optimization — SB is already carbon-smart with biomass and 95% scrap recovery; AI can optimize energy per line. I'd start with the boring high-ROI stuff — documents and reporting — before anything flashy.",
  },
  {
    cat: 'Culture',
    q: 'How do you get a family-run, plant-floor culture to adopt new tech?',
    a: "Respect the process first. The people on the floor have been running these lines for years — they know the work better than I do. So I don't parachute in with tools; I find the pain points with them, automate the part they hate, and show the time saved in their own terms. Start small, prove it with one line or one department, then let that win spread. In a family business, relationships matter — I'd rather earn trust through one visible win than push a big mandate.",
  },
  {
    cat: 'Leadership',
    q: 'How would you run IT across three countries?',
    a: "I lead by ownership and clarity, which matches how SB already runs its four Key Result Areas with a named leader each. I'd do the same for IT: clear accountability per plant, regular cross-site check-ins, and one shared system so Malaysia, Vietnam, and Indonesia operate on the same data. I've led a team migration and trained staff who got promoted, so I believe in developing people, not just deploying systems.",
  },
  {
    cat: 'Technical',
    q: "What's your systems integration / ERP experience?",
    a: "My deepest integration experience is in lab systems — data-mapping and integration between LIS systems and a customer portal, 7,570 lines across 20 report customizations, and automation that stitched together the LIS, Outlook, and a local server. I haven't personally led a full ERP implementation, but the pattern is the same: map the data, integrate the systems, automate the gaps. I learn systems fast, and I'd bring in the right implementation partner where deep ERP expertise is needed.",
  },
  {
    cat: 'Budget',
    q: 'How do you justify IT spend / ROI?',
    a: "Every IT investment has to tie to a business outcome I can measure. My track record is automation that paid for itself: a 90% reduction in backup-report workload, a 50% cut in customer-care reporting time. I'd run IT the same way — quantify the time, error, or waste saved before spending, and report the result after. In a lean, cost-conscious manufacturer, that's the only language that sticks.",
  },
  {
    cat: 'Experience',
    q: "Biggest challenge you've faced driving change?",
    a: "Getting people to trust a new system over the old manual way. Early on, the friction wasn't the technology — it was adoption. I learned to involve the users from the start, build the tool around their actual workflow, train them, and prove the time saved with their own numbers. After that, they became the advocates.",
  },
  {
    cat: 'Plan',
    q: 'What is your 90-day plan?',
    a: "Days 1–30: listen and audit — walk all three plants, map the IT landscape and the manual friction points. Days 30–60: deliver two to three quick-win automations (reporting, document handling, data entry) with measured ROI. Days 60–90: present a 12-month digital + AI roadmap aligned to the four KRAs, with clear owners and a budget justification. I'd want to leave the first quarter with both a working foundation and a plan the leadership believes in.",
  },
];

export const stories: Story[] = [
  { title: 'LIS backup automation', st: '150,000 PDF reports backed up manually (750k clicks).', a: 'Built Excel-VBA automation (1,400 lines), version control, training, debugging.', r: '90% workload reduction (750k → <500 clicks).', sb: 'Document/report/QC automation across export ops.' },
  { title: 'Customer-care reporting', st: 'Operators manually reporting + emailing daily.', a: '3 VBA working files, 3,000 lines, integrating LIS + Outlook + shared server.', r: '50% workload reduction.', sb: 'Customer-service automation (Customer Service KRA).' },
  { title: 'COVID sample tracking', st: '150,000 incoming samples, unpredictable demand.', a: 'Live-forecast Excel system, data validation, cut-offs.', r: '150k samples organized; Sales could decide reject/proceed.', sb: 'Demand forecasting / supply-chain visibility.' },
  { title: 'IT migration', st: '50 devices needing migration.', a: 'Led IT team, gathered requirements, connection testing, MS365 setup.', r: '50 devices in 3 days.', sb: 'Multi-plant IT rollout (MY/VN/ID).' },
  { title: 'Digital growth', st: 'Product marketing with limited budget.', a: 'Digital campaign, Chinese translation, ads collaboration.', r: 'RM26k revenue + 550k views.', sb: 'Customer portal / digital export growth.' },
  { title: 'LIS data-mapping', st: 'New LIS system, 20 reports to customize.', a: 'Collaborated with developer, HTML/CSS data-mapping, debugging.', r: '7,570 lines, 20 customizations, 30% faster report TAT.', sb: 'Systems integration / data architecture.' },
];

export const plan: PlanItem[] = [
  { title: 'Days 1–30 · Listen & Audit', detail: 'Walk all 3 plants, map IT landscape + manual friction points. Build relationships with the 4 KRA leaders.' },
  { title: 'Days 30–60 · Quick Wins', detail: 'Deliver 2–3 automations (reporting, document handling, data entry) with measured ROI so value is visible fast.' },
  { title: 'Days 60–90 · Roadmap', detail: 'Present a 12-month digital + AI roadmap aligned to the 4 KRAs, with owners + budget justification.' },
  { title: 'Year 1 · Foundation + AI Pilots', detail: 'ERP/data foundation → customer portal + digital order visibility → AI pilots (QC, forecasting, document automation) → energy/quality dashboards.' },
];

export const reverseQuestions: string[] = [
  'What does a successful first 12 months look like to the CEO — what would "digital transformation" have achieved?',
  "What's the IT landscape today across Malaysia, Vietnam, and Indonesia — separate systems or already unified?",
  "What's the single most repetitive, manual process on the plant floor you'd most want automated first?",
  'How involved is the founding family in day-to-day technology decisions?',
  'Is AI top-down (leadership-driven) or bottom-up (line-level wins)?',
];

export const cheatsheet: string[] = [
  'ASEAN\'s largest tape manufacturer',
  'Founded 1977 by Mr Toh Sue Bee (trading) · manufacturing 1988',
  '3 generations: founder → Mr Toh Chee Hui (MD) → Ms Faith Toh Mei Mei (CEO 2022)',
  'US$100M+ sales · 250–300 staff · 60+ export countries',
  '3 plants: Malaysia (Seri Kembangan) · Vietnam (Power Joy) · Indonesia (Asian Pack Chem)',
  'Vision: "an excellent, internationally trusted tape manufacturer"',
  'Core theme: "sustainable competitiveness"',
  '4 KRAs: Green · Product · Manufacturing · Customer Service (each named leader)',
  'Products: carton sealing, cloth, electrical, double-sided foam, foil, masking, PET',
  'Models: OBM · OEM · ODM · toll manufacturing · private label',
  '"China+1" — Malaysia-origin route (AFTA/RCEP/CPTPP)',
  'Automation since 1995',
  'Flow: Formulate → Coat → Convert → Check → Ship',
  '"Carbon Smart Adhesives & Tapes"',
  '~3,273t CO₂ saved/yr (Glue 420t · Coating 2,200t · Converting 853t)',
  '95% scrap recovered · water-based PSA shift · biomass steam (2024)',
  'ISO 9001:2015 (cert 601340)',
  'Customer portal for export order visibility',
  '64% women in top/middle management',
  'HQ: Lot 1812, Jalan KPB 1, Kampung Baru Balakong, Seri Kembangan, Selangor',
];
