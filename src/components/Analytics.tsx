/* eslint-disable @next/next/no-sync-scripts */
import Head from 'next/head';
import { FC } from 'react';
import Script from 'next/script';

export const Analytics: FC = () => {

  return (
    <>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-4LMH10EHXK" />
        <Script id="google-analytics">
            {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag("js", new Date());
                gtag("config", "G-4LMH10EHXK");
                `}
        </Script>
        <Script src="https://code.jquery.com/jquery-2.2.4.min.js" 
                integrity="sha256-BbhdlvQf/xTY9gja0Dq3HiwQF8LaCRTXxZKRutelT44=" 
                crossOrigin="anonymous"></Script>
        <Script id="google-analytics" strategy="afterInteractive">
            src={` $(function() {
                
                var array = document.querySelectorAll("a");
                for (let i=0; i<array.length; i++) {
                var element = array[i];
                
                if(element.href.includes("#")) {
                    continue;
                }
                
                if(element.href.includes("?")) {
                    element.href = element.href + "&" + window.location.search.substring(1);
                } else {
                    element.href = element.href + window.location.search;
                }    
                }
            });
            `}
        </Script>
        {/* <Script id="google-analytics" strategy="afterInteractive"
            src={`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'Script','dataLayer','GTM-KX9DCSZ');`}></Script> */}

   
  <Script id="google-analytics" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'Script','dataLayer','GTM-KX9DCSZ');`}
        </Script>

    </>
   
  );
};
    