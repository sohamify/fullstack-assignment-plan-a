"use client";

import { useActionState } from "react";

import { login, type LoginState } from "./actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <form action={formAction} className="mx-auto mt-8 max-w-sm space-y-4 rounded-3xl bg-white p-6 shadow-lg">
      <div>
        <label htmlFor="admin-password" className="text-sm font-semibold text-ink">
          Admin password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-1.5 block w-full rounded-xl border border-line px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
        />
      </div>
      {state.error && (
        <p role="alert" className="text-sm font-medium text-coral">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-70"
      >
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}
