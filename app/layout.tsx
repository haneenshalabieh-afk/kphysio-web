import "./globals.css";
import Image from "next/image";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {/* HEADER ثابت */}
<header className="w-full">
  <div className="mx-auto max-w-6xl px-10 pt-8">
    <div className="flex justify-start" dir="ltr">
      <div className="flex items-start gap-3">
        <Image
          src="/images/logo.png"
          alt="K.Physio"
          width={44}
          height={44}
          priority
        />
        <div className="leading-tight text-left">
          <h1 className="text-3xl font-bold text-[var(--text)] leading-none">
            k.physio
          </h1>
          <p className="text-sm text-[var(--muted)]">
            Kayali Physiotherapy Center
          </p>
        </div>
      </div>
    </div>
  </div>
</header>




        {/* محتوى الصفحات */}
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
