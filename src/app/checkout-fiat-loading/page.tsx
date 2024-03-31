"use client";
import "../../styles/pages/_sign-up.scss";
import "../../styles/_button.scss";
import { useEffect } from "react";

import { getAxiosConfig, shouldUserHaveAccess, validateToken } from "@/util/auth";
import { useRouter } from "next/navigation";
import { LoadingPayment } from "@/components/LoadingPayment";
import axios from "axios";

type WindowWithDataLayer = Window & {
  dataLayer: Record<string, any>[];
};

declare const window: WindowWithDataLayer;

let emailTmp = "";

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

  let paymentType =
    params && params.searchParams && params.searchParams.type
      ? params.searchParams.type
      : 0;

  let anonymous =
    params && params.searchParams && params.searchParams.anonymous
      ? true
      : false;

  const paymentIntent =
    params && params.searchParams && params.searchParams.payment_intent
      ? params.searchParams.payment_intent
      : null;

  useEffect(() => {
    let allok = false;

    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if (!anonymous) {
        if (!(validateTokenData && validateTokenData.tokenValid)) {
          router.push("/sign-in");
        } else if (shouldUserHaveAccess(validateTokenData) && paymentType != "UPGRADE_TIER") {
          router.push("/home");
        } else {
          emailTmp = validateTokenData.email;
          if (redirectStatus && redirectStatus == "failed") {
            let lastTier = -1;
            try {
              const response = await axios.get(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-user-tier-payment-intent`,
                getAxiosConfig(15000)
              );

              if (response.status == 200) {
                lastTier = response.data.tier;
              }
            } catch { }

            allok = true;
            if (lastTier > -1 && lastTier <= 3) {
              router.push(`/checkout?tier=${lastTier}`);
            } else {
              router.push(`/checkout?tier=0`);
            }
          }
        }
      }
    };
    validateTokenTemp();

    const makePaymentStatusFetch = async () => {
      try {
        if (!paypalIntent) {
          const response = !anonymous ? await axios.get(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/get-payment-status-web2/${paymentType}`,
            getAxiosConfig(15000)
          ) : await axios.get(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-special-payment-status-web2/${paymentIntent}`,
            getAxiosConfig(15000)
          );;
          switch (response.data.payment_status) {
            case "succeeded":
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
            case "init":
              break;
            case "refund_needed":
              allok = true;
              router.push("/checkout-error");
              break;
          }
        } else {
          const response = !anonymous ? await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-payment-status-web2-paypal/${paymentType}`,
            { paypalIntent: paypalIntent },
            getAxiosConfig(15000)
          ) : await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-payment-status-web2-paypal-sign-up`,
            { paypalIntent: paypalIntent },
            getAxiosConfig(15000)
          );
          switch (response.data.payment_status) {
            case "succeeded":
              allok = true;
              if (!anonymous) {
                router.push("/home");
              } else {
                router.push("/thank-you-special");
              }
              break;
            case "init":
              break;
            default:
              allok = true;
              router.push("/checkout-error");
              break;
          }
        }
      } catch { }

      if (!allok) {
        setTimeout(makePaymentStatusFetch, 2000);
      }
    };

    setTimeout(makePaymentStatusFetch, 100);
  }, [router]);

  return <LoadingPayment />;
}
