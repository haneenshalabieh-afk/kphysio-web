import Link from "next/link";

export default function AdultsPatientsFollowupPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] p-10 section-adults">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">متابعة المرضى</h1>
          <p className="text-sm text-[var(--muted)]">(Placeholder) ملاحظات / زيارات / متابعة</p>
        </header>

        {/* أزرار الرجوع */}
        <div className="flex gap-4">
          <Link
            href="/adults/patients"
            className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition w-fit"
          >
            ← رجوع للمرضى
          </Link>

          <Link
            href="/adults"
            className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition w-fit"
          >
            ← رجوع لقسم الكبار
          </Link>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="text-[var(--text)]">هنا هيتحط نظام المتابعة.</p>
          <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
        </div>
      </div>
    </main>
  );
}
