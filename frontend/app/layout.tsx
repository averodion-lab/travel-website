import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Montserrat, Pinyon_Script } from "next/font/google";
import Footer from "@/components/Footer";
import { SITE_NAME } from "@/lib/api";
import { INDEXABLE, OG, SITE_URL } from "@/lib/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

// Only for the wordmark (components/Wordmark.tsx): script "Luxe" + Bodoni capitals.
const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin"],
  weight: ["400"],
});
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

// Colours the phone browser's address bar to match the site.
export const viewport: Viewport = {
  themeColor: "#f7f3ec",
};

// Search and link-preview defaults; each page sets its own title,
// description, canonical link and preview image with lib/seo.ts pageMeta().
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Luxury RV Rental Near Atlanta, Delivered | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Luxury fifth wheel RV rental near Atlanta. We deliver and set up a 40 ft camper at your campsite in North Georgia, the Smokies and the Southeast.",
  // Google ignores this tag; Bing and a few others still glance at it. The
  // words that count are in titles, headings and page text.
  keywords: [
    "RV rental Atlanta", "RV rental Georgia", "fifth wheel rental", "camper rental near me",
    "RV rental delivered to campsite", "RV delivery and setup", "luxury RV rental", "glamping Georgia",
    "North Georgia RV rental", "Blue Ridge RV rental", "Lake Lanier RV rental", "Smoky Mountains RV rental",
  ],
  applicationName: SITE_NAME,
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en_US", images: [OG.home] },
  twitter: { card: "summary_large_image" },
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${pinyon.variable} ${bodoni.variable} ${montserrat.variable} h-full antialiased`}>
      <body className="film-grain flex min-h-full flex-col">
        {/* Every page opens at the top, also after a reload: stop the browser
            from restoring the old scroll position. A link to a spot on a page
            (like /fleet#book) still lands there: that spot streams in a moment
            after the page (first hidden, then moved into place), so wait until
            it is visible (up to 4 seconds), then scroll to it. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{history.scrollRestoration='manual';if(!location.hash){window.scrollTo(0,0)}else{var id=decodeURIComponent(location.hash.slice(1)),n=0,t=setInterval(function(){var el=document.getElementById(id);if(el&&el.getClientRects().length){clearInterval(t);setTimeout(function(){el.scrollIntoView({block:'start',behavior:'instant'})},80)}else if(++n>80){clearInterval(t)}},50)}}catch(e){}",
          }}
        />
        {/* Without JavaScript nothing scrolls into view, so show everything. */}
        <noscript>
          <style>{".reveal{opacity:1;transform:none}"}</style>
        </noscript>
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
