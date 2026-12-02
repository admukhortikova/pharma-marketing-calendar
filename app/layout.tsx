import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PharmaMarketing — Календарь маркетинговых кампаний",
  description: "Демонстрационный календарь планирования фармацевтических маркетинговых кампаний",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <div role="note" style={{ position: 'fixed', right: 12, bottom: 12, zIndex: 1000, maxWidth: 340, padding: '8px 12px', background: '#1f2937', color: '#f9fafb', borderRadius: 8, fontSize: 12, boxShadow: '0 2px 14px #0003', pointerEvents: 'none' }}>
          Демо-проект: ответы рекомендаций и анализа являются учебными примерами.
        </div>
        {children}
      </body>
    </html>
  );
}
