import Link from "next/link";

export default function SessionsReportsPage() {
  return (
    <main className="section-adults min-h-screen bg-[var(--bg)] p-10">
      <div className="mx-auto max-w-6xl space-y-6">

        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">تقارير الجلسات</h1>
          <p className="text-sm text-[var(--muted)]">تقارير الأداء والحضور</p>
        </header>

        <div className="flex gap-4">
          <Link
            href="/adults/sessions"
            className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition"
          >
            ← رجوع للجلسات
          </Link>

          <Link
            href="/adults"
            className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition"
          >
            ← رجوع لقسم الكبار
          </Link>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="text-[var(--text)]">
            هنا تقارير الجلسات والإحصائيات. (Placeholder)
          </p>
          <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
        </div>

      </div>
    </main>
  );
}
