import { NextResponse } from "next/server";
import { insertLead } from "@/lib/db";

export const runtime = "nodejs";

type LeadInput = {
  name: string;
  surname: string;
  phone: string;
  delivery: "yandex" | "cdek";
  hoodieSize: "S" | "M" | "L" | "XL";
  tshirtSize: "S" | "M" | "L" | "XL";
};

function isNonEmpty(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isLeadInput(payload: unknown): payload is LeadInput {
  if (typeof payload !== "object" || payload === null) return false;
  const lead = payload as LeadInput;

  return (
    isNonEmpty(lead.name) &&
    isNonEmpty(lead.surname) &&
    isNonEmpty(lead.phone) &&
    (lead.delivery === "yandex" || lead.delivery === "cdek") &&
    ["S", "M", "L", "XL"].includes(lead.hoodieSize) &&
    ["S", "M", "L", "XL"].includes(lead.tshirtSize)
  );
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();

    if (!isLeadInput(payload)) {
      return NextResponse.json(
        { error: "Некорректные данные формы." },
        { status: 400 },
      );
    }

    insertLead({
      firstName: payload.name.trim(),
      lastName: payload.surname.trim(),
      phone: payload.phone.trim(),
      deliveryMethod: payload.delivery,
      hoodieSize: payload.hoodieSize,
      tshirtSize: payload.tshirtSize,
      source: "welcome-box",
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Не удалось обработать запрос.",
      },
      { status: 500 },
    );
  }
}
