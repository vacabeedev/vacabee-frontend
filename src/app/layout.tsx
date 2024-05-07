import "./globals.css";
import { Inter } from "next/font/google";
import "../styles/_main.scss";

import { Web3ContextProviderNsfw } from "./web3-stuff/libs/components/Web3ContextProviderNsfw";
import UserPreferencesContextProvider from "../util/mrbeeContext";
import Head from "next/head";
import { Analytics } from "@/components/Analytics";
import Script from "next/script";
import { CookieBanner } from "@/components/CookieBanner";
import { background } from "@chakra-ui/react";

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
  
    
     
  <Script id="google-analytics" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'Script','dataLayer','GTM-KX9DCSZ');`}
        </Script>
        {/* <Script id="spiffy-pop-up">
          {`"use strict";!function(i,t){var f=t.spiffy=t.spiffy||[];if(!f.init){
if(f.invoked)return void(t.console&&console.error&&console.warn("Spiffy Elements included twice."))
;f.invoked=!0,f.methods=["identify","config","debug","off","on"],f.factory=function(i){
return function(){var t=Array.prototype.slice.call(arguments);return t.unshift(i),f.push(t),f}},
f.methods.forEach(function(i){spiffy[i]=f.factory(i)}),f.load=function(t,f){if(!spiffy.ACCOUNT){
spiffy.ACCOUNT=t,spiffy.DOMAIN=f;var e=i.createElement("script");e.type="text/javascript",
e.async=!0,e.crossorigin="anonymous",e.src="https://js.static.spiffy.co/spiffy.js?a="+t
;var n=i.getElementsByTagName("script")[0];n.parentNode.insertBefore(e,n)}}}}(document,window),
spiffy.SNIPPET_VERSION="1.1.0";
spiffy.config({
    popupEnabled: true,
    hideSidebar: false,
})
spiffy.load("vacabee");`}
        </Script> */}
        <Analytics /> 
    
      <body className={inter.className} >
        <Web3ContextProviderNsfw>
          <UserPreferencesContextProvider>
            {children}
            <CookieBanner/>
          </UserPreferencesContextProvider>
        </Web3ContextProviderNsfw>
      </body>
    </html>
  );
}
