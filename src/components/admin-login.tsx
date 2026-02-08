"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

const initialState = {
  success: false,
  error: "",
};

export function AdminLogin() {
  const [state, action, isPending] = useActionState(login, initialState);

  return (
    <div className="min-h-screen bg-[#050408] flex items-center justify-center p-4 font-mono">
      <div className="w-full max-w-md bg-[#0A090E] border border-[#2D2833] p-8 relative overflow-hidden group">
        {/* Tech deco corners */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[var(--electric-blue)] opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[var(--electric-blue)] opacity-50"></div>
        
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-2 h-2 bg-red-500 animate-pulse rounded-full"></span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#666]">
              Restricted Area
            </span>
          </div>
          <h1 className="text-xl font-bold uppercase tracking-widest text-white mb-2">
            Admin Authentication
          </h1>
          <p className="text-xs text-[#666]">
            Enter security credentials to access system control.
          </p>
        </div>

        <form action={action} className="space-y-6">
          <div>
            <label className="text-[10px] uppercase tracking-widest text-[#666] mb-2 block font-bold">
              Passkey
            </label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              className="w-full bg-[#050408] border border-[#2D2833] text-white text-sm py-3 px-4 focus:outline-none focus:border-[var(--electric-blue)] focus:ring-1 focus:ring-[var(--electric-blue)] transition-all font-mono"
              autoFocus
            />
          </div>

          {state.error && (
            <div className="text-red-500 text-xs uppercase tracking-widest bg-red-950/10 border border-red-900/30 p-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">warning</span>
              {state.error}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-[var(--electric-blue)] text-white text-xs font-bold uppercase py-4 tracking-[0.2em] hover:bg-[var(--electric-blue-hover)] transition-all shadow-lg shadow-blue-900/20 disabled:cursor-not-allowed disabled:opacity-50 hover:shadow-[0_0_20px_rgba(123,54,255,0.3)]"
          >
            {isPending ? "Verifying..." : "Initialize Session"}
          </button>
        </form>
      </div>
    </div>
  );
}
