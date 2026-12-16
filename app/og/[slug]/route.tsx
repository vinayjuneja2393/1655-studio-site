import { POSTS } from "../../blog-data";
import { ogCard } from "../../og-card";
import { SERVICES } from "../../services-data";

// One share card per post and per service, at a plain address the schema can point to as well.
export function generateStaticParams() {
  return [...POSTS, ...SERVICES].map(({ slug }) => ({ slug }));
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
  return new Response("Not found", { status: 404 });
}
