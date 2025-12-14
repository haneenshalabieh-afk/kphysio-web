import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen bg-[var(--bg)] p-10 section-children">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">جلسات الأطفال</h1>
          <p className="text-sm text-[var(--muted)]">حجز • متابعة • حضور</p>
        </header>

        <Link href="/children" className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition w-fit">
          ← رجوع لقسم الأطفال
        </Link>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link href="/children/sessions/book" className="block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <h2 className="text-lg font-semibold text-[var(--text)]">حجز</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">حجز جلسة جديدة</p>
              <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
            </div>
          </Link>

          <Link href="/children/sessions/followup" className="block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <h2 className="text-lg font-semibold text-[var(--text)]">متابعة</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">ملاحظات وتطور</p>
              <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
            </div>
          </Link>

          <Link href="/children/sessions/attendance" className="block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <h2 className="text-lg font-semibold text-[var(--text)]">حضور</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">تسجيل حضور</p>
              <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
            </div>
          </Link>
        </section>
      </div>
    </main>
  );
}
