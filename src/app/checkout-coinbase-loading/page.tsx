"use client";
import "../../styles/pages/_sign-up.scss";
import "../../styles/_button.scss";
import { useEffect } from "react";

import { getToken, validateToken } from "@/util/auth";
import { useRouter } from "next/navigation";
import { LoadingCoinbase } from "@/components/LoadingCoinbase";
import axios from "axios";

type WindowWithDataLayer = Window & {
  dataLayer: Record<string, any>[];
};

declare const window: WindowWithDataLayer;

export default function CheckoutCoinbaseLoading(params: any) {
  const router = useRouter();

  let tier =
    params && params.searchParams && params.searchParams.tier
      ? params.searchParams.tier
      : 0;

  const coinbaseIntentId =
    params && params.searchParams && params.searchParams.coinbaseIntentId
      ? params.searchParams.coinbaseIntentId
      : null;
  
  let oppGhl =
  params && params.searchParams && params.searchParams.oppGhl
    ? params.searchParams.oppGhl
    : 0;

  useEffect(() => {
    let allok = false;

    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if (!(validateTokenData && validateTokenData.tokenValid)) {
        router.push("/sign-in");
      } else if (
        validateTokenData &&
        validateTokenData.tokenValid &&
        validateTokenData.hasNft
      ) {
        router.push("/home");
      }
    };
    validateTokenTemp();

    const makePaymentStatusFetch = async () => {
      try {
        // const response = await axios.get(
        //   `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/get-payment-status-web2`,
        //   {
        //     timeout: 5000,
        //     headers: { "x-access-token": getToken() },
        //   }
        // );

        // switch (response.data.payment_status) {
        //   case "succeeded":
        //     allok = true;
        //     router.push("/home");
        //     break;
        //   case "init":
        //     break;
        //   case "refund_needed":
        //     allok = true;
        //     router.push("/checkout-error");
        //     break;
        // }

        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/coinbase-charge/status/${coinbaseIntentId}`,
          {
            timeout: 5000,
            headers: { "x-access-token": getToken() },
          }
        );

        switch (response.data.status) {
          case "completed":
            allok = true;

            try{
              window.dataLayer.push({
                'packagename': tier == 0 ? 'standard' : (tier == 1 ? 'premium' : 'first'), 
                'event': 'purchase'
                });
            }catch(error1:any){console.log('GA ERROR:');console.log(error1);}

            try{
              const responseGHLoppor = await axios.put(
                `https://rest.gohighlevel.com/v1/pipelines/Jp67ptqFVjAzWX1DHxrS/opportunities/${oppGhl}`,
                {
                  status: 'won'
                },
                { 
                  headers: {
                    'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJsb2NhdGlvbl9pZCI6IlVoSlRweUU0VG14amF1Vlpadkl6IiwiY29tcGFueV9pZCI6ImhESjdSQ05qcDBrWVREQ2hiZzA4IiwidmVyc2lvbiI6MSwiaWF0IjoxNjk1MjQ1OTgxMzM1LCJzdWIiOiJ1c2VyX2lkIn0.p-gYnljBf8Vd_YEfVkTClCu42JDlDcXXlo8ZZlcaQeA`
                    //'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GHL_BEARER}`,
                  },
                  timeout: 5000
                }
              );
            }catch{}

            router.push("/home");
            break;
          case "incomplete":
            break;
          case "refund_needed":
            allok = true;
            router.push("/checkout-error");
            break;
        }
      } catch {}

      if (!allok) {
        setTimeout(makePaymentStatusFetch, 2000);
      }
    };

    setTimeout(makePaymentStatusFetch, 100);
  }, [router]);

  return <LoadingCoinbase />;
}
