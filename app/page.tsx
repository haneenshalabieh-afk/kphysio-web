import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--bg)] p-10">
      <div className="mx-auto max-w-6xl space-y-10">
        
  

        {/* ===== CARDS ===== */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">

          {/* كارت قسم الكبار */}
          <Link href="/adults">
            <div
              className="
                rounded-2xl
                border border-[var(--border)]
                bg-[var(--card)]
                px-6 py-4
                transition
                hover:shadow-lg
                hover:-translate-y-1
                cursor-pointer
              "
            >
              <h2 className="text-center text-lg font-semibold text-[var(--text)]">
                قسم الكبار
              </h2>
              <p className="mt-2 text-right text-sm text-[var(--muted)] leading-relaxed">
                متابعة الجلسات – الحسابات – الحضور
              </p>
              <div className="mt-3 h-[2px] w-10 mx-auto bg-[var(--primary)]" />
            </div>
          </Link>

          {/* كارت قسم الأطفال */}
          <Link href="/children">
            <div
              className="
                rounded-2xl
                border border-[var(--border)]
                bg-[var(--card)]
                px-6 py-4
                transition
                hover:shadow-lg
                hover:-translate-y-1
                cursor-pointer
              "
            >
              <h2 className="text-center text-lg font-semibold text-[var(--text)]">
                قسم الأطفال
              </h2>

              <p className="mt-2 text-right text-sm text-[var(--muted)] leading-relaxed">
                تخاطب – علاج طبيعي – تنمية مهارات
              </p>

              <div className="mt-3 h-[2px] w-10 mx-auto bg-[var(--accent)]" />
            </div>
          </Link>

          {/* كارت الحسابات */}
          <Link href="/accounts">
            <div
              className="
                rounded-2xl
                border border-[var(--border)]
                bg-[var(--card)]
                px-6 py-4
                transition
                hover:shadow-lg
                hover:-translate-y-1
                cursor-pointer
              "
            >
              <h2 className="text-center text-lg font-semibold text-[var(--text)]">
                الحسابات
              </h2>

              <p className="mt-2 text-right text-sm text-[var(--muted)] leading-relaxed">
                الإيرادات – المصروفات – التقارير
              </p>

              <div className="mt-4 h-[2px] w-10 bg-[var(--danger)]" />
            </div>
          </Link>

        </section>

        {/* BUTTONS (الأساسي قبل الثانوي) */}
        <section dir="rtl" className="flex gap-3">
          <button
            className="
              px-5 py-2
              rounded-xl
              bg-[var(--primary)]
              text-white
              text-sm font-medium
              transition-all
              duration-200
              hover:brightness-110
              hover:-translate-y-[1px]
              active:translate-y-0
              shadow-sm
            "
          >
            زر أساسي
          </button>

          <button
            className="
              px-5 py-2
              rounded-xl
              border border-[var(--border)]
              bg-transparent
              text-[var(--text)]
              text-sm font-medium
              transition-all
              duration-200
              hover:bg-[var(--card)]
              hover:-translate-y-[1px]
              active:translate-y-0
            "
          >
            زر ثانوي
          </button>
        </section>

      </div>
    </main>
  );
}
