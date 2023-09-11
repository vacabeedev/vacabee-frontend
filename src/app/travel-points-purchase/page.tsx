"use client";
import { useRouter } from 'next/navigation';

import { useState } from "react";
import { CoinbaseCommerceButton } from '@iofate/react-coinbase-commerce';
import { getCoinbaseChargeCode } from '../web3-stuff/hooks/getCoinbaseCharge';

export default function TravelPointsPurchase() {

  const router = useRouter();

  const pointsToUsdFactor = 0.0115875;

  const [points, setPoints] = useState(0);
  const [dollars, setDollars] = useState(0);

  const [showCoinbaseButton, setShowCoinbaseButton] = useState(false);
  const [coinbaseChargeId, setCoinbaseChargeId] = useState("");

  function handlePointsChange(event: any) {
    setPoints(event.target.value);
    setDollars(event.target.value * pointsToUsdFactor);
  }

  function handleDollarsChange(event: any) {
    setDollars(event.target.value);
    const pointsValue = Math.ceil(event.target.value / pointsToUsdFactor);
    setPoints(pointsValue);
  }

  async function handleCheckout() {
    const chargeCode = await getCoinbaseChargeCode(dollars);
    setCoinbaseChargeId(chargeCode);
    setShowCoinbaseButton(true);
  }

  return (
    <div>
      <div className="w-full h-full bg-cover bg-center">
        <div>
          <div className="text-center m-2">1 Reward Point = {pointsToUsdFactor}$</div>
          <div className="text-center m-2">Reward Points</div>
          <input
            type="number"
            placeholder="100"
            className="p-2 text-center border  rounded-full w-full placeholder-gray-500"
            name="points"
            value={points}
            onChange={handlePointsChange}
          />
          <div className="text-center m-2">Dollars</div>
          <input
            type="number"
            placeholder="0.125"
            className="p-2 text-center border  rounded-full w-full placeholder-gray-500"
            name="dollars"
            value={dollars}
            onChange={handleDollarsChange}
          />
          <button
            onClick={handleCheckout}
            className="text-center m-2 w-full"
          >
            Proceed to Checkout
          </button>
          <div className='w-full h-full text-center'>
          </div>
        </div>
      </div>
      <div className='coinbaseWrapper'>
        {showCoinbaseButton ? <CoinbaseCommerceButton chargeId={coinbaseChargeId} className='w-full h-full text-center' /> : null}
      </div>
    </div>
  );
}