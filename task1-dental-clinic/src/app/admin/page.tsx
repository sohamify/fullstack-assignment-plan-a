import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { getServiceName } from "@/data/services";
import { isAdminConfigured, isAdminLoggedIn } from "@/lib/admin-auth";
import { listAppointments } from "@/lib/storage";

import { logout } from "./actions";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Appointments – Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">Appointment requests</h1>
      {/* Reading cookies makes this part request-time, so it streams in behind
          a Suspense boundary while the heading above is served instantly. */}
      <Suspense fallback={<p className="mt-8 text-muted">Loading…</p>}>
        <AdminContent />
      </Suspense>
    </main>
  );
}

async function AdminContent() {
  // Opt out of build-time prerendering for this part: ADMIN_PASSWORD must be
  // read when the request arrives, not frozen in at build time.
  await connection();

  if (!isAdminConfigured()) {
    return (
      <p className="mt-8 rounded-2xl bg-sand p-5 text-ink">
        The admin page is disabled. Set the <code>ADMIN_PASSWORD</code> environment variable to enable it.
      </p>
    );
  }

  if (!(await isAdminLoggedIn())) return <LoginForm />;

  const appointments = await listAppointments();

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-muted">
          {appointments.length} request{appointments.length === 1 ? "" : "s"}, newest first.
        </p>
        <form action={logout}>
          <button type="submit" className="rounded-full border border-ink/15 px-5 py-2 text-sm font-semibold hover:border-brand hover:text-brand">
            Sign out
          </button>
        </form>
      </div>

      {appointments.length === 0 ? (
        <p className="mt-8 rounded-2xl bg-white p-6 text-muted">No appointments yet.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-sand text-ink">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Received</th>
                <th scope="col" className="px-4 py-3 font-semibold">Name</th>
                <th scope="col" className="px-4 py-3 font-semibold">Mobile</th>
                <th scope="col" className="px-4 py-3 font-semibold">Preferred date</th>
                <th scope="col" className="px-4 py-3 font-semibold">Service</th>
                <th scope="col" className="px-4 py-3 font-semibold">Message</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {appointments.map((a) => (
                <tr key={a.id} className="align-top">
                  <td className="px-4 py-3 whitespace-nowrap text-muted">
                    {new Date(a.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })}
                  </td>
                  <td className="px-4 py-3 font-medium text-ink">{a.name}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <a href={`tel:+91${a.phone}`} className="text-brand hover:underline">+91 {a.phone}</a>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{a.date}</td>
                  <td className="px-4 py-3">{getServiceName(a.service)}</td>
                  <td className="max-w-xs px-4 py-3 break-words text-muted">{a.message || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
