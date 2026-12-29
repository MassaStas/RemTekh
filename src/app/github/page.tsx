import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  FolderDown,
  GitBranch,
  MousePointerClick,
  Upload,
} from "lucide-react";
import { DownloadZipButton } from "@/components/DownloadZipButton";

export const metadata: Metadata = {
  title: "Как залить проект на GitHub без терминала",
  description:
    "Пошаговая инструкция для мышки: скачать готовый ZIP архива проекта и загрузить его на github.com перетаскиванием файлов.",
};

const STEPS = [
  {
    icon: FolderDown,
    title: "Скачайте и распакуйте ZIP",
    text: "Нажмите большую кнопку выше — скачается архив remtekh-github.zip (≈1,9 МБ, 76 файлов). Распакуйте его: внутри будет папка remtekh со всем проектом. node_modules и файл .env уже исключены.",
  },
  {
    icon: GitBranch,
    title: "Создайте пустой репозиторий на GitHub",
    text: "Откройте github.com/new (войдите в аккаунт), введите имя remtekh, выберите Public или Private и НЕ ставьте галочки «Add README / .gitignore / license». Нажмите Create repository.",
  },
  {
    icon: Upload,
    title: "Откройте загрузку файлов",
    text: "На странице нового репозитория нажмите ссылку «uploading an existing file» или кнопку Add file → Upload files.",
  },
  {
    icon: MousePointerClick,
    title: "Перетащите файлы мышкой",
    text: "Откройте распакованную папку remtekh, выделите всё внутри (Ctrl+A / Cmd+A) и перетащите в окно браузера. Папки src/, public/ и файлы .gitignore, .env.example сохранятся. На macOS в окне Finder нажмите Cmd+Shift+. чтобы показать точечные файлы.",
  },
  {
    icon: CheckCircle2,
    title: "Нажмите Commit changes",
    text: "Внизу страницы задайте сообщение «Первый коммит» и нажмите зелёную кнопку Commit changes. Готово — проект на GitHub, терминала не потребовалось.",
  },
];

export default function GithubGuidePage() {
  return (
    <div className="container-x py-12 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">Инструкция без терминала</p>
        <h1 className="mt-3 font-display text-[clamp(1.8rem,4vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-ink">
          Как залить проект на GitHub мышкой
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Никаких команд и терминала: скачайте готовый архив и перетащите файлы
          на сайт GitHub. Это займёт около пяти минут.
        </p>

        <div className="card mt-8 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <div className="font-display text-lg font-bold text-ink">
              Архив уже собран и проверен
            </div>
            <p className="mt-1 text-sm text-muted">
              76 нужных файлов · структура папок сохранена · секреты и
              node_modules исключены
            </p>
          </div>
          <DownloadZipButton />
        </div>

        <ol className="mt-10 space-y-4">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="card flex gap-4 p-5 sm:p-6">
                <div className="flex flex-col items-center">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-5" />
                  </span>
                  <span className="tnum mt-2 font-display text-xs font-bold text-line-2">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-[16px] font-semibold text-ink">
                    {step.title}
                  </h2>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">
                    {step.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="card p-6">
            <h2 className="font-display text-base font-bold text-ink">
              Дальше — обновления без терминала
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Поставьте <a className="font-semibold text-brand-dark underline-offset-2 hover:underline" href="https://desktop.github.com" target="_blank" rel="noreferrer">GitHub Desktop</a>:
              File → Add local repository → выберите распакованную папку remtekh
              (при предложении create repository подтвердите) → Publish repository.
              Потом любые правки заливаются кнопками Commit и Push.
            </p>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-base font-bold text-ink">
              Ещё проще, если есть кнопка GitHub в платформе
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Если в интерфейсе этой среды есть пункт <strong>GitHub / Export /
              Publish</strong> — можно нажать его и разрешить доступ; платформа
              сама создаст репозиторий и зальёт код. Архив с этой страницы —
              универсальный запасной вариант для любого компьютера.
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-card bg-navy p-6 text-white sm:p-8">
          <h2 className="font-display text-lg font-bold">Что после загрузки?</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75">
            Репозиторий можно подключить к Vercel или Render (Import from GitHub),
            а базу данных взять бесплатную Aiven — пошагово в{" "}
            <Link href="/" className="font-semibold text-[#ff9a6b] hover:underline">
              README в репозитории
            </Link>{" "}
            и в файле{" "}
            <span className="font-semibold text-white">GITHUB.md</span> внутри архива.
            Для запуска всего сайта с базой на своём сервере нужен только Docker:
            <span className="tnum mt-2 block rounded-lg bg-white/10 px-3 py-2 text-[13px]">
              docker compose up -d --build
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
