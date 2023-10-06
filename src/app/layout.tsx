import "./globals.css";
import { Inter } from "next/font/google";
import "../styles/_main.scss";

import { Web3ContextProviderNsfw } from "./web3-stuff/libs/components/Web3ContextProviderNsfw";
import UserPreferencesContextProvider from "../util/mrbeeContext";
import Head from "next/head";
import { Analytics } from "@/components/Analytics";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Travel and Earn | Vacabee App",
  description: "Travel and Earn | Vacabee App |  Join the travel revolution where exclusive experiences are made accessible to everyone.",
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
       <Analytics />
      <body className={inter.className}>
        <Web3ContextProviderNsfw>
          <UserPreferencesContextProvider>
            {children}
          </UserPreferencesContextProvider>
        </Web3ContextProviderNsfw>
      </body>
    </html>
  );
}
