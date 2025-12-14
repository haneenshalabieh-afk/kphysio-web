import Link from "next/link";

export default function PurchasesPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] p-10 section-accounts">
      <div className="mx-auto max-w-6xl space-y-6">

        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--text)]">المشتريات</h1>
          <p className="text-sm text-[var(--muted)]">
            أدوات • تجهيزات • مستلزمات
          </p>
        </header>

        {/* زرارين رجوع */}
        <div className="flex items-center gap-4">
          <Link
            href="/accounts/expenses"
            className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition"
          >
            ← رجوع للمصروفات
          </Link>

          <Link
            href="/accounts"
            className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--text)] transition"
          >
            ← رجوع للحسابات
          </Link>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="text-[var(--text)]">
            هنا تفاصيل المشتريات…
          </p>
          <div className="mt-4 h-[2px] w-10 bg-[var(--section-color)]" />
        </div>

      </div>
    </main>
  );
}
