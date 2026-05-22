import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { works } from "@/lib/works-data";
import { BlurFade } from "@/components/ui/blur-fade";

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) return {};
  return { title: `${work.title} — 이재현` };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);

  if (!work) notFound();

  return (
    <main className="min-h-screen bg-background">
      {/* ── Top bar ── */}
      <nav className="sticky top-0 z-50 border-b border-white/20 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-4xl items-center px-6">
          <Link
            href="/#works"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-violet-600"
          >
            <ArrowLeft className="h-4 w-4" />
            모든 작업물 보기
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-4xl px-6 py-16">

        {/* Title */}
        <BlurFade delay={0} direction="up" duration={0.5}>
          <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-[#2d2a35]">
            {work.title}
          </h1>
          <p className="mb-10 text-base text-[#6b6478]">{work.summary}</p>
        </BlurFade>

        {/* Hero image */}
        <BlurFade delay={0.1} direction="up" duration={0.55}>
          <div className="relative mb-12 aspect-video w-full overflow-hidden rounded-2xl bg-gradient-to-br from-violet-50 to-pink-50 shadow-[0px_16px_48px_-8px_rgba(0,0,0,0.12)]">
            <Image
              src={work.image}
              alt={work.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>
        </BlurFade>

        {/* Description */}
        <BlurFade delay={0.2} direction="up" duration={0.5}>
          <p className="mb-10 max-w-2xl text-base leading-loose text-[#6b6478]">
            {work.description}
          </p>
        </BlurFade>

        {/* External links */}
        {work.links.length > 0 && (
          <BlurFade delay={0.3} direction="up" duration={0.5}>
            <div className="flex flex-wrap gap-3">
              {work.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-5 py-2.5 text-sm font-medium text-violet-600 shadow-sm transition-all hover:border-violet-400 hover:shadow-md"
                >
                  {link.label}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </BlurFade>
        )}
      </div>
    </main>
  );
}
