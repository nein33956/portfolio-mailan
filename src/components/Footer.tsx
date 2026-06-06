import { Link } from "react-router-dom";
import { Flower2 } from "lucide-react";
import { SITE } from "../data/projects";

const links = [
  { to: "/", label: "Giới thiệu" },
  { to: "/du-an", label: "Dự án" },
  { to: "/tong-ket", label: "Tổng kết" },
];

export default function Footer() {
  return (
    <footer className="mt-24">
      <div className="container-x py-16 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-100 text-brand-600">
          <Flower2 className="h-6 w-6" />
        </span>
        <h2 className="mt-5 font-display text-3xl tracking-wide text-ink sm:text-4xl">
          Cảm ơn đã <span className="gradient-text">ghé thăm</span>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
          Hy vọng bạn thấy hành trình AI và Công nghệ số của mình thật nhẹ nhàng. Hẹn gặp lại nhé!
        </p>

        <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="inline-block rounded-full border border-brand-200 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-700"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="rule mx-auto mt-9 w-20" />
        <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          © {SITE.year} {SITE.fullName} · {SITE.major}
        </p>
      </div>
    </footer>
  );
}
