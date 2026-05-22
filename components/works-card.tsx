import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/lib/works-data";

export default function WorksCard({ work }: { work: Work }) {
  return (
    <Link
      href={`/works/${work.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#ededed] bg-white shadow-[0px_4px_16px_-1px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_12px_32px_-4px_rgba(0,0,0,0.12)]"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-violet-50 to-pink-50">
        <Image
          src={work.thumbnail}
          alt={work.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Text */}
      <div className="flex flex-col gap-1.5 p-5">
        <h3 className="text-base font-semibold text-[#2d2a35] transition-colors group-hover:text-violet-600">
          {work.title}
        </h3>
        <p className="text-sm leading-relaxed text-[#6b6478]">{work.summary}</p>
      </div>
    </Link>
  );
}
