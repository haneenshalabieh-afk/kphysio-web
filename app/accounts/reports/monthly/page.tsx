import Link from "next/link";

export default function ReportsMonthlyPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] p-10 section-accounts">
      <div className="mx-auto max-w-6xl space-y-6">

        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">التقارير الشهرية</h1>
          <p className="text-sm text-[var(--muted)]">
            ملخص شهري للإيرادات والمصروفات
          </p>
        </header>

        {/* أزرار الرجوع */}
        <div className="flex gap-4">
          <Link href="/accounts/reports" className="text-sm text-[var(--muted)] hover:text-[var(--text)]">
            ← رجوع للتقارير
          </Link>
          <Link href="/accounts" className="text-sm text-[var(--muted)] hover:text-[var(--text)]">
            ← رجوع للحسابات
          </Link>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="text-[var(--text)]">
            هنا تقرير مفصل عن أداء الشهر الحالي.
          </p>
          <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
        </div>

      </div>
    </main>
  );
}
