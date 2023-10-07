"use client";
import "../../styles/pages/_sign-up.scss";
import "../../styles/_button.scss";
import { useEffect } from "react";

import { getToken, validateToken } from "@/util/auth";
import { useRouter } from "next/navigation";
import { LoadingCoinbase } from "@/components/LoadingCoinbase";
import axios from "axios";
import { wonGhlOpportunity } from "@/util/ghl";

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

  let emailTmp = "";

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
      }else{
        emailTmp = validateTokenData.email;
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
              await wonGhlOpportunity(oppGhl, emailTmp);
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
