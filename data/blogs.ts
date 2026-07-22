export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readingTime: string;
  paragraphs: string[];
  takeaways: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "building-a-consistent-skincare-routine",
    category: "Skin health",
    title: "Building a consistent skincare routine",
    excerpt:
      "A practical framework for keeping daily skincare focused, repeatable, and easy to discuss with a healthcare professional.",
    readingTime: "4 min read",
    paragraphs: [
      "Consistency is often more useful than complexity. A routine that is simple enough to follow every day makes it easier to understand how the skin responds over time.",
      "Start with the essentials: appropriate cleansing, moisturising, and sun protection. Additional products should have a clear purpose and be introduced thoughtfully, especially when the skin is sensitive or already under treatment.",
      "When a concern persists, changes quickly, or causes discomfort, professional guidance matters. A dermatologist or qualified healthcare professional can help distinguish routine care from a condition that needs assessment.",
    ],
    takeaways: [
      "Keep the routine simple enough to repeat consistently.",
      "Introduce purposeful changes one at a time.",
      "Seek professional guidance for persistent or changing concerns.",
    ],
  },
  {
    slug: "what-quality-led-product-development-means",
    category: "Quality",
    title: "What quality-led product development means",
    excerpt:
      "Why clear specifications, controlled processes, and reliable documentation matter across a healthcare product portfolio.",
    readingTime: "5 min read",
    paragraphs: [
      "Quality-led development begins before a product reaches production. It depends on clear requirements, suitable ingredients, defined checks, and documentation that connects each stage of the process.",
      "Controlled manufacturing helps teams evaluate consistency across batches. Packaging, storage, and distribution also form part of the quality picture because product integrity depends on the full journey, not one isolated step.",
      "For healthcare partners, transparent product information and responsive support are equally important. They help professionals and distributors make informed decisions about fit, handling, and availability.",
    ],
    takeaways: [
      "Quality starts with defined requirements and traceable decisions.",
      "Manufacturing, packaging, storage, and distribution work as one system.",
      "Clear information supports better professional and business decisions.",
    ],
  },
  {
    slug: "choosing-a-pharmaceutical-distribution-partner",
    category: "Partnerships",
    title: "Choosing a pharmaceutical distribution partner",
    excerpt:
      "The operational questions that help build a dependable, long-term healthcare distribution relationship.",
    readingTime: "4 min read",
    paragraphs: [
      "A strong distribution relationship is built on more than product availability. Partners need reliable communication, clear territory expectations, practical commercial support, and confidence in how enquiries are handled.",
      "Before beginning, both sides should align on the intended market, product mix, order process, service expectations, and the information required for responsible promotion. Clear ownership reduces delays once the relationship is active.",
      "Long-term partnerships improve through regular feedback. Market observations, availability questions, and product information requests should move through a dependable channel so both teams can respond quickly and accurately.",
    ],
    takeaways: [
      "Align on territory, portfolio, and service expectations early.",
      "Use clear channels for product and availability questions.",
      "Treat market feedback as an ongoing operational input.",
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
