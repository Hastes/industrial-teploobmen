"use client";

import Link from "next/link";
import { type FormEvent, useEffect, useState } from "react";
import type { EquipmentKind } from "@/lib/quickRequest";

type Props = {
  initialKind: EquipmentKind;
  onSubmitted?: () => void;
  onCloseAfterSubmit?: () => void;
  successReturnHref?: string;
  className?: string;
};

export function QuickRequestForm({
  initialKind,
  onSubmitted,
  onCloseAfterSubmit,
  successReturnHref,
  className = "",
}: Props) {
  const [kind, setKind] = useState<EquipmentKind>(initialKind);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setKind(initialKind);
    setSubmitted(false);
    setResult("");
    setIsSubmitting(false);
  }, [initialKind]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;

    const submit = async () => {
      event.preventDefault();
      setIsSubmitting(true);
      setResult("");

      const formData = new FormData(form);
      formData.delete("file");

      formData.append("access_key", "4c926f50-5bfe-44fd-b516-302ac6b4c865");
      formData.append(
        "subject",
        `Новая заявка: ${
          kind === "pump-station" ? "насосная станция" : "теплообменник"
        }`,
      );
      formData.append(
        "equipment_kind",
        kind === "pump-station" ? "Насосная станция" : "Теплообменник",
      );

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });

        const data = (await response.json()) as { success?: boolean };
        if (data.success) {
          setSubmitted(true);
          setResult("Заявка успешно отправлена.");
          onSubmitted?.();
          return;
        }

        setResult("Не удалось отправить заявку. Попробуйте ещё раз.");
      } catch {
        setResult("Ошибка сети. Проверьте подключение и повторите попытку.");
      } finally {
        setIsSubmitting(false);
      }
    };

    void submit();
  };

  if (submitted) {
    return (
      <div className={`space-y-4 ${className}`.trim()}>
        <p className="font-display text-2xl text-white">Заявка отправлена</p>
        <p className="text-sm leading-relaxed text-white/70">
          Спасибо. Менеджер свяжется с вами в ближайшее время для уточнения
          параметров и подготовит расчёт.
        </p>
        {onCloseAfterSubmit ? (
          <button
            type="button"
            onClick={onCloseAfterSubmit}
            className="inline-flex rounded-full bg-accent-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-accent-400"
          >
            Закрыть
          </button>
        ) : successReturnHref ? (
          <Link
            href={successReturnHref}
            className="inline-flex rounded-full bg-accent-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-accent-400"
          >
            На главную
          </Link>
        ) : null}
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`px-5 py-6 sm:px-7 sm:py-7 ${className}`.trim()}
    >
      <fieldset>
        <legend className="mb-2 text-xs uppercase tracking-[0.2em] text-white/45">
          Что подбираем
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setKind("heat-exchanger")}
            className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
              kind === "heat-exchanger"
                ? "border-accent-400/70 bg-accent-400/10 text-white"
                : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/30"
            }`}
          >
            Теплообменник
          </button>
          <button
            type="button"
            onClick={() => setKind("pump-station")}
            className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
              kind === "pump-station"
                ? "border-accent-400/70 bg-accent-400/10 text-white"
                : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/30"
            }`}
          >
            Насосная станция
          </button>
        </div>
      </fieldset>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="text-xs uppercase tracking-[0.18em] text-white/45">
            Имя
          </span>
          <input
            required
            name="name"
            autoComplete="name"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-accent-400/60 focus:bg-white/[0.05]"
            placeholder="Как к вам обращаться"
          />
        </label>
        <label className="grid gap-1.5">
          <span className="text-xs uppercase tracking-[0.18em] text-white/45">
            Телефон или email
          </span>
          <input
            required
            name="contact"
            autoComplete="email"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-accent-400/60 focus:bg-white/[0.05]"
            placeholder="+7 (...) или name@mail.ru"
          />
        </label>
      </div>

      <label className="mt-3 grid gap-1.5">
        <span className="text-xs uppercase tracking-[0.18em] text-white/45">
          Комментарий
        </span>
        <textarea
          name="comment"
          rows={4}
          className="resize-y rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-accent-400/60 focus:bg-white/[0.05]"
          placeholder={
            kind === "pump-station"
              ? "Например: повысительная станция, расход 24 м³/ч, напор 45 м"
              : "Например: ГВС, 95/70, 2 МВт, паяный или разборный"
          }
        />
      </label>

      <label className="mt-3 grid gap-1.5">
        <span className="text-xs uppercase tracking-[0.18em] text-white/45">
          ТЗ или опросный лист (необязательно)
        </span>
        <input
          type="file"
          name="file"
          accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.zip,.rar"
          className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-3 py-2.5 text-sm text-white/75 file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white/85 hover:border-white/30"
        />
      </label>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-white/45">
          Обычно отвечаем в течение 15 минут в рабочее время.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex rounded-full bg-accent-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-accent-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Отправляем..." : "Отправить заявку"}
        </button>
      </div>
      {result ? (
        <p className="mt-3 text-xs text-red-300/90">{result}</p>
      ) : null}
    </form>
  );
}
