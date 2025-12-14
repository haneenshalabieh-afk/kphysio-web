import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen bg-[var(--bg)] p-10 section-accounts">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">التقارير</h1>
          <p className="text-sm text-[var(--muted)]">شهري • سنوي • مقارنة</p>
        </header>

        <Link href="/accounts" className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition w-fit">
          ← رجوع للحسابات
        </Link>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link href="/accounts/reports/monthly" className="block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <h2 className="text-lg font-semibold text-[var(--text)]">تقرير شهري</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">عرض شهري</p>
              <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
            </div>
          </Link>

          <Link href="/accounts/reports/yearly" className="block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <h2 className="text-lg font-semibold text-[var(--text)]">تقرير سنوي</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">ملخص السنة</p>
              <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
            </div>
          </Link>

          <Link href="/accounts/reports/compare" className="block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <h2 className="text-lg font-semibold text-[var(--text)]">مقارنة</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">مقارنة فترات</p>
              <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
            </div>
          </Link>
        </section>
      </div>
    </main>
  );
}
