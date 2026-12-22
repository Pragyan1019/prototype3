export type Film = { name: string; label: string };

/*
 * SAMPLE RESULTS. The client names and figures in `proof` are made up to fill the design.
 * Replace all four with real, approved results before this site goes public.
 */
export const services = [
  {
    tag: 'Agents',
    title: 'Agents that run',
    accent: 'your busiest queues',
    body: 'LLM apps and agents on your own data. Tested before every release, monitored in production, with a person approving the big calls.',
    proof: { client: 'Tessavine Outfitters', result: 'cut first-response time from 9 hours to 4 minutes with a support agent on their helpdesk.' },
    cta: 'Start a project',
    more: { label: 'See results', href: '#work' },
    film: { name: 'service-agents', label: 'A support robot stamps a check on each message as a queue rolls past, while a person watches' },
  },
  {
    tag: 'Apps',
    title: 'Apps your customers',
    accent: 'open every day',
    body: 'Customer apps and internal tools for web, iOS and Android. One team designs, builds and keeps them running.',
    proof: { client: 'Marrowick Foods', result: 'moved 1,200 orders a day off phone and email into their own app.' },
    cta: 'Start a build',
    more: { label: 'See the work', href: '#work' },
    film: { name: 'service-apps', label: 'A phone app builds itself from blocks, then a customer taps the button and celebrates' },
  },
  {
    tag: 'Data',
    title: 'Every number',
    accent: 'in one warehouse',
    body: 'Every source in one governed warehouse on AWS, Azure or GCP. Dashboards refresh before anyone logs in.',
    proof: { client: 'Quillbrook Partners', result: 'replaced 47 spreadsheets with one dashboard their finance team signs off on.' },
    cta: 'Start a project',
    more: { label: 'See Data2Insights', href: '#product' },
    film: { name: 'service-data', label: 'Files and records drop into one warehouse, and a bar chart beside it grows' },
  },
  {
    tag: 'Engineers',
    title: 'Our engineers,',
    accent: 'inside your team',
    body: 'How we deliver all of it. Our engineers join your standups, your repo and your cloud, and ship from the first week.',
    proof: { client: 'Dunmarrow Freight', result: 'had a pipeline live in staging 8 days after kickoff.' },
    cta: 'Deploy a team',
    more: { label: 'How we work', href: '#work' },
    film: { name: 'service-engineers', label: 'An engineer moves finished work across the team board while two teammates follow along' },
  },
];

// Point these at the real pages once they exist.
export const allCases = '#work';

export const cases = [
  {
    client: 'E-commerce marketplace',
    stat: '$5M+',
    statLabel: 'added revenue a year',
    title: 'Real-time recommendations that added $5M+ a year',
    body: 'An ML engine on AWS matches every shopper to the right product while they browse.',
    href: '#work',
    film: { name: 'case-shop', label: 'A shop stand turns and offers a shopper the right product each time, while coins stack up' },
  },
  {
    client: 'U.S. security business',
    stat: '15%',
    statLabel: 'lower costs, every month',
    title: 'A modern security platform, 15% cheaper to run',
    body: 'Analytics and machine learning cut what it costs to run operations, month after month.',
    href: '#work',
    film: { name: 'case-security', label: 'Threats bounce off a shield while a robot guard watches and the cost bars step down' },
  },
  {
    client: 'Real estate group',
    stat: '1',
    statLabel: 'governed source of truth',
    title: 'Leases, rent and accounting, finally in one place',
    body: 'Every property record now sits on one governed platform, ready for reporting and AI.',
    href: '#work',
    film: { name: 'case-real-estate', label: 'Papers fly out of two buildings and file themselves in one cabinet' },
  },
];

export const productUrl = 'https://www.datatoinsights.ai/';

/** The product demo. The panel itself is labelled "Sample data". `best` is the bar the answer talks about. */
export const questions = [
  {
    ask: 'Which region grew fastest last quarter?',
    bars: [['North', 8], ['South', 14], ['East', 11], ['West', 23]] as [string, number][],
    unit: '%',
    best: 3,
    answer: 'West, up 23%',
    note: 'More than double the North.',
    tables: ['orders', 'regions'],
  },
  {
    ask: 'Which product runs out of stock first?',
    bars: [['Kettle', 31], ['Lamp', 18], ['Tote', 12], ['Blue mug', 6]] as [string, number][],
    unit: ' d',
    best: 3,
    answer: 'Blue mug, in 6 days',
    note: 'Reorder by Thursday to stay in stock.',
    tables: ['inventory', 'sales_daily'],
  },
  {
    ask: 'Are weekly sales going up or down?',
    bars: [['W1', 42], ['W2', 37], ['W3', 44], ['W4', 51], ['W5', 58], ['W6', 66]] as [string, number][],
    unit: 'k',
    best: 5,
    answer: 'Up four weeks in a row',
    note: 'Week 6 is the best of the quarter.',
    tables: ['orders', 'calendar'],
  },
];

export const quotes = [
  {
    text: 'Responsible, creative and always on time. The team delivered exactly what our data platform needed.',
    name: 'Dmitry Braverman',
    role: 'Cloud Data Architect',
    company: 'UC Office of the President',
  },
  {
    text: 'Quick to solve problems, easy to work with, and the code is efficient. A genuine engineering partner.',
    name: 'Tom Tait',
    role: 'Cloud Security Specialist',
    company: 'Bay Alarm Company',
  },
  {
    text: 'Their predictive analytics boosted our sales by 30% and measurably improved customer satisfaction.',
    name: 'Roshan Dhakal',
    role: 'IT / Ecommerce Manager',
    company: 'Fixez',
  },
  {
    text: 'They migrated our database from on-prem to AWS smoothly, with zero drama.',
    name: 'Jose Dahlson',
    role: 'Cloud DevOps Engineer',
    company: 'Autodesk',
  },
  {
    text: 'Solid data architecture and data management, delivered with care.',
    name: 'Cheryl Mitchell',
    role: 'Business Process Manager',
    company: 'Trinchero Family Estates',
  },
];

export const footer = {
  company: [
    { label: 'About us', href: '#' },
    { label: 'How we work', href: '#what' },
    { label: 'Contact us', href: '#contact' },
  ],
  resources: [
    { label: 'Case studies', href: '#work' },
    { label: 'Blogs', href: '#' },
    { label: 'Data2Insights', href: productUrl },
  ],
  services: ['AI agents', 'Web and mobile apps', 'Data platforms and BI', 'Cloud and modernization', 'Forward deployed engineering'],
  industries: ['E-Commerce', 'Retail', 'Fintech & Banking', 'Security', 'Manufacturing', 'Construction', 'Energy', 'Edtech'],
  offices: ['San Francisco, USA', 'Kathmandu, Nepal', 'Sydney, Australia', 'Medellín, Colombia'],
  partners: ['AWS', 'Microsoft', 'NVIDIA'],
};
