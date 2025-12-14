import Link from "next/link";

export default function AccountsPage() {
  return (
    <main className="section-accounts min-h-screen bg-[var(--bg)] p-10">
      <div className="mx-auto max-w-6xl space-y-6">

        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">الحسابات</h1>
          <p className="text-sm text-[var(--muted)]">
            الإيرادات • المصروفات • التقارير
          </p>
        </header>

        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition w-fit"
        >
          ← رجوع للرئيسية
        </Link>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* الإيرادات */}
          <Link
            href="/accounts/revenue"
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer block"
          >
            <h2 className="text-lg font-semibold text-[var(--text)]">الإيرادات</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              دفعات • فواتير • يومية
            </p>
            <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
          </Link>

          {/* المصروفات */}
          <Link
            href="/accounts/expenses"
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer block"
          >
            <h2 className="text-lg font-semibold text-[var(--text)]">المصروفات</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              رواتب • مشتريات • تشغيل
            </p>
            <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
          </Link>

          {/* التقارير */}
          <Link
            href="/accounts/reports"
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer block"
          >
            <h2 className="text-lg font-semibold text-[var(--text)]">التقارير</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              شهري • سنوي • مقارنة
            </p>
            <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
          </Link>

        </section>

      </div>
    </main>
  );
}
