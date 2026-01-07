
export interface BenchmarkMetric {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'stable';
}

export interface BenchmarkChartData {
  name: string;
  industry: number;
  topQuartile: number;
}

export interface BenchmarkReport {
  id: string;
  slug: string;
  title: string;
  sector: string;
  description: string;
  heroImage: string;
  kpis: BenchmarkMetric[];
  chartData: BenchmarkChartData[];
  insights: string[];
  pdfUrl: string;
}

export const BENCHMARK_REPORTS: BenchmarkReport[] = [
  {
    id: 'fintech-2024',
    slug: 'fintech-benchmarks',
    sector: 'Fintech',
    title: '2024 Global Fintech Performance Report',
    description: 'A deep dive into transaction velocity, fraud incidence rates, and cross-border settlement speeds across 40+ countries.',
    heroImage: 'https://images.unsplash.com/photo-1611974717483-9b439c2794c4?auto=format&fit=crop&w=1200&q=80',
    kpis: [
      { label: 'Avg. Auth Rate', value: '94.2%', change: '+1.2%', trend: 'up' },
      { label: 'Fraud Loss Rate', value: '0.12%', change: '-0.04%', trend: 'down' },
      { label: 'Settlement Time', value: '1.4 Days', change: '-0.3d', trend: 'down' },
      { label: 'User Growth', value: '12.5%', change: '+2.1%', trend: 'up' }
    ],
    chartData: [
      { name: 'Jan', industry: 4000, topQuartile: 5400 },
      { name: 'Feb', industry: 3000, topQuartile: 4200 },
      { name: 'Mar', industry: 2000, topQuartile: 3200 },
      { name: 'Apr', industry: 2780, topQuartile: 4100 },
      { name: 'May', industry: 1890, topQuartile: 2900 },
      { name: 'Jun', industry: 2390, topQuartile: 3800 },
    ],
    insights: [
      'Top-quartile fintechs are seeing 40% faster settlement times due to automated liquidity routing.',
      'Fraud detection has shifted from reactive to predictive, saving an estimated $2.4B globally in H1 2024.',
      'User retention in neo-banking remains a challenge, with a 15% drop-off after the first 90 days for average players.'
    ],
    pdfUrl: '#'
  },
  {
    id: 'retail-2024',
    slug: 'retail-benchmarks',
    sector: 'Retail',
    title: 'Retail Intelligence & Logistics 2024',
    description: 'Analyzing inventory turnover, last-mile delivery efficiency, and seasonal demand variance in modern e-commerce.',
    heroImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    kpis: [
      { label: 'Inventory Turnover', value: '8.4x', change: '+0.6x', trend: 'up' },
      { label: 'Delivery Time', value: '2.1 Days', change: '-0.4d', trend: 'down' },
      { label: 'Cart Abandonment', value: '68.4%', change: '+1.2%', trend: 'up' },
      { label: 'Return Rate', value: '14.2%', change: '-2.1%', trend: 'down' }
    ],
    chartData: [
      { name: 'Jan', industry: 2400, topQuartile: 3800 },
      { name: 'Feb', industry: 1398, topQuartile: 2800 },
      { name: 'Mar', industry: 9800, topQuartile: 12000 },
      { name: 'Apr', industry: 3908, topQuartile: 5600 },
      { name: 'May', industry: 4800, topQuartile: 6200 },
      { name: 'Jun', industry: 3800, topQuartile: 4900 },
    ],
    insights: [
      'Omnichannel strategies are yielding 3x higher customer lifetime value compared to single-channel retailers.',
      'Last-mile costs represent 53% of total shipping expenses, driving a surge in localized micro-fulfillment centers.',
      'Personalization at checkout reduces cart abandonment by up to 12% in the apparel sector.'
    ],
    pdfUrl: '#'
  },
  {
    id: 'saas-2024',
    slug: 'saas-benchmarks',
    sector: 'SaaS',
    title: 'State of Recurring Revenue 2024',
    description: 'Critical benchmarks for NRR, CAC Payback, and Gross Margin for high-growth SaaS organizations.',
    heroImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    kpis: [
      { label: 'Net Revenue Retention', value: '114%', change: '+4%', trend: 'up' },
      { label: 'CAC Payback', value: '14 Mo.', change: '-2m', trend: 'down' },
      { label: 'Gross Margin', value: '78%', change: '+1%', trend: 'up' },
      { label: 'LTV/CAC', value: '4.2x', change: '+0.3x', trend: 'up' }
    ],
    chartData: [
      { name: 'Jan', industry: 3200, topQuartile: 4800 },
      { name: 'Feb', industry: 3400, topQuartile: 5100 },
      { name: 'Mar', industry: 3300, topQuartile: 4900 },
      { name: 'Apr', industry: 3600, topQuartile: 5400 },
      { name: 'May', industry: 3900, topQuartile: 5900 },
      { name: 'Jun', industry: 4100, topQuartile: 6200 },
    ],
    insights: [
      'Product-led growth (PLG) continues to outperform sales-led motions in user expansion by 22%.',
      'The average churn rate for SMB-focused SaaS has increased to 4.2% due to market consolidation.',
      'AI integration is now the #1 driver for expansion revenue in the DevOps and Data verticals.'
    ],
    pdfUrl: '#'
  }
];
