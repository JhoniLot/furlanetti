import Link from "next/link";
import { readDb } from "@/lib/store";
import { PublicForms } from "@/components/PublicForms";

export default function HomePage() {
  const { homeConfig } = readDb();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="font-semibold tracking-tight text-white">
              Rafael Furlanetti
            </span>
          </div>
          <nav className="flex items-center gap-3 text-sm">
            <Link
              href="/rafael"
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              Visão Rafael (Mobile)
            </Link>
            <Link
              href="/hub"
              className="rounded-lg bg-slate-800 px-3.5 py-1.5 font-medium text-white transition hover:bg-slate-700"
            >
              Acessar Hub Privado
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-6 py-14">
        <section className="mx-auto max-w-3xl space-y-6 text-center">
          <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
            {homeConfig.badge}
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {homeConfig.headline}
          </h1>
          <p className="text-base text-slate-400 sm:text-lg">
            {homeConfig.subheadline}
          </p>
          <div className="pt-2">
            <a
              href={homeConfig.ctaHref}
              className="inline-flex items-center rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              {homeConfig.ctaLabel}
            </a>
          </div>
        </section>

        {homeConfig.videoUrl && (
          <section className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
            <div className="aspect-video w-full">
              <iframe
                src={homeConfig.videoUrl}
                title="Vídeo de apresentação"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </section>
        )}

        <PublicForms />
      </main>
    </div>
  );
}
