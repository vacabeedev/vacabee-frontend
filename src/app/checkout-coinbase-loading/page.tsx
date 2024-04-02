"use client";
import "../../styles/pages/_sign-up.scss";
import "../../styles/_button.scss";
import { useEffect } from "react";

import { getAxiosConfig, getTokenLocalStorage, shouldUserHaveAccess, validateToken } from "@/util/auth";
import { useRouter } from "next/navigation";
import { LoadingCoinbase } from "@/components/LoadingCoinbase";
import axios from "axios";

type WindowWithDataLayer = Window & {
  dataLayer: Record<string, any>[];
};

declare const window: WindowWithDataLayer;

let emailTmp = "";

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

  let paymentType =
    params && params.searchParams && params.searchParams.type
      ? params.searchParams.type
      : 0;

  let anonymous =
    params && params.searchParams && params.searchParams.anonymous
      ? true
      : false;
      
  const returnUrl =    
    (params && params.searchParams && params.searchParams.returnUrl
      ? `?returnUrl=${params.searchParams.returnUrl}`
      : "");

  useEffect(() => {
    let allok = false;

    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if (!anonymous) {
        if (!(validateTokenData && validateTokenData.tokenValid)) {
          router.push("/sign-in" + encodeURI(returnUrl));
        } else if (shouldUserHaveAccess(validateTokenData) && paymentType != "UPGRADE_TIER") {
          router.push("/home");
        } else {
          emailTmp = validateTokenData.email;
        }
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

        const response = !anonymous ? await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/coinbase-charge/status/${coinbaseIntentId}`,
          getAxiosConfig(15000)
        ) : await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/coinbase-charge-sign-up/status/${coinbaseIntentId}`,
          getAxiosConfig(15000)
        );

        switch (response.data.status) {
          case "completed":
            allok = true;

            try {
              window.dataLayer.push({
                'packagename': tier == 0 ? 'standard' : (tier == 1 ? 'premium' : 'first'),
                'event': 'purchase'
              });
            } catch (error1: any) { console.log('GA ERROR:'); console.log(error1); }

            if (!anonymous || paymentType == "UPGRADE_TIER") {
              router.push("/home");
            } else {
              router.push("/thank-you-special");
            }
            break;
          case "incomplete":
            break;
          case "refund_needed":
            allok = true;
            router.push("/checkout-error");
            break;
        }
      } catch { }

      if (!allok) {
        setTimeout(makePaymentStatusFetch, 2000);
      }
    };

    setTimeout(makePaymentStatusFetch, 100);
  }, [router]);

  return <LoadingCoinbase />;
}
