import Image from "next/image";
import HeroLightSpot from "@/components/hero-light-spot";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import WorksCard from "@/components/works-card";
import { works } from "@/lib/works-data";
import ContactForm from "@/components/contact-form";

export default function Home() {
  return (
    <>
      {/* ── Top navigation ── */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/20 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
          <span className="bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-sm font-semibold text-transparent">
            이재현
          </span>
          <ul className="flex gap-6 text-sm font-medium text-zinc-500">
            <li>
              <a href="#about" className="transition-colors hover:text-violet-600">
                About
              </a>
            </li>
            <li>
              <a href="#works" className="transition-colors hover:text-violet-600">
                Works
              </a>
            </li>
            <li>
              <a href="#career" className="transition-colors hover:text-violet-600">
                경력
              </a>
            </li>
            <li>
              <a href="#contact" className="transition-colors hover:text-violet-600">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* ── Hero section ── */}
      <section id="hero" className="relative flex min-h-screen items-center">
        <Image
          src="/hero-bg-mesh.png"
          alt=""
          fill
          className="object-cover"
          priority
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-white/50 shadow-none" />
        <HeroLightSpot />

        <div className="relative z-10 mx-auto w-full max-w-4xl px-6 py-32">
          <div className="flex items-end justify-between gap-8">

            {/* Left: text content */}
            <div className="flex flex-col gap-6">

              {/* Name */}
              <BlurFade delay={0} direction="up" duration={0.5}>
                <h1 className="bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-7xl font-extrabold leading-none tracking-tight text-transparent font-[family-name:var(--font-roboto)]">
                  이재현
                </h1>
              </BlurFade>

              {/* Title */}
              <BlurFade delay={0.1} direction="up" duration={0.5}>
                <h2 className="text-xl font-medium text-black">
                  삼성전자 모션 인터랙션 디자이너
                </h2>
              </BlurFade>

              {/* Bio */}
              <BlurFade delay={0.2} direction="up" duration={0.5}>
                <p className="max-w-sm text-base leading-relaxed text-[#6b6478]">
                  3년차 모션 디자이너 회사 열심히 다니는 중
                </p>
              </BlurFade>

              {/* CTA */}
              <BlurFade delay={0.3} direction="up" duration={0.5}>
                <div>
                  <a
                    href="#about"
                    className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
                  >
                    더 알아보기
                    <BorderBeam
                      size={80}
                      duration={5}
                      colorFrom="#fff"
                      colorTo="rgba(255,255,255,0)"
                      borderWidth={1.5}
                    />
                  </a>
                </div>
              </BlurFade>
            </div>

            {/* Right: character */}
            <BlurFade delay={0.2} direction="up" duration={0.6} className="hidden shrink-0 md:block">
              <Image
                src="/avatar-chibi-v2.png"
                alt="이재현 프로필 캐릭터"
                width={340}
                height={340}
                className="object-contain drop-shadow-xl"
                priority
              />
            </BlurFade>

          </div>
        </div>
      </section>

      {/* ── About section ── */}
      <section id="about" className="scroll-mt-16 bg-background py-28">
        <div className="mx-auto max-w-4xl px-6">
          <BlurFade delay={0} direction="up" duration={0.5} inView>
            <h2 className="mb-8 text-xs font-semibold uppercase tracking-widest text-violet-400">
              About
            </h2>
          </BlurFade>
          <BlurFade delay={0.1} direction="up" duration={0.5} inView>
            <p className="text-base leading-loose text-[#6b6478]">
              3년차 모션 디자이너 회사 열심히 다니는 중
            </p>
          </BlurFade>
        </div>
      </section>

      {/* ── Works section ── */}
      <section id="works" className="scroll-mt-16 bg-background py-28">
        <div className="mx-auto max-w-4xl px-6">
          <BlurFade delay={0} direction="up" duration={0.5} inView>
            <h2 className="mb-8 text-xs font-semibold uppercase tracking-widest text-violet-400">
              Works
            </h2>
          </BlurFade>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((work, i) => (
              <BlurFade key={work.slug} delay={i * 0.1} direction="up" duration={0.5} inView>
                <WorksCard work={work} />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── Career section ── */}
      <section id="career" className="scroll-mt-16 bg-background pb-28">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-xs font-semibold uppercase tracking-widest text-violet-400">
            경력
          </h2>

          <ol className="flex flex-col gap-5">

            <li className="flex gap-8 rounded-2xl border border-[#ededed] bg-white p-7 shadow-[0px_10px_30px_-1px_rgba(0,0,0,0.1)]">
              <time
                dateTime="2026"
                className="w-12 shrink-0 pt-0.5 text-sm font-semibold text-violet-500"
              >
                2026
              </time>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-base font-semibold text-[#2d2a35]">
                  OneUI 10 + 모션 디자인
                </h3>
                <p className="text-sm text-[#6b6478]">삼성전자</p>
              </div>
            </li>

            <li className="flex gap-8 rounded-2xl border border-[#ededed] bg-white p-7 shadow-[0px_10px_30px_-1px_rgba(0,0,0,0.1)]">
              <time
                dateTime="2025"
                className="w-12 shrink-0 pt-0.5 text-sm font-semibold text-violet-500"
              >
                2025
              </time>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-base font-semibold text-[#2d2a35]">
                  삼성헬스 모션 디자인
                </h3>
                <p className="text-sm text-[#6b6478]">삼성전자</p>
              </div>
            </li>

          </ol>
        </div>
      </section>

      {/* ── Contact section ── */}
      <section id="contact" className="scroll-mt-16 bg-background py-28">
        <div className="mx-auto max-w-4xl px-6">

          {/* Header */}
          <BlurFade delay={0} direction="up" duration={0.5} inView>
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-widest text-violet-400">
              Contact
            </h2>
          </BlurFade>
          <BlurFade delay={0.07} direction="up" duration={0.5} inView>
            <p className="mb-10 text-2xl font-bold text-[#2d2a35]">
              함께 일하기
            </p>
          </BlurFade>
          <BlurFade delay={0.12} direction="up" duration={0.5} inView>
            <p className="mb-10 max-w-sm text-sm leading-relaxed text-[#6b6478]">
              프로젝트 문의·강의 협업, 편하게 보내주세요.
            </p>
          </BlurFade>

          {/* Form card */}
          <BlurFade delay={0.18} direction="up" duration={0.5} inView>
            <div className="rounded-2xl border border-[#ededed] bg-white p-8 shadow-[0px_10px_30px_-1px_rgba(0,0,0,0.07)]">
              <ContactForm />
            </div>
          </BlurFade>

        </div>
      </section>

      {/* ── Footer / Contact ── */}
      <footer className="border-t border-zinc-100 bg-background py-12">
        <div className="mx-auto max-w-4xl px-6">
          <address className="not-italic">
            <ul className="flex flex-col gap-2 text-sm text-[#6b6478]">
              <li>
                <a
                  href="mailto:ok4704@gmail.com"
                  className="transition-colors hover:text-violet-600"
                >
                  ok4704@gmail.com
                </a>
              </li>
              <li>010-4745-7393</li>
            </ul>
          </address>
        </div>
      </footer>
    </>
  );
}
