import { Link } from "react-router-dom";
import { ArrowRight, Flower2 } from "lucide-react";
import Aurora from "../components/Aurora";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";
import { getIcon } from "../lib/icons";

export default function Projects() {
  return (
    <>
      {/* Page header */}
      <section className="relative overflow-hidden pt-36 pb-10 sm:pt-44">
        <Aurora />
        <div className="container-x text-center">
          <Reveal>
            <span className="chip"><Flower2 className="h-3.5 w-3.5" /> Trang Dự án</span>
            <h1 className="mt-5 font-display text-5xl leading-tight tracking-wide text-ink sm:text-6xl">
              Hành trình <span className="gradient-text">6 dự án</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-ink-soft">
              Theo dòng thời gian — mỗi dự án trình bày đầy đủ mục tiêu, yêu cầu, minh chứng đã nộp
              và phần trích nguồn AI minh bạch.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="pb-16">
        <div className="container-x">
          <div className="relative mx-auto max-w-2xl">
            {/* đường dọc */}
            <div className="absolute bottom-6 left-[1.45rem] top-6 w-px bg-brand-200" />
            <div className="space-y-6">
              {projects.map((p, i) => {
                const Icon = getIcon(p.icon);
                return (
                  <Reveal key={p.id} delay={(i % 3) * 0.06}>
                    <Link to={`/du-an/${p.slug}`} className="group relative flex gap-5">
                      {/* node */}
                      <span
                        className={`relative z-10 grid h-12 w-12 flex-none place-items-center rounded-full border-2 bg-cream font-display text-lg transition-colors group-hover:text-white ${
                          i % 2 === 0
                            ? "border-brand-200 text-brand-600 group-hover:border-brand-500 group-hover:bg-brand-500"
                            : "border-peach-200 text-peach-500 group-hover:border-peach-400 group-hover:bg-peach-400"
                        }`}
                      >
                        {String(p.id).padStart(2, "0")}
                      </span>
                      {/* card */}
                      <div className="card-surface flex-1 p-5 transition-all group-hover:-translate-y-0.5 group-hover:shadow-glow">
                        <div className="flex items-center gap-2 text-brand-500">
                          <Icon className="h-4 w-4" />
                          <span className="text-[10px] uppercase tracking-[0.18em]">{p.task}</span>
                        </div>
                        <div className="mt-1.5 flex items-start justify-between gap-3">
                          <h3 className="font-display text-xl tracking-wide text-ink sm:text-2xl">{p.title}</h3>
                          <ArrowRight className="mt-1 h-5 w-5 flex-none text-brand-300 transition-all group-hover:translate-x-1 group-hover:text-brand-600" />
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.short}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {p.tools.slice(0, 3).map((t) => (
                            <span key={t} className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] text-brand-700">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
