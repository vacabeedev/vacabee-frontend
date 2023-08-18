import "./globals.css";
import { Inter } from "next/font/google";
import "../styles/_main.scss";

import { Web3ContextProviderNsfw } from "./web3-stuff/libs/components/Web3ContextProviderNsfw";
import UserPreferencesContextProvider from "../util/mrbeeContext";
import Head from "next/head";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Travel and Earn | Vacabee",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />
      </Head>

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
