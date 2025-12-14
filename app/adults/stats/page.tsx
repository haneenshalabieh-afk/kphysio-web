import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen bg-[var(--bg)] p-10 section-adults">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">الإحصائيات</h1>
          <p className="text-sm text-[var(--muted)]">أداء • زيارات • تطور</p>
        </header>

        <Link href="/adults" className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition w-fit">
          ← رجوع لقسم الكبار
        </Link>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link href="/adults/stats/monthly" className="block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <h2 className="text-lg font-semibold text-[var(--text)]">تقرير شهري</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">عرض شهري</p>
              <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
            </div>
          </Link>

          <Link href="/adults/stats/weekly" className="block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <h2 className="text-lg font-semibold text-[var(--text)]">تقرير أسبوعي</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">متابعة أسبوعية</p>
              <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
            </div>
          </Link>

          <Link href="/adults/stats/compare" className="block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <h2 className="text-lg font-semibold text-[var(--text)]">مقارنة</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">قارن فترات</p>
              <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
            </div>
          </Link>
        </section>
      </div>
    </main>
  );
}
