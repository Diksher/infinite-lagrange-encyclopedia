import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL, pluralRu } from '@/lib/site';
import { SHIPS, UNRELEASED_SHIPS } from '@/data';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import { PortalHeader } from '@/components/PortalHeader';
import { PortalFooter } from '@/components/PortalFooter';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Русскоязычная энциклопедия и конструктор флота Infinite Lagrange`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    `Актуальная русскоязычная база знаний Infinite Lagrange (Star Hunter): ${SHIPS.length} ${pluralRu(SHIPS.length, 'запись', 'записи', 'записей')} кораблей (+ ${UNRELEASED_SHIPS.length} вне игрового каталога) со статусами достоверности, сравнение типов A/B/C, конструктор флота, модули, механики и патчи 2024–2026.`,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Энциклопедия и конструктор флота Infinite Lagrange`,
    description:
      'Проверяемая база кораблей, модулей, механик и готовых сборок Infinite Lagrange на русском языке.',
    images: [{ url: '/hero-lagrange.jpg', width: 1280, height: 720, alt: 'Infinite Lagrange Portal' }],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const rawGaId = process.env.NEXT_PUBLIC_GA_ID?.trim() || '';
  const rawYmId = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID?.trim() || '';
  const gaId = /^(G|GT|AW)-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : '';
  const ymId = /^\d+$/.test(rawYmId) ? rawYmId : '';

  return (
    <html lang="ru" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-screen flex-col font-sans text-slate-200 antialiased">
        <a
          href="#main-content"
          className="sr-only z-50 rounded-md bg-sky-500 px-3 py-2 text-xs font-semibold text-slate-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Перейти к содержимому
        </a>
        <PortalHeader />
        <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
        <PortalFooter />

        {/* Analytics hooks (activated only when env vars are set) */}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        {ymId && (
          <Script id="ym-init" strategy="afterInteractive">
            {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');ym(${ymId},'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true});`}
          </Script>
        )}
      </body>
    </html>
  );
}
