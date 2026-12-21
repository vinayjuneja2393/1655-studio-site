import { POSTS } from "../../blog-data";
import { COACH_PAGE } from "../../coach-page-data";
import { LABS } from "../../links";
import { ogCard } from "../../og-card";
import { SERVICES } from "../../services-data";

// One share card per post, service and lab, at a plain address the schema can point to as well.
const COACH_SLUG = COACH_PAGE.path.slice(1);

export function generateStaticParams() {
  return [...POSTS, ...SERVICES, ...LABS, { slug: COACH_SLUG }].map(({ slug }) => ({ slug }));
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
  if (slug === COACH_SLUG) return ogCard({ white: COACH_PAGE.headline[0], pink: COACH_PAGE.headline[1], label: COACH_PAGE.topic });

  const lab = LABS.find((l) => l.slug === slug);
  if (lab) return ogCard({ white: `${lab.name}.`, pink: "Free in your browser.", label: `1655 AI Labs · Lab-${lab.num}` });

  return new Response("Not found", { status: 404 });
}
