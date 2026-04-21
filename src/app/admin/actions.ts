"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(_prevState: unknown, formData: FormData) {
  const password = formData.get("password");
  
  const configuredPassword = process.env.ADMIN_PASSWORD;

  if (!configuredPassword && process.env.NODE_ENV === "production") {
    return { success: false, error: "Server misconfigured: ADMIN_PASSWORD is not set" };
  }

  const expectedPassword = configuredPassword ?? "vibe";

  if (password === expectedPassword) {
    const cookieStore = await cookies();
    cookieStore.set("admin_session", "true", { 
      httpOnly: true, 
      path: "/",
      maxAge: 60 * 60 * 24 // 1 day
    });
    return { success: true };
  }
  
  return { success: false, error: "Access Denied: Invalid Protocol" };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  redirect("/");
}
