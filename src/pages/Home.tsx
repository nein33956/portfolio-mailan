import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Flower2, Target, Compass, Heart } from "lucide-react";
import Aurora from "../components/Aurora";
import Reveal from "../components/Reveal";
import { projects, SITE } from "../data/projects";
import { getIcon } from "../lib/icons";

const goals = [
  {
    icon: Target,
    title: "Mục tiêu học tập",
    body: "Nắm vững năng lực số nền tảng phục vụ học tập & nghiên cứu: quản lý tài liệu khoa học, tra cứu thông tin đáng tin cậy, sử dụng AI hiệu quả và có đạo đức.",
  },
  {
    icon: Compass,
    title: "Định hướng phát triển",
    body: "Trở thành người làm chuyên môn biết tận dụng công nghệ số: ứng dụng AI hỗ trợ học tập, đảm bảo an toàn dữ liệu và liêm chính học thuật.",
  },
];

const portfolioGoals = [
  "Thể hiện các kỹ năng số đã học qua 6 dự án thực hành cụ thể.",
  "Lưu trữ sản phẩm cá nhân có hệ thống, dễ truy cập & chia sẻ.",
  "Ghi lại quá trình tự học và sự tiến bộ về năng lực số.",
  "Phản ánh tư duy học thuật: minh bạch nguồn, dùng AI có trách nhiệm.",
];

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44">
        <Aurora />
        <div className="container-x text-center">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="chip"><Flower2 className="h-3.5 w-3.5" /> Portfolio cá nhân · Môn AI và Công nghệ số</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mx-auto mt-8 max-w-4xl font-display text-5xl leading-[1.12] tracking-wide text-ink sm:text-7xl"
          >
            Xin chào, mình là <br />
            <span className="gradient-text">{SITE.fullName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft"
          >
            Sinh viên <span className="text-brand-700">{SITE.major}</span>, yêu sự gọn gàng và rõ
            ràng. Đây là nơi mình lưu lại hành trình làm chủ{" "}
            <span className="text-brand-700">AI &amp; công nghệ số</span> — chỉn chu, từ tốn và có
            trách nhiệm.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.19 }}
            className="mt-9 flex flex-wrap justify-center gap-3"
          >
            <Link to="/du-an" className="btn-primary">Xem 6 dự án <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/tong-ket" className="btn-outline">Tổng kết hành trình</Link>
          </motion.div>
        </div>
      </section>

      {/* ===== GIỚI THIỆU — hồ sơ tròn mềm, căn giữa ===== */}
      <section className="py-12">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-brand-100 font-display text-4xl text-brand-600 shadow-soft">
                {initials(SITE.fullName)}
              </span>
              <h2 className="mt-6 font-display text-3xl tracking-wide text-ink sm:text-4xl">
                {SITE.fullName}
              </h2>
              <p className="mt-1 text-sm text-ink-muted">{SITE.major} · {SITE.school}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {SITE.hobbies.split(",").map((h) => (
                  <span key={h} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs text-ink-soft shadow-soft">
                    <Heart className="h-3 w-3 text-peach-400" /> {h.trim()}
                  </span>
                ))}
              </div>
              <p className="mt-7 leading-relaxed text-ink-soft">
                Mình là {SITE.fullName}, sinh viên {SITE.major}. Là người thích sự nhẹ nhàng và ngăn
                nắp, với mình môn AI và Công nghệ số là dịp để rèn một phong cách làm việc số: chỉn
                chu, từ tốn và có trách nhiệm.
              </p>
            </div>
          </Reveal>

          {/* 2 thẻ mục tiêu */}
          <div className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-2">
            {goals.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.1}>
                <div className="card-surface h-full p-7 text-center">
                  <span
                    className={`mx-auto grid h-12 w-12 place-items-center rounded-full ${
                      i === 0 ? "bg-brand-100 text-brand-600" : "bg-peach-100 text-peach-500"
                    }`}
                  >
                    <g.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl tracking-wide text-ink">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{g.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MỤC TIÊU PORTFOLIO ===== */}
      <section className="py-14">
        <div className="container-x">
          <Reveal>
            <SectionHead kicker="Vì sao mình làm" title="Mục tiêu Portfolio" />
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            {portfolioGoals.map((g, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-soft">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-brand-50 font-display text-base text-brand-600">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-sm leading-relaxed text-ink-soft">{g}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PREVIEW DỰ ÁN ===== */}
      <section className="py-14">
        <div className="container-x">
          <Reveal>
            <SectionHead kicker="6 năng lực · 6 dự án" title="Dự án nổi bật" />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => {
              const Icon = getIcon(p.icon);
              return (
                <Reveal key={p.id} delay={(i % 3) * 0.08}>
                  <Link
                    to={`/du-an/${p.slug}`}
                    className="card-surface group flex h-full flex-col p-6 transition-all hover:-translate-y-1.5 hover:shadow-glow"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="font-display text-3xl text-brand-200">{String(p.id).padStart(2, "0")}</span>
                    </div>
                    <span className="mt-5 text-[10px] uppercase tracking-[0.18em] text-brand-500">{p.task}</span>
                    <h3 className="mt-1 font-display text-xl tracking-wide text-ink">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{p.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 transition-all group-hover:gap-2.5">
                      Xem chi tiết <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Cam kết ===== */}
      <section className="py-16">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-2xl rounded-3xl bg-brand-50 p-8 text-center shadow-soft">
              <span className="kicker">Liêm chính học thuật</span>
              <p className="mx-auto mt-3 max-w-xl font-display text-xl leading-relaxed tracking-wide text-ink sm:text-2xl">
                “Học thật, làm thật — mình tự tay hoàn thành từng dự án, ghi rõ nguồn tham khảo và
                phần nào có AI hỗ trợ.”
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-brand-500">— {SITE.fullName}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function initials(name: string) {
  const parts = name.replace(/\[|\]/g, "").trim().split(/\s+/);
  if (parts.length < 2) return (parts[0]?.slice(0, 2) || "ML").toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="text-center">
      <span className="kicker">{kicker}</span>
      <h2 className="mt-2 font-display text-4xl tracking-wide text-ink sm:text-5xl">{title}</h2>
      <div className="rule mx-auto mt-4 w-20" />
    </div>
  );
}
