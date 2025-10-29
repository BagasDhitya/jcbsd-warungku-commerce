import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Script from "next/script";

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--poppins-font'
})

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  title: "WarungKu - Belanja Mudah Kebutuhan Sehari-hari",
  description: "WarungKu adalah mini e-commerce yang menyediakan berbagai kebutuhan sehari-hari seperti bahan pokok, makanan, dan minuman dengan harga terjangkau. Belanja mudah dan cepat, langsung dari genggamanmu!",
  keywords: ['warungku', 'belanja online', 'e-commerce', 'kebutuhan rumah tangga', 'semabako', 'produk lokal', 'toko online murah'],
  authors: [{ name: 'WarungKu Development Team' }],
  creator: 'WarungKu Development Team',
  publisher: 'WarungKu',
  openGraph: {
    title: 'WarungKu - Belanja Mudah Kebutuhan Sehari-hari',
    description: 'Temukan berbagai kebutuhan sehari-hari di WarungKu. Produk lengkap, harga hemat, pengiriman cepat!',
    url: 'https://warungku.vercel.app',
    siteName: 'WarungKu',
    locale: 'id_ID',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WarungKu - Belanja Mudah Kebutuhan Sehari-hari',
    description: 'Mini e-commerce lokal untuk belanja kebutuhan harian dengan mudah dan cepat'
  },
};

// title -> menentukan judul halaman di tab browser dan hasil pencarian google
// description -> deskripsi singkat situs yang muncul dibawah judul di hasil pencarian
// keywords -> kata kunci relevan untuk membantu SEO mengenali konteks situs website
// authors / creator / publisher -> menunjukkan siapa pembuat situs website tsb, membantu dalam brand identity & kredibilitas SEO
// openGraph -> untuk data preview di media sosial (termasuk gambar, judul, dan deskripsi)
// twitter -> meta khusus untuk preview ketika link dibagikan di twitter/X


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        {/* Google Analytics Script */}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <Script
              id="ga-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className={`${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
