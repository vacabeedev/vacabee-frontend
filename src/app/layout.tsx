import "./globals.css";
import { Inter } from "next/font/google";
import "../styles/_main.scss";

import { Web3ContextProviderNsfw } from "./web3-stuff/libs/components/Web3ContextProviderNsfw";
import UserPreferencesContextProvider from "../util/mrbeeContext";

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
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1, maximum-scale=1"
      />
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
