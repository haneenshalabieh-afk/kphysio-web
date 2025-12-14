import Link from "next/link";

export default function ChildrenDoctorsSettingsPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] p-10 section-children">
      <div className="mx-auto max-w-6xl space-y-6">

        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">الأطباء</h1>
          <p className="text-sm text-[var(--muted)]">إدارة أطباء قسم الأطفال</p>
        </header>

        {/* زرارين رجوع */}
        <div className="flex gap-4">
          <Link
            href="/children/settings"
            className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition"
          >
            ← رجوع للإعدادات
          </Link>

          <Link
            href="/children"
            className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition"
          >
            ← رجوع لقسم الأطفال
          </Link>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="text-[var(--text)]">
            هنا إدارة الأطباء والتخصصات الخاصة بالأطفال. (Placeholder)
          </p>
          <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
        </div>

      </div>
    </main>
  );
}
