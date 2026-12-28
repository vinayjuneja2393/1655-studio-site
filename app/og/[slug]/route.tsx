import { POSTS } from "../../blog-data";
import { GUIDES } from "../../guides-data";
import { INDUSTRIES } from "../../industries-data";
import { LABS } from "../../links";
import { ogCard } from "../../og-card";
import { SERVICES } from "../../services-data";
import { SITE_TOOLS, TOOLS_PAGE } from "../../tools-data";

// One share card per post, guide, service, industry and lab, at a plain address the schema can point to as well.
const INDUSTRY_CARDS = INDUSTRIES.map((x) => ({ ...x, slug: x.path.slice(1) }));

export function generateStaticParams() {
  return [...POSTS, ...GUIDES, ...SERVICES, ...INDUSTRY_CARDS, ...LABS, ...SITE_TOOLS, { slug: "tools" }].map(({ slug }) => ({ slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (post) return ogCard({ white: post.cover[0], pink: post.cover[1], label: post.title });

  const service = SERVICES.find((sv) => sv.slug === slug);
  if (service) {
    const lines = service.headline;
    return ogCard({ white: lines.slice(0, -1).join(" "), pink: lines[lines.length - 1], label: service.topic });
  }
  const industry = INDUSTRY_CARDS.find((x) => x.slug === slug);
  if (industry) return ogCard({ white: industry.headline[0], pink: industry.headline[1], label: industry.topic });

  const guide = GUIDES.find((g) => g.slug === slug);
  if (guide) return ogCard({ white: guide.cover[0], pink: guide.cover[1], label: "Free migration guide" });

  const tool = SITE_TOOLS.find((x) => x.slug === slug);
  if (tool) return ogCard({ white: tool.headline[0], pink: tool.headline[1], label: `${tool.name} · Free, no email` });
  if (slug === "tools") return ogCard({ white: TOOLS_PAGE.headline[0], pink: TOOLS_PAGE.headline[1], label: TOOLS_PAGE.topic });

  const lab = LABS.find((l) => l.slug === slug);
  if (lab) return ogCard({ white: `${lab.name}.`, pink: "Free in your browser.", label: `1655 AI Labs · Lab-${lab.num}` });

  return new Response("Not found", { status: 404 });
}
