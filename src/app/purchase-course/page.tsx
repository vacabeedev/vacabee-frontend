"use client";
import { useState, useEffect } from "react";
import { CoinbaseCommerceButton } from "@iofate/react-coinbase-commerce";
import { getCoinbaseChargeCodeCourse } from "../web3-stuff/hooks/getCoinbaseCharge";

export default function TravelPointsPurchase() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("courseId") || "";
    setCourseId(id);
    setLoading(false);
  }, []);

  const [loading, setLoading] = useState(true);
  const [showCoinbaseButton, setShowCoinbaseButton] = useState(false);
  const [coinbaseChargeId, setCoinbaseChargeId] = useState("");
  const [courseId, setCourseId] = useState("");

  async function handleCheckout() {
    const chargeCode = await getCoinbaseChargeCodeCourse(courseId, "USD");
    setCoinbaseChargeId(chargeCode);
    setShowCoinbaseButton(true);
  }

  return (
    <div>
      <div className="w-full h-full bg-cover bg-center">
        {loading ? (
          <div> LOADING </div>
        ) : (
          <div>
            <div>{courseId}</div>
            <button onClick={handleCheckout} className="text-center m-2 w-full">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
      <div className="coinbaseWrapper">
        {showCoinbaseButton ? (
          <CoinbaseCommerceButton
            chargeId={coinbaseChargeId}
            className="w-full h-full text-center"
          />
        ) : null}
      </div>
    </div>
  );
}
