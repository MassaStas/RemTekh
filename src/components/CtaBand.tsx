import Link from "next/link";
import { Phone } from "lucide-react";
import { COMPANY } from "@/lib/catalog";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-y border-white/20 bg-gradient-to-r from-brand-dark/85 via-brand/80 to-brand-dark/85 text-white backdrop-blur-2xl">
      <div aria-hidden="true" className="pointer-events-none absolute -top-20 left-1/4 size-80 rounded-full bg-white/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.10] [background-image:repeating-linear-gradient(135deg,white_0,white_1px,transparent_1px,transparent_16px)]" />
      <div className="container-x relative flex flex-col items-start gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.6rem,3.2vw,2.4rem)] font-bold leading-[1.12] tracking-tight">
            Техника сломалась? Починим сегодня.
          </h2>
          <p className="mt-3 text-lg text-white/85">
            Оставьте заявку — диспетчер перезвонит в течение 5 минут и назовёт предварительную стоимость.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/contacts#booking"
            className="btn btn-lg glass-strong text-brand-dark hover:bg-white"
          >
            Вызвать мастера
          </Link>
          <a
            href={COMPANY.phoneHref}
            className="btn btn-lg border border-white/40 text-white hover:bg-white/10"
          >
            <Phone className="size-4" />
            {COMPANY.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
