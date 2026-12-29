import Link from "next/link";
import { ArrowLeft, Wrench } from "lucide-react";
import { CATALOG, COMPANY } from "@/lib/catalog";

export default function NotFound() {
  return (
    <section className="container-x py-20 lg:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-brand-soft text-brand">
          <Wrench className="size-8" />
        </span>
        <p className="tnum mt-6 font-display text-6xl font-bold text-brand">404</p>
        <h1 className="mt-3 font-display text-2xl font-bold text-ink">Такой страницы нет</h1>
        <p className="mt-3 text-muted">
          Возможно, ссылка устарела или в адресе опечатка. Начните с главной или выберите вид техники.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft className="size-4" />
            На главную
          </Link>
          <a href={COMPANY.phoneHref} className="btn btn-secondary">
            Позвонить: {COMPANY.phone}
          </a>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {CATALOG.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="chip transition hover:border-brand hover:text-brand-dark">
              {service.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
