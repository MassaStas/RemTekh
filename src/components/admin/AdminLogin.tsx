"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, LockKeyhole, ShieldCheck } from "lucide-react";

export function AdminLogin() {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Неверный PIN-код");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось войти");
      setLoading(false);
    }
  }

  return (
    <div className="container-x py-16 lg:py-24">
      <form
        onSubmit={submit}
        className="mx-auto max-w-sm rounded-card border border-line glass p-8 shadow-card"
      >
        <span className="grid size-12 place-items-center rounded-xl bg-navy text-white">
          <LockKeyhole className="size-6" />
        </span>
        <h1 className="mt-5 font-display text-2xl font-bold text-ink">Вход для сотрудников</h1>
        <p className="mt-2 text-sm text-muted">
          Панель управления заявками, отзывами и прайс-листом. Доступ только для персонала сервиса.
        </p>
        {error && (
          <p role="alert" className="mt-4 rounded-xl border border-danger/20 bg-danger-soft px-4 py-3 text-sm font-medium text-danger">
            {error}
          </p>
        )}
        <label className="label mt-6" htmlFor="admin-pin">
          PIN-код
        </label>
        <input
          id="admin-pin"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          className="input text-center font-display text-xl tracking-[0.4em]"
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 8))}
          placeholder="••••"
          autoFocus
        />
        <button type="submit" className="btn btn-dark btn-lg mt-5 w-full" disabled={loading || pin.length === 0}>
          {loading ? <Loader2 className="size-4 animate-spin" /> : <ShieldCheck className="size-4" />}
          Войти
        </button>
      </form>
    </div>
  );
}
