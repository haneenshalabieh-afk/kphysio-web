import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen bg-[var(--bg)] p-10 section-children">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">إعدادات الأطفال</h1>
          <p className="text-sm text-[var(--muted)]">أطباء • أوقات • صلاحيات</p>
        </header>

        <Link href="/children" className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition w-fit">
          ← رجوع لقسم الأطفال
        </Link>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link href="/children/settings/doctors" className="block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <h2 className="text-lg font-semibold text-[var(--text)]">أطباء</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">إدارة الأطباء</p>
              <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
            </div>
          </Link>

          <Link href="/children/settings/times" className="block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <h2 className="text-lg font-semibold text-[var(--text)]">أوقات</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">مواعيد العمل</p>
              <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
            </div>
          </Link>

          <Link href="/children/settings/roles" className="block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-6 py-4 transition hover:shadow-lg hover:-translate-y-1 cursor-pointer">
              <h2 className="text-lg font-semibold text-[var(--text)]">صلاحيات</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">صلاحيات المستخدمين</p>
              <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
            </div>
          </Link>
        </section>
      </div>
    </main>
  );
}
