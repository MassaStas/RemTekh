"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";

export function DownloadZipButton({ className }: { className?: string }) {
  const [href, setHref] = useState("/downloads/remtekh-github.zip");

  useEffect(() => {
    // Сохраняем query текущего адреса (например, токен доступа прокси превью).
    setHref(`/downloads/remtekh-github.zip${window.location.search}`);
  }, []);

  return (
    <a
      href={href}
      download="remtekh-github.zip"
      className={className ?? "btn btn-primary btn-lg"}
    >
      <Download className="size-5" />
      Скачать ZIP для GitHub
    </a>
  );
}
