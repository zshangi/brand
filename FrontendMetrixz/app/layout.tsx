"use client";

import Footer from "../components/Footer";
import Header from "../components/Header";
import LanguageWrapper from "../components/LanguageWrapper";
import ScrollToTop from "../components/ScrollToTop";
import { LanguageProvider } from "../components/LanguageContext";
import "node_modules/react-modal-video/css/modal-video.css";
import "../styles/index.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider>
     <LanguageWrapper/>
      {/* Dynamically set lang based on the selected language */}
      <html lang="en"> {/* You can change "en" dynamically here */}
        <body>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
        </body>
      </html>
    </LanguageProvider>
  );
}
