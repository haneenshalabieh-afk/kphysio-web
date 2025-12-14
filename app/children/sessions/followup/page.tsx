import Link from "next/link";

export default function ChildrenFollowupPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] p-10 section-children">
      <div className="mx-auto max-w-6xl space-y-6">

        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">المتابعة</h1>
          <p className="text-sm text-[var(--muted)]">ملاحظات وتطور حالة الطفل عبر الجلسات</p>
        </header>

        {/* زرارين رجوع */}
        <div className="flex gap-4">
          <Link
            href="/children/sessions"
            className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition"
          >
            ← رجوع للجلسات
          </Link>

          <Link
            href="/children"
            className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition"
          >
            ← رجوع لقسم الأطفال
          </Link>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="text-[var(--text)]">هنا صفحة متابعة الأطفال وتطورهم. (Placeholder)</p>
          <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
        </div>

      </div>
    </main>
  );
}
