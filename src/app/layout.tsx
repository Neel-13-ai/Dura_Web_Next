/* eslint-disable @next/next/no-css-tags, @next/next/no-page-custom-font */
import type { Metadata } from "next";
import { Lexend, Inter } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/layout/Preloader";
import MainHeader from "@/components/layout/MainHeader";
import MainFooter from "@/components/layout/MainFooter";
import ScrollToTop from "@/components/layout/ScrollToTop";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.uvadrivingcourse.com"),
  title: {
    default: "Uva Driving Course in London....",
    template: "%s | Uva Driving Course",
  },
  description:
    "At Uva Driving Course, we take pride in a rich history of shaping safe and responsible drivers since our establishment in 2022. Over the years, we have grown to become a trusted name in London, and our commitment to excellence has remained unwavering.",
  keywords: [
    "Driving school",
    "Driving lessons",
    "Driver training",
    "Driver education",
    "Defensive driving courses",
    "Driving instructor",
    "Learn to drive",
    "Uva Driving School/ Course",
    "London",
    "UK",
    "36 Stoneleigh Rd, Carshalton SM5 1JZ, UK",
  ],
  authors: [{ name: "Uva Driving Course London, Dhruvesh Patel" }],
  creator: "Dhruvesh Patel",
  publisher: "Uva Driving Course",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://www.uvadrivingcourse.com",
    siteName: "Uva Driving Course",
    title: "Uva Driving Course in London....",
    description:
      "At Uva Driving Course, we take pride in a rich history of shaping safe and responsible drivers since our establishment in 2022.",
    images: [
      {
        url: "/assets/images/banner/homebanner1.jpg",
        width: 1200,
        height: 630,
        alt: "Uva Driving Course London",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Uva Driving Course in London....",
    description: "Accelerate Your Skills, Fast-Track Your Confidence on the Road with certified local instructors in London.",
    images: ["/assets/images/banner/homebanner1.jpg"],
  },
  icons: {
    icon: "/assets/images/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lexend.variable} ${inter.variable}`}>
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />

        {/* Legacy Stylesheets in exact cascade order */}
        <link rel="stylesheet" href="/assets/css/font-awesome-all.css" />
        <link rel="stylesheet" href="/assets/css/flaticon.css" />
        <link rel="stylesheet" href="/assets/css/owl.css" />
        <link rel="stylesheet" href="/assets/css/bootstrap.css" />
        <link rel="stylesheet" href="/assets/css/jquery.fancybox.min.css" />
        <link rel="stylesheet" href="/assets/css/animate.css" />
        <link rel="stylesheet" href="/assets/css/color.css" />
        <link rel="stylesheet" href="/assets/css/jquery-ui.css" />
        <link rel="stylesheet" href="/assets/css/nice-select.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
        <link rel="stylesheet" href="/assets/css/responsive.css" />
      </head>
      <body>
        <div className="boxed_wrapper home01_v2">
          <Preloader />
          <MainHeader />
          {children}
          <MainFooter />
          <ScrollToTop />
        </div>
      </body>
    </html>
  );
}
