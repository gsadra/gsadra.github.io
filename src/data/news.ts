export interface NewsItem {
  /** ISO month, e.g. "2026-11". Month precision avoids inventing exact days. */
  date: string;
  text: string;
  href?: string;
}

/**
 * Genuine updates only. Add newest entries at the top.
 */
export const news: NewsItem[] = [
  {
    date: '2026-12',
    text: 'New blog post: Life as a 007 Agent — my first game review of 007 First Light, with a final score of 7.3/10.',
    href: '/blog/life-as-an-007-agent/',
  },
  {
    date: '2026-12',
    text: 'New blog post: Hands-On Machine Learning: From Data to Decisions — a look at Géron’s book and its use for engineering problems.',
    href: '/blog/hands-on-ml-book/',
  },
  {
    date: '2026-12',
    text: 'New blog post: The Other Ladder: Leadership Beyond Management — Will Larson’s Staff Engineer and what engineering students can take from it.',
    href: '/blog/staff-engineer/',
  },
  {
    date: '2026-12',
    text: 'New blog post: No Facts Inside: Testing an Idea Before Building — how Customer Development tests a business idea.',
    href: '/blog/startup-owners-manual/',
  },
  {
    date: '2026-12',
    text: 'New blog post: The Examined Engineer: Hamming on Learning to Learn — learning to learn, systems thinking, and the limits of metrics.',
    href: '/blog/the-art-of-doing-science/',
  },
  {
    date: '2026-12',
    text: 'New blog post: Introducing this site — what is on it, how it is built, and what I publish here.',
    href: '/blog/introducing-this-site/',
  },
];
