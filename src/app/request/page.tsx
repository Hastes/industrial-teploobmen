"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { QuickRequestForm } from "@/components/CTA/QuickRequestForm";
import { appPath } from "@/lib/paths";
import type { EquipmentKind } from "@/lib/quickRequest";

function parseKind(value: string | null): EquipmentKind {
  return value === "pump-station" ? "pump-station" : "heat-exchanger";
}

function RequestPageContent() {
  const searchParams = useSearchParams();
  const initialKind = parseKind(searchParams.get("kind"));

  return (
    <main className="min-h-[100dvh] bg-ink-950">
      <header className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4">
          <Link
            href={appPath("/")}
            className="text-sm text-white/60 transition hover:text-white"
          >
            ← На главную
          </Link>
          <p className="text-[11px] uppercase tracking-[0.22em] text-accent-400/90">
            Быстрый запрос
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-6 py-8">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-white">
          Заявка за 1 минуту
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/65">
          Оставьте контакты и параметры — подготовим расчёт в рабочее время.
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-ink-950">
          <QuickRequestForm
            initialKind={initialKind}
            successReturnHref={appPath("/")}
            className="!px-5 !py-6"
          />
        </div>
      </div>
    </main>
  );
}

export default function RequestPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-[100dvh] items-center justify-center bg-ink-950 text-sm text-white/60">
          Загрузка формы…
        </main>
      }
    >
      <RequestPageContent />
    </Suspense>
  );
}
