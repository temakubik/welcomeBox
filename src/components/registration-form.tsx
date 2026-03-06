"use client";

import { useMemo, useState } from "react";

type FormState = {
  name: string;
  surname: string;
  middleName: string;
  phone: string;
  email: string;
  delivery: "yandex" | "cdek";
  address: string;
  hoodieSize: "S" | "M" | "L" | "XL";
  tshirtSize: "S" | "M" | "L" | "XL";
};

const emptyState: FormState = {
  name: "",
  surname: "",
  middleName: "",
  phone: "",
  email: "",
  delivery: "yandex",
  address: "",
  hoodieSize: "S",
  tshirtSize: "S",
};

export function RegistrationForm() {
  const [form, setForm] = useState<FormState>(emptyState);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const formatPhoneRu = (value: string) => {
    const digits = value.replace(/\D/g, "");
    let d = digits;
    if (d.startsWith("8")) d = "7" + d.slice(1);
    if (!d.startsWith("7")) d = "7" + d;
    const p = d.slice(1);
    let out = "+7";
    if (p.length > 0) out += " (" + p.slice(0, 3);
    if (p.length >= 3) out += ") ";
    if (p.length > 3) out += p.slice(3, 6);
    if (p.length >= 6) out += "-";
    if (p.length > 6) out += p.slice(6, 8);
    if (p.length >= 8) out += "-";
    if (p.length > 8) out += p.slice(8, 10);
    return out;
  };

  const maskEmail = (value: string) =>
    value.replace(/\s+/g, "").toLowerCase().replace(/[^a-z0-9@._+-]/g, "");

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
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 11) {
      setStatus("error");
      setMessage("Введите телефон полностью в формате +7 (XXX) XXX-XX-XX.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.name,
          lastName: form.surname,
          middleName: form.middleName,
          phone: form.phone,
          email: form.email,
          deliveryMethod: form.delivery,
          address: form.address,
          hoodieSize: form.hoodieSize,
          tshirtSize: form.tshirtSize,
          source: "web",
        }),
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
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-3">
        <div className="group">
          <label className="compact-label" htmlFor="name">
            Имя
          </label>
          <input
            className="form-input-minimal py-2"
            id="name"
            name="name"
            placeholder="Введите имя"
            type="text"
            required
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
          />
        </div>
        <div className="group">
          <label className="compact-label" htmlFor="middleName">
            Отчество
          </label>
          <input
            className="form-input-minimal py-2"
            id="middleName"
            name="middleName"
            placeholder="Введите отчество"
            type="text"
            value={form.middleName}
            onChange={(event) => updateField("middleName", event.target.value)}
          />
        </div>
        <div className="group">
          <label className="compact-label" htmlFor="surname">
            Фамилия
          </label>
          <input
            className="form-input-minimal py-2"
            id="surname"
            name="surname"
            placeholder="Введите фамилию"
            type="text"
            required
            value={form.surname}
            onChange={(event) => updateField("surname", event.target.value)}
          />
        </div>
        <div className="group">
          <label className="compact-label" htmlFor="email">
            Email
          </label>
          <input
            className="form-input-minimal py-2"
            id="email"
            name="email"
            placeholder="you@example.com"
            type="email"
            inputMode="email"
            pattern="^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$"
            required
            value={form.email}
            onChange={(event) => updateField("email", maskEmail(event.target.value))}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="group">
          <label className="compact-label" htmlFor="phone">
            Телефон
          </label>
          <input
            className="form-input-minimal py-2"
            id="phone"
            name="phone"
            placeholder="+7 (___) ___-__-__"
            type="tel"
            inputMode="tel"
            maxLength={18}
            required
            value={form.phone}
            onChange={(event) => updateField("phone", formatPhoneRu(event.target.value))}
          />
        </div>
        <div>
          <span className="compact-label">Способ доставки</span>
          <div className="flex gap-4">
            <label className="flex-1 relative cursor-pointer group">
              <input
                className="hidden peer"
                name="delivery"
                type="radio"
                value="yandex"
                checked={form.delivery === "yandex"}
                onChange={() => updateField("delivery", "yandex")}
              />
              <div className="text-center py-2 border border-[#2D2833] text-xs font-mono uppercase font-bold peer-checked:bg-[var(--electric-blue)] peer-checked:border-[var(--electric-blue)] peer-checked:text-white transition-all bg-[#0F0E14] hover:border-[var(--electric-blue)] rounded-sm text-[var(--text-secondary)] peer-checked:shadow-[0_0_15px_rgba(123,54,255,0.3)]">
                Яндекс
              </div>
            </label>
            <label className="flex-1 relative cursor-pointer group">
              <input
                className="hidden peer"
                name="delivery"
                type="radio"
                value="cdek"
                checked={form.delivery === "cdek"}
                onChange={() => updateField("delivery", "cdek")}
              />
              <div className="text-center py-2 border border-[#2D2833] text-xs font-mono uppercase font-bold peer-checked:bg-[var(--electric-blue)] peer-checked:border-[var(--electric-blue)] peer-checked:text-white transition-all bg-[#0F0E14] hover:border-[var(--electric-blue)] rounded-sm text-[var(--text-secondary)] peer-checked:shadow-[0_0_15px_rgba(123,54,255,0.3)]">
                СДЭК
              </div>
            </label>
          </div>
        </div>
      </div>

      <div className="group">
        <label className="compact-label" htmlFor="address">
          Адрес ПВЗ (Пункт Выдачи Заказов)
        </label>
        <textarea
          className="form-input-minimal min-h-[60px] resize-y py-2"
          id="address"
          name="address"
          placeholder="Введите полный адрес пункта выдачи..."
          required
          value={form.address}
          onChange={(event) => updateField("address", event.target.value)}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="group">
          <label className="compact-label" htmlFor="hoodieSize">
            Размер худи
          </label>
          <div className="relative">
            <select
              className="form-input-minimal uppercase appearance-none cursor-pointer py-2"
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
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#666]">
              <span className="material-symbols-outlined text-lg">
                expand_more
              </span>
            </div>
          </div>
        </div>
        <div className="group">
          <label className="compact-label" htmlFor="tshirtSize">
            Размер футболки
          </label>
          <div className="relative">
            <select
              className="form-input-minimal uppercase appearance-none cursor-pointer py-2"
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
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#666]">
              <span className="material-symbols-outlined text-lg">
                expand_more
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-6">
        <button
          className="w-full bg-[var(--electric-blue)] text-white text-xs font-mono font-bold uppercase py-4 tracking-[0.2em] hover:bg-[var(--electric-blue-hover)] transition-all shadow-lg shadow-blue-900/20 disabled:cursor-not-allowed disabled:opacity-70 rounded-sm relative overflow-hidden group hover:shadow-[0_0_25px_rgba(123,54,255,0.4)] hover:-translate-y-0.5"
          type="submit"
          disabled={isBusy}
        >
          <span className="relative z-10">{submitLabel}</span>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
        <p
          className={`mt-4 text-xs uppercase tracking-widest text-center ${
            status === "error" ? "text-red-500" : "text-[var(--text-secondary)]"
          }`}
          aria-live="polite"
        >
          {message}
        </p>
        {isSuccess ? (
          <p className="mt-2 text-xs text-emerald-500 uppercase tracking-widest text-center font-bold">
            Статус: заявка передана в CRM.
          </p>
        ) : null}
      </div>
    </form>
  );
}
