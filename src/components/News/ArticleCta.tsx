"use client";

import { openQuickRequestModal } from "@/lib/quickRequest";

export function ArticleCta() {
  return (
    <aside className="mt-14 rounded-2xl border border-accent-400/30 bg-accent-400/5 p-6 sm:p-8">
      <p className="text-[11px] uppercase tracking-[0.22em] text-accent-400/90">
        Подбор под проект
      </p>
      <p className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">
        Нужен точный расчёт теплообменника?
      </p>
      <p className="mt-3 text-sm leading-relaxed text-white/70">
        Оставьте заявку — подберём аппарат под расходы, температуры и тип
        теплоносителя. Коммерческое предложение и консультация инженера в
        рабочее время.
      </p>
      <button
        type="button"
        onClick={() => openQuickRequestModal("heat-exchanger")}
        className="mt-6 inline-flex rounded-full bg-accent-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-accent-400"
      >
        Получить расчёт
      </button>
    </aside>
  );
}
