// ─── Dashboard Knowledge Base ────────────────────────────────────────────────
// Structured data for the AI Assistant to answer questions about all 5 pages
// accurately using real numbers from the TCS Command Center.

export interface KnowledgeEntry {
  id: string;
  category: 'search' | 'chat' | 'content' | 'customer' | 'platform' | 'overview';
  keywords: string[];
  question: string;
  answer: string;
  sources: { title: string; relevance: number }[];
}

export const knowledgeBase: KnowledgeEntry[] = [
  // ─── SEARCH ANALYTICS ───────────────────────────────────────────────────────
  {
    id: 'search-overview',
    category: 'search',
    keywords: ['search metrics', 'search kpi', 'search performance', 'total searches', 'search stats', 'relevance score', 'success rate', 'how many searches', 'search volume'],
    question: 'What are the search analytics metrics?',
    answer: `**Search Analytics** 📊\n\n| Metric | Value | Change |\n|---|---|---|\n| Total Searches | 24,680 | +32% |\n| Success Rate | 87.3% | +2.1% |\n| Zero-Result Queries | 342 | -15% |\n| Avg Relevance Score | 0.84 | +0.06 |\n\nSearch volume is growing strongly at +32% with improving quality across the board.`,
    sources: [
      { title: 'Search Analytics Dashboard', relevance: 0.98 },
    ],
  },
  {
    id: 'search-trending',
    category: 'search',
    keywords: ['trending', 'trending topic', 'trending search', 'top topic', 'popular topic', 'infection control', 'f-tag', 'hot topic', 'what is trending', 'popular search'],
    question: 'What are the trending search topics?',
    answer: `**Trending Topics** 🔥\n\n| Rank | Topic | Volume | Growth |\n|---|---|---|---|\n| 1 | Infection Control (F-Tag 880) | 2,840 | +38% |\n| 2 | Medication Management | 2,120 | +22% |\n| 3 | Resident Rights & Dignity | 1,890 | +15% |\n| 4 | Emergency Preparedness | 1,650 | +45% |\n| 5 | Staff Training Requirements | 1,420 | -8% |\n\nInfection Control leads at 2,840 searches. Emergency Preparedness has the fastest growth at +45%.`,
    sources: [
      { title: 'Search Analytics — Trending Topics', relevance: 0.97 },
    ],
  },
  {
    id: 'search-regions',
    category: 'search',
    keywords: ['region', 'regional', 'geography', 'midwest', 'southeast', 'northeast', 'west coast', 'southwest', 'by location', 'by state'],
    question: 'What is the regional distribution of searches?',
    answer: `**Search by Region** 🌎\n\n| Region | Volume | Share |\n|---|---|---|\n| Midwest | 7,840 | 32% |\n| Southeast | 5,920 | 24% |\n| Northeast | 4,680 | 19% |\n| West | 3,700 | 15% |\n| Southwest | 2,540 | 10% |\n\nMidwest leads with 32%, driven by regulatory changes in Ohio and Illinois.`,
    sources: [
      { title: 'Search Analytics — Regional Breakdown', relevance: 0.96 },
    ],
  },
  {
    id: 'search-content-gaps',
    category: 'search',
    keywords: ['content gap', 'zero result', 'missing content', 'no results', 'gap', 'medication error', 'unserved', 'what content is missing'],
    question: 'What content gaps need attention?',
    answer: `**Top Content Gaps** ⚠️\n\n| Query | Monthly Volume | Impact |\n|---|---|---|\n| Medication error reporting template | 340 | High |\n| Infection control audit checklist 2026 | 285 | High |\n| CMS emergency preparedness drill requirements | 220 | High |\n| Abuse prevention training materials | 180 | Medium |\n| Dietary compliance self-assessment | 145 | Medium |\n\nTop 2 gaps alone account for 625 monthly unserved searches.`,
    sources: [
      { title: 'Content Gap Analysis Report', relevance: 0.97 },
    ],
  },

  // ─── CHAT ANALYTICS ─────────────────────────────────────────────────────────
  {
    id: 'chat-overview',
    category: 'chat',
    keywords: ['chat performance', 'ai chat', 'conversation analytics', 'chat kpi', 'resolution rate', 'chat stats', 'how is chat', 'chat doing'],
    question: 'How is AI chat performing?',
    answer: `**AI Chat Performance** 💬\n\n| Metric | Value | Change |\n|---|---|---|\n| Total Conversations | 6,780 | +28% |\n| Resolution Rate | 89.2% | +3.4% |\n| Avg Response Quality | 4.6/5.0 | +0.3 |\n| Repeat Question Rate | 8.3% | -2.1% |\n\nChat usage jumped 28% after the latest compliance update. Escalation rate is down to 11.8% from 22% six months ago.`,
    sources: [
      { title: 'Chat Analytics Dashboard', relevance: 0.98 },
    ],
  },
  {
    id: 'chat-top-questions',
    category: 'chat',
    keywords: ['most asked', 'top question', 'frequently asked', 'popular question', 'faq', 'hipaa breach', 'what are people asking'],
    question: 'What are the most asked questions in chat?',
    answer: `**Most Asked Questions** ❓\n\n| Rank | Question | Freq | Resolution |\n|---|---|---|---|\n| 1 | HIPAA breach notification requirements | 890 | 94% |\n| 2 | F-Tag 880 infection control standards | 720 | 91% |\n| 3 | How to write a Plan of Correction | 680 | 96% |\n| 4 | Resident rights under federal regs | 540 | 89% |\n| 5 | Emergency preparedness for SNFs | 480 | 87% |\n\n"Plan of Correction" has the highest resolution rate at 96%.`,
    sources: [
      { title: 'Chat Analytics — Top Questions', relevance: 0.97 },
    ],
  },
  {
    id: 'chat-tiers',
    category: 'chat',
    keywords: ['tier', 'enterprise chat', 'professional chat', 'basic chat', 'chat by tier', 'chat usage by plan', 'subscription tier'],
    question: 'How does chat usage vary by tier?',
    answer: `**Chat Usage by Tier** 📊\n\n| Tier | Conversations/User | Resolution | Satisfaction |\n|---|---|---|---|\n| Enterprise | 45 | 92% | 96% |\n| Professional | 28 | 88% | 90% |\n| Basic | 12 | 82% | 84% |\n\nEnterprise uses chat 3.75x more than Basic. Basic tier could benefit from guided onboarding.`,
    sources: [
      { title: 'Chat Analytics — Tier Breakdown', relevance: 0.96 },
    ],
  },
  {
    id: 'chat-topics',
    category: 'chat',
    keywords: ['topic distribution', 'chat category', 'compliance queries', 'regulatory guidance', 'what topics', 'chat breakdown'],
    question: 'What topics are discussed in chat?',
    answer: `**Chat Topic Distribution** 📋\n\n| Topic | Share |\n|---|---|\n| Compliance Queries | 35% |\n| Regulatory Guidance | 25% |\n| Operational How-To | 20% |\n| Training & Education | 12% |\n| General Inquiries | 8% |\n\nCompliance + regulatory topics make up 60% of all conversations.`,
    sources: [
      { title: 'Chat Analytics — Topic Distribution', relevance: 0.95 },
    ],
  },

  // ─── CONTENT / FEATURE INTELLIGENCE ─────────────────────────────────────────
  {
    id: 'content-overview',
    category: 'content',
    keywords: ['feature', 'feature intelligence', 'active features', 'product feature', 'most used feature', 'fastest growing', 'ai search feature', 'plan of correction', 'feature list'],
    question: 'What features are available and how are they performing?',
    answer: `**Feature Intelligence** 🛠️\n\n7 active features:\n\n| Feature | Usage/mo | Growth |\n|---|---|---|\n| AI Search | 12,450 | +45% 🔥 |\n| Plan of Correction | 8,320 | +12% ⭐ |\n| Compliance Chat | 6,780 | +28% |\n| Survey Risk Analysis | 4,890 | +62% 🚀 |\n| Document Downloads | 3,210 | -18% ⚠️ |\n| Regulatory Alerts | 2,940 | +8% |\n| Audit Trail Export | 1,560 | -5% ⚠️ |\n\nAI Search is fastest growing (+45%). Plan of Correction is most used (8,320/mo). Survey Risk is the emerging star (+62%).`,
    sources: [
      { title: 'Feature Intelligence Dashboard', relevance: 0.98 },
    ],
  },
  {
    id: 'content-declining',
    category: 'content',
    keywords: ['declining feature', 'needs attention', 'document download', 'audit trail', 'falling', 'dropping', 'feature concern'],
    question: 'Which features are declining?',
    answer: `**Declining Features** ⚠️\n\n| Feature | Usage/mo | Growth |\n|---|---|---|\n| Document Downloads | 3,210 | -18% |\n| Audit Trail Export | 1,560 | -5% |\n\nDocument Downloads has the steepest decline. Audit Trail Export has the lowest adoption (Basic tier: just 8%).`,
    sources: [
      { title: 'Feature Intelligence — Declining Metrics', relevance: 0.96 },
    ],
  },
  {
    id: 'content-adoption',
    category: 'content',
    keywords: ['adoption', 'feature adoption', 'tier adoption', 'adoption rate', 'enterprise adoption'],
    question: 'What is feature adoption by tier?',
    answer: `**Feature Adoption by Tier** 📈\n\n| Feature | Enterprise | Professional | Basic |\n|---|---|---|---|\n| AI Search | 92% | 78% | 45% |\n| Plan of Correction | 88% | 72% | 38% |\n| Compliance Chat | 75% | 55% | 22% |\n| Survey Risk | 58% | 32% | 12% |\n| Audit Trail | 35% | 18% | 8% |\n\nEnterprise leads across all features. Biggest tier gap: Survey Risk (Enterprise 58% vs Basic 12%).`,
    sources: [
      { title: 'Feature Adoption by Tier Report', relevance: 0.97 },
    ],
  },

  // ─── CUSTOMER INTELLIGENCE ──────────────────────────────────────────────────
  {
    id: 'customer-overview',
    category: 'customer',
    keywords: ['customer overview', 'organization', 'total organizations', 'health score', 'customer intelligence', 'how many organizations', 'subscriber count'],
    question: 'What is the customer overview?',
    answer: `**Customer Intelligence** 👥\n\n| Metric | Value |\n|---|---|\n| Total Organizations | 284 |\n| Average Health Score | 78/100 |\n| At-Risk Accounts | 12 |\n| Upsell-Ready | 24 |\n| New This Quarter | +12 |\n\nPower Users: 38% | Regular: 32% | Light: 18% | At Risk: 12%`,
    sources: [
      { title: 'Customer Intelligence Dashboard', relevance: 0.98 },
    ],
  },
  {
    id: 'customer-top-orgs',
    category: 'customer',
    keywords: ['top organization', 'abc health', 'best customer', 'top subscriber', 'highest health', 'best performing org', 'trinity healthcare', 'golden oaks'],
    question: 'Who are the top performing organizations?',
    answer: `**Top Subscribers** 🏆\n\n| Rank | Organization | Health | Users | Features |\n|---|---|---|---|---|\n| 1 | ABC Health Systems | 95 | 145 | 7/7 |\n| 2 | Trinity Healthcare | 92 | 112 | 7/7 |\n| 3 | Golden Oaks Care | 88 | 98 | 6/7 |\n| 4 | Sunrise Senior Living | 86 | 86 | 6/7 |\n| 5 | Pacific Care Group | 84 | 78 | 5/7 |\n\nABC Health Systems leads with perfect feature adoption (7/7), 145 active users, and health score 95.`,
    sources: [
      { title: 'Top Subscriber Report', relevance: 0.98 },
    ],
  },
  {
    id: 'customer-at-risk',
    category: 'customer',
    keywords: ['at risk', 'churn', 'blue ridge', 'pinecrest', 'mountain view', 'inactive', 'at-risk', 'losing customer', 'risk account'],
    question: 'Which organizations are at risk?',
    answer: `**At-Risk Organizations** 🚨\n\n| Organization | Health | Last Active | Priority |\n|---|---|---|---|\n| Blue Ridge Care | 28 | 45 days ago | Critical |\n| Pinecrest Health | 22 | 38 days ago | Critical |\n| Mountain View LLC | 18 | 52 days ago | Critical |\n| Prairie Health | 42 | 18 days ago | High |\n| Oakwood Living | 45 | 15 days ago | High |\n\n⚠️ **Urgent:** Pinecrest Health has renewal in 2 weeks with health score of just 22.`,
    sources: [
      { title: 'At-Risk Account Alerts', relevance: 0.99 },
    ],
  },
  {
    id: 'customer-upsell',
    category: 'customer',
    keywords: ['upsell', 'upsell ready', 'expansion', 'growth opportunity', 'upgrade', 'revenue opportunity'],
    question: 'Which organizations are ready for upsell?',
    answer: `**Upsell Opportunities** 💰\n\n**24 organizations** identified as upsell-ready (+6 new this month).\n\nCriteria: High engagement, approaching usage limits, positive health trends. Top candidates are Professional tier orgs with Enterprise-level usage patterns.`,
    sources: [
      { title: 'Upsell Opportunity Report', relevance: 0.95 },
    ],
  },
  {
    id: 'customer-segments',
    category: 'customer',
    keywords: ['segment', 'power user', 'engagement segment', 'user segment', 'engagement breakdown', 'light user'],
    question: 'What are the customer engagement segments?',
    answer: `**Engagement Segments** 📊\n\n| Segment | Current | 6 Mo Ago |\n|---|---|---|\n| Power Users (4+ features/wk) | 38% | 28% ↑ |\n| Regular (2-3 features/wk) | 32% | 35% → |\n| Light (occasional) | 18% | 22% ↓ |\n| At Risk (inactive 30+ days) | 12% | 15% ↓ |\n\nPower Users grew from 28% → 38% in 6 months — strong positive trend.`,
    sources: [
      { title: 'Customer Engagement Trends', relevance: 0.96 },
    ],
  },

  // ─── PLATFORM HEALTH ────────────────────────────────────────────────────────
  {
    id: 'platform-overview',
    category: 'platform',
    keywords: ['platform health', 'active users', 'stickiness', 'dau mau', 'platform status', 'platform kpi', 'active organizations'],
    question: 'What is the platform health status?',
    answer: `**Platform Health** ⚡\n\n| Metric | Value | Change |\n|---|---|---|\n| Active Organizations | 284 | +12.3% |\n| Active Users | 3,847 | +8.7% |\n| Platform Stickiness | 68% DAU/MAU | +4.2% |\n| Avg Features Per Org | 4.2/7 | +0.6 |\n\nHealthy engagement with 68% DAU/MAU stickiness. Orgs using 4.2 out of 7 features on average.`,
    sources: [
      { title: 'Platform Health Dashboard', relevance: 0.98 },
    ],
  },
  {
    id: 'platform-sessions',
    category: 'platform',
    keywords: ['session', 'sessions', 'traffic', 'usage trend', 'monthly sessions', 'session trend', 'how many sessions'],
    question: 'What are the session trends?',
    answer: `**Session Trends** 📈\n\n| Period | Sessions |\n|---|---|\n| April 2025 | ~22,000 |\n| July 2025 | ~30,000 |\n| October 2025 | ~38,000 |\n| January 2026 | ~47,000 |\n| March 2026 | ~52,800 |\n\n140% growth over 12 months with consistent month-over-month increases.`,
    sources: [
      { title: 'Platform Usage Trends', relevance: 0.96 },
    ],
  },
  {
    id: 'platform-features-per-org',
    category: 'platform',
    keywords: ['features per org', 'feature value map', 'feature usage map', 'platform feature usage'],
    question: 'How are features used across the platform?',
    answer: `**Feature Value Map** 🗺️\n\n| Feature | Usage/mo | Growth |\n|---|---|---|\n| AI Search | 12,450 | +45% |\n| Plan of Correction | 8,320 | +12% |\n| Compliance Chat | 6,780 | +28% |\n| Survey Risk Analysis | 4,890 | +62% |\n| Document Downloads | 3,210 | -18% |\n| Regulatory Alerts | 2,940 | +8% |\n| Audit Trail Export | 1,560 | -5% |\n\nOrgs use 4.2 out of 7 features on average, up +0.6 from last month.`,
    sources: [
      { title: 'Platform Health — Feature Value Map', relevance: 0.97 },
    ],
  },

  // ─── CROSS-CUTTING / OVERVIEW ───────────────────────────────────────────────
  {
    id: 'overview-summary',
    category: 'overview',
    keywords: ['summary', 'overall', 'dashboard summary', 'executive summary', 'how are we doing', 'everything', 'quick summary', 'overall status'],
    question: 'Give me an overall dashboard summary.',
    answer: `**Executive Summary** 📊\n\n🔍 **Search:** 24,680 searches (+32%), 87.3% success rate\n💬 **Chat:** 6,780 conversations (+28%), 89.2% resolution\n🛠️ **Features:** 7 active — AI Search fastest (+45%), Plan of Correction most used (8,320/mo)\n👥 **Customers:** 284 orgs, health 78/100, 12 at-risk, 24 upsell-ready\n⚡ **Platform:** 3,847 users (+8.7%), 68% DAU/MAU, ~52,800 sessions/mo`,
    sources: [
      { title: 'Executive Dashboard Summary', relevance: 0.99 },
    ],
  },
  {
    id: 'overview-highlights',
    category: 'overview',
    keywords: ['highlight', 'win', 'positive', 'good news', 'achievement', 'what went well'],
    question: 'What are the key highlights?',
    answer: `**Key Highlights** ✅\n\n- Search volume up **32%**\n- AI Chat resolution at **89.2%** (was 78% six months ago)\n- AI Search usage surged **+45%**\n- Survey Risk Analysis up **+62%** — emerging star\n- At-risk accounts down from 15% → **12%**\n- Platform stickiness at **68%** DAU/MAU\n- Power Users grew **28% → 38%** in 6 months\n- **24 upsell-ready** accounts (+6 new)`,
    sources: [
      { title: 'Monthly Highlights Report', relevance: 0.97 },
    ],
  },
  {
    id: 'overview-concerns',
    category: 'overview',
    keywords: ['concern', 'issue', 'problem', 'worry', 'red flag', 'what needs work', 'areas of concern'],
    question: 'What areas need attention?',
    answer: `**Areas Needing Attention** ⚠️\n\n- **Document Downloads** declining -18%\n- **Audit Trail Export** down -5%, Basic tier adoption just 8%\n- **3 critical at-risk accounts:** Pinecrest (renewal in 2 weeks!), Mountain View (52 days inactive), Blue Ridge (45 days inactive)\n- **342 zero-result queries/mo** — content gaps in medication error reporting & infection control\n- **Basic tier chat adoption low** — only 12 conversations/user vs 45 for Enterprise`,
    sources: [
      { title: 'Risk & Attention Report', relevance: 0.98 },
    ],
  },
];
