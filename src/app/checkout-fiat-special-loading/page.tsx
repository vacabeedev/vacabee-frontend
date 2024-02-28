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

export default function CheckoutFiatSpecialLoading(params: any) {
  const router = useRouter();

  const paymentIntent =
    params && params.searchParams && params.searchParams.payment_intent
      ? params.searchParams.payment_intent
      : null;

  useEffect(() => {
    let allok = false;

    const makePaymentStatusFetch = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/payment/get-special-payment-status-web2/${paymentIntent}`,
          getAxiosConfig(15000)
        );
        switch (response.data.payment_status) {
          case "succeeded":
            allok = true;
            router.push("/thank-you-special");
            break;
          case "init":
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

  return <LoadingPayment />;
}
