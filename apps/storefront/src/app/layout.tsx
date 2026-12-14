import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import { Cormorant_Garamond, DM_Sans } from "next/font/google"
import "styles/globals.css"

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
})

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
  title: {
    default: "Morimasa | Women's Ethnic & Contemporary Wear",
    template: "%s | Morimasa",
  },
  description:
    "Shop kurtis, dresses, co-ord sets and festive wear at Morimasa. Free shipping above Rs 999, cash on delivery and easy 7-day returns across India.",
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-mode="light"
      className={`${display.variable} ${sans.variable}`}
    >
      <head>
        <link rel="ucp" href="/.well-known/ucp" />
      </head>
      <body className="bg-brand-ivory text-brand-ink font-sans antialiased">
        <main className="relative">{props.children}</main>
      </body>
    </html>
  )
}
