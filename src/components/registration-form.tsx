"use client";

import { useMemo, useState } from "react";

type FormState = {
  name: string;
  surname: string;
  phone: string;
  delivery: "yandex" | "cdek";
  hoodieSize: "S" | "M" | "L" | "XL";
  tshirtSize: "S" | "M" | "L" | "XL";
};

const emptyState: FormState = {
  name: "",
  surname: "",
  phone: "",
  delivery: "yandex",
  hoodieSize: "S",
  tshirtSize: "S",
};

export function RegistrationForm() {
  const [form, setForm] = useState<FormState>(emptyState);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const isBusy = status === "submitting";
  const isSuccess = status === "success";

  const submitLabel = useMemo(() => {
    if (status === "submitting") return "Отправка...";
    if (status === "success") return "Данные отправлены";
    return "Отправить данные";
  }, [status]);

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload?.error || "Не удалось отправить данные.");
      }

      setStatus("success");
      setMessage("Заявка принята. HR свяжется с вами.");
      setForm(emptyState);
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Произошла ошибка отправки.",
      );
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="compact-label" htmlFor="name">
            Имя
          </label>
          <input
            className="form-input-minimal"
            id="name"
            name="name"
            placeholder="ENTER FIRST NAME"
            type="text"
            required
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
          />
        </div>
        <div>
          <label className="compact-label" htmlFor="surname">
            Фамилия
          </label>
          <input
            className="form-input-minimal"
            id="surname"
            name="surname"
            placeholder="ENTER LAST NAME"
            type="text"
            required
            value={form.surname}
            onChange={(event) => updateField("surname", event.target.value)}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="compact-label" htmlFor="phone">
            Телефон
          </label>
          <input
            className="form-input-minimal"
            id="phone"
            name="phone"
            placeholder="+7 000 000 00 00"
            type="tel"
            required
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
          />
        </div>
        <div>
          <span className="compact-label">Способ доставки</span>
          <div className="flex gap-2">
            <label className="flex-1">
              <input
                className="hidden peer"
                name="delivery"
                type="radio"
                value="yandex"
                checked={form.delivery === "yandex"}
                onChange={() => updateField("delivery", "yandex")}
              />
              <div className="text-center py-1.5 border border-[#222] text-[10px] uppercase font-bold cursor-pointer peer-checked:bg-[var(--electric-blue)] peer-checked:border-[var(--electric-blue)] peer-checked:text-white transition-all">
                Яндекс
              </div>
            </label>
            <label className="flex-1">
              <input
                className="hidden peer"
                name="delivery"
                type="radio"
                value="cdek"
                checked={form.delivery === "cdek"}
                onChange={() => updateField("delivery", "cdek")}
              />
              <div className="text-center py-1.5 border border-[#222] text-[10px] uppercase font-bold cursor-pointer peer-checked:bg-[var(--electric-blue)] peer-checked:border-[var(--electric-blue)] peer-checked:text-white transition-all">
                СДЭК
              </div>
            </label>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="compact-label" htmlFor="hoodieSize">
            Размер худи
          </label>
          <select
            className="form-input-minimal uppercase"
            id="hoodieSize"
            name="hoodieSize"
            value={form.hoodieSize}
            onChange={(event) =>
              updateField("hoodieSize", event.target.value as FormState["hoodieSize"])
            }
          >
            <option value="S">S (44-46)</option>
            <option value="M">M (46-48)</option>
            <option value="L">L (48-50)</option>
            <option value="XL">XL (50-52)</option>
          </select>
        </div>
        <div>
          <label className="compact-label" htmlFor="tshirtSize">
            Размер футболки
          </label>
          <select
            className="form-input-minimal uppercase"
            id="tshirtSize"
            name="tshirtSize"
            value={form.tshirtSize}
            onChange={(event) =>
              updateField("tshirtSize", event.target.value as FormState["tshirtSize"])
            }
          >
            <option value="S">S (44-46)</option>
            <option value="M">M (46-48)</option>
            <option value="L">L (48-50)</option>
            <option value="XL">XL (50-52)</option>
          </select>
        </div>
      </div>

      <div className="pt-4">
        <button
          className="w-full bg-[var(--electric-blue)] text-white text-[11px] font-bold uppercase py-3 tracking-[0.2em] hover:brightness-110 transition-all shadow-lg shadow-blue-900/10 disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={isBusy}
        >
          {submitLabel}
        </button>
        <p
          className={`mt-3 text-[10px] uppercase tracking-widest ${
            status === "error" ? "text-red-500" : "text-[#666]"
          }`}
          aria-live="polite"
        >
          {message}
        </p>
        {isSuccess ? (
          <p className="mt-1 text-[9px] text-[#444] uppercase tracking-widest">
            Статус: заявка передана в CRM.
          </p>
        ) : null}
      </div>
    </form>
  );
}
