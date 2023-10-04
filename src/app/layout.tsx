import "./globals.css";
import { Inter } from "next/font/google";
import "../styles/_main.scss";

import { Web3ContextProviderNsfw } from "./web3-stuff/libs/components/Web3ContextProviderNsfw";
import UserPreferencesContextProvider from "../util/mrbeeContext";

import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieBanner from "@/components/CookieBanner";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Travel and Earn | Vacabee",
  description: "Travel and Earn | Vacabee",
  viewport:
    "width=device-width, initial-scale=1, maximum-scale=1,user-scalable=0",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <GoogleAnalytics
        GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS as string}
      />
      <body className={inter.className}>
        <Web3ContextProviderNsfw>
          <UserPreferencesContextProvider>
            {children}
            <CookieBanner />
          </UserPreferencesContextProvider>
        </Web3ContextProviderNsfw>
      </body>
    </html>
  );
}
