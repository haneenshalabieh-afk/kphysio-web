import Link from "next/link";

export default function AdultsPage() {
  return (
    <main className="section-adults min-h-screen bg-[var(--bg)] p-10">
      <div className="mx-auto max-w-6xl space-y-6">

        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">قسم الكبار</h1>
          <p className="text-sm text-[var(--muted)]">
            متابعة الجلسات • الحسابات • الحضور
          </p>
        </header>

        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition w-fit"
        >
          ← رجوع للرئيسية
        </Link>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* المرضى */}
          <Link
            href="/adults/patients"
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 hover:shadow-lg hover:-translate-y-1 transition cursor-pointer block"
          >
            <h2 className="text-lg font-semibold">المرضى</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              بيانات • ملفات • متابعة
            </p>
            <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
          </Link>

          {/* الجلسات */}
          <Link
            href="/adults/sessions"
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 hover:shadow-lg hover:-translate-y-1 transition cursor-pointer block"
          >
            <h2 className="text-lg font-semibold">الجلسات</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              حجز • حضور • تقارير
            </p>
            <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
          </Link>

          {/* الإحصائيات */}
          <Link
            href="/adults/stats"
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 hover:shadow-lg hover:-translate-y-1 transition cursor-pointer block"
          >
            <h2 className="text-lg font-semibold">الإحصائيات</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              أداء • زيارات • تطور
            </p>
            <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
          </Link>

        </section>

      </div>
    </main>
  );
}
