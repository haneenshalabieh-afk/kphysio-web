import Link from "next/link";

export default function ChildrenPage() {
  return (
    <main className="section-children min-h-screen bg-[var(--bg)] p-10">
      <div className="mx-auto max-w-6xl space-y-6">

        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">قسم الأطفال</h1>
          <p className="text-sm text-[var(--muted)]">
            تخاطب • علاج طبيعي • تنمية مهارات
          </p>
        </header>

        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition w-fit"
        >
          ← رجوع للرئيسية
        </Link>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* الجلسات */}
          <Link
            href="/children/sessions"
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer block"
          >
            <h2 className="text-lg font-semibold text-[var(--text)]">الجلسات</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              حجز • متابعة • حضور
            </p>
            <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
          </Link>

          {/* الملفات */}
          <Link
            href="/children/files"
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer block"
          >
            <h2 className="text-lg font-semibold text-[var(--text)]">الملفات</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              تقارير • خطط • ملاحظات
            </p>
            <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
          </Link>

          {/* الإعدادات */}
          <Link
            href="/children/settings"
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer block"
          >
            <h2 className="text-lg font-semibold text-[var(--text)]">إعدادات</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              أطباء • أوقات • صلاحيات
            </p>
            <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
          </Link>

        </section>

      </div>
    </main>
  );
}
