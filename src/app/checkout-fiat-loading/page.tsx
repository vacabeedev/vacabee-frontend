"use client";
import "../../styles/pages/_sign-up.scss";
import "../../styles/_button.scss";
import { useEffect } from "react";

import { getToken, validateToken } from "@/util/auth";
import { useRouter } from "next/navigation";
import { LoadingPayment } from "@/components/LoadingPayment";
import axios from "axios";
import { wonGhlOpportunity } from "@/util/ghl";

type WindowWithDataLayer = Window & {
  dataLayer: Record<string, any>[];
};

declare const window: WindowWithDataLayer;

export default function CheckoutFiatLoading(params: any) {
  const router = useRouter();

  const redirectStatus =
    params && params.searchParams && params.searchParams.redirect_status
      ? params.searchParams.redirect_status
      : null;

  const sourceType =
    params && params.searchParams && params.searchParams.source_type
      ? params.searchParams.source_type
      : null;

  const paypalIntent =
    params && params.searchParams && params.searchParams.paypalIntent
      ? params.searchParams.paypalIntent
      : null;

  let tier =
    params && params.searchParams && params.searchParams.tier
      ? params.searchParams.tier
      : 0;
      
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
      } else {
        emailTmp = validateTokenData.email;
        if (redirectStatus && redirectStatus == "failed") {
          let lastTier = -1;
          try {
            const response = await axios.get(
              `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-user-tier-payment-intent`,
              {
                timeout: 5000,
                headers: { "x-access-token": getToken() },
              }
            );

            if (response.status == 200) {
              lastTier = response.data.tier;
            }
          } catch {}

          allok = true;
          if (lastTier > -1 && lastTier < 3) {
            router.push(`/checkout-fiat?tier=${lastTier}`);
          } else {
            router.push(`/membership`);
          }
        }
      }
    };
    validateTokenTemp();

    const makePaymentStatusFetch = async () => {
      try {
        if (!paypalIntent) {
          const response = await axios.get(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/get-payment-status-web2`,
            {
              timeout: 5000,
              headers: { "x-access-token": getToken() },
            }
          );
          switch (response.data.payment_status) {
            case "succeeded":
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
            case "init":
              break;
            case "refund_needed":
              allok = true;
              router.push("/checkout-error");
              break;
          }
        } else {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-payment-status-web2-paypal`,
            { paypalIntent: paypalIntent },
            {
              timeout: 5000,
              headers: { "x-access-token": getToken() },
            }
          );
          switch (response.data.payment_status) {
            case "succeeded":
              allok = true;
              router.push("/home");
              break;
            case "init":
              break;
            default:
              allok = true;
              router.push("/checkout-error");
              break;
          }
        }
      } catch {}

      if (!allok) {
        setTimeout(makePaymentStatusFetch, 2000);
      }
    };

    setTimeout(makePaymentStatusFetch, 100);
  }, [router]);

  return <LoadingPayment />;
}
