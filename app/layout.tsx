import type { Metadata } from "next";
import { DM_Serif_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Bistro Group | Growth Passport (BEAT)",
  description: "Digital Growth Passport portal for The Bistro Group BEAT Program",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${plusJakarta.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('error', function(event) {
                var msg = event && event.message ? String(event.message) : '';
                if (msg.indexOf('Loading chunk') !== -1 || msg.indexOf('ChunkLoadError') !== -1) {
                  if (!window.sessionStorage.getItem('chunk_reload_retried')) {
                    window.sessionStorage.setItem('chunk_reload_retried', '1');
                    window.location.reload();
                  }
                }
              });
              window.addEventListener('load', function() {
                window.sessionStorage.removeItem('chunk_reload_retried');
              });
            `,
          }}
        />
      </head>
      <body className="min-h-screen font-sans text-beat-ink antialiased selection:bg-beat-gold selection:text-white">
        {children}
      </body>
    </html>
  );
}
