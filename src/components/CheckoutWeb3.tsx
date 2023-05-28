'use client';

import Image from "next/image";
import tierStandard from "../public/images/vacabee-standard.png";
import tierPremium from "../public/images/vacabee-premium.png";
import tierFirst from "../public/images/vacabee-first.png";
import "../styles/components/_checkout-web3.scss";
import "../styles/_button.scss";

import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Text,
} from "@chakra-ui/react";
import { IWeb3Context, useWeb3Context } from "../app/web3-stuff/context/Web3Context";
import useSignMessage from '../app/web3-stuff/hooks/signMessage';
import useMint from '../app/web3-stuff/hooks/useMint';
import { validateToken } from '@/util/auth';
import { useRouter } from 'next/navigation'

const GoerliChainId = 5;
let priceCalculated = false;

export const CheckoutWeb3 = (params: any) => {
  const tier = (params && params.tier) ? params.tier : 0;

  const {
    state: { isAuthenticated, address, currentChain },
  } = useWeb3Context() as IWeb3Context;

  const router = useRouter();  
	const [isWeb3, setIsWeb3] = useState(false);

  const { getSignature, loading } = useSignMessage();
  const { mint, mintLoading, mintStatus, calculateFinalPrice, erc20Contract, erc721Contract } = useMint(tier);

  if(!priceCalculated){
    try{ 
      if (erc20Contract && erc721Contract) {
        calculateFinalPrice(tier).then((data)=>{
          setValueWithCurrency(data + ' DAI');
          priceCalculated = true;
        });
      }
    }
    catch{}
  }

  useEffect(() => {
    const validateTokenTemp = async () => {
      const validateTokenData = await validateToken();
      if(validateTokenData && validateTokenData.tokenValid && !validateTokenData.hasNft){
        setIsWeb3(validateTokenData.isWeb3);
      }
      else if(validateTokenData && validateTokenData.tokenValid && validateTokenData.hasNft){
        router.push('/home');
      }else{
        router.push("/sign-in");
      }
    }
    validateTokenTemp();
  },[router]);

  const correctNetwork = useMemo(() => {
    return currentChain === GoerliChainId;
  }, [currentChain]);

  // const handleSubmit = async (e: any) => {
  //   e.preventDefault();
  //   const email = await getTokenEmailOnBackend();
  //   if (email.trim() === "") return;
  //   await getSignature(email);
  // };

  const handleMint = async (e: any) => {
    e.preventDefault();

    if (!isAuthenticated) return;
    await mint();
    if(mintStatus != 1){

    }else{
      router.push('/home');
    }
  }

	const [valueWithCurrency, setValueWithCurrency] = useState("");


	const daiClick = async (e:any) => {
		e.preventDefault();
    if(tier == 0){
      setValueWithCurrency('0.001 DAI');
    }
    else if(tier == 1){
      setValueWithCurrency('0.002 DAI');
    }
    else if(tier == 2){
      setValueWithCurrency('0.003 DAI');
    }
	};

  
	const usdtClick = async (e:any) => {
		e.preventDefault();
    if(tier == 0){
      setValueWithCurrency('0.005 USDT');
    }
    else if(tier == 1){
      setValueWithCurrency('0.010 USDT');
    }
    else if(tier == 2){
      setValueWithCurrency('0.015 USDT');
    }
	};

  return (
    <div className="checkout ">
      <h1 className="checkout--title text-2xl font-bold mb-4">
        Crypto Payments Options
      </h1>   
      <div className="checkout--heading  p-5  flex justify-around  align-middle items-center rounded-3xl mx-12 bg-gradient-to-r from-yellow-100 via-yellow-300 to-yellow-500    ">
          <div className="checkout--tier  ">
            
            { tier == 0 ?   
            <>
              <h2 className="font-bold">Standard Boarding Pass</h2>

              <Image
                className={mintLoading ? "mx-auto rotate-6   animate-pulse": "mx-auto rotate-6  hover:scale-110"}
                src={tierStandard}
                width={300}
                height={250}
                alt="Logo Vacabee"
              />
            </> : null }

            
            { tier == 1 ?   
            <>
              <h2 className="font-bold">Premium Boarding Pass</h2>

              <Image
                className={mintLoading ? "mx-auto rotate-6   animate-pulse": "mx-auto rotate-6  hover:scale-110"}
                src={tierPremium}
                width={300}
                height={250}
                alt="Logo Vacabee"
              />
            </> : null }

            
            { tier == 2 ?   
            <>
              <h2 className="font-bold">First Boarding Pass</h2>

              <Image
                className={mintLoading ? "mx-auto rotate-6   animate-pulse": "mx-auto rotate-6  hover:scale-110"}     
                src={tierFirst}
                width={300}
                height={250}
                alt="Logo Vacabee"
              />
            </> : null }

          </div>
          <div className="checkout--price  text-center">
            <h2 className="">You are about to pay.</h2>

            {correctNetwork ?
                <>
                  <h1 className="font-bold border my-2 p-2  rounded-xl drop-shadow-xl bg-white text-xl">
                    {valueWithCurrency}
                  </h1>
                <div className="checkout--buttons flex justify-center">
                  <button onClick={daiClick} className="checkout--btn3 font-bold m-2 drop-shadow-xl border ">DAI</button>
                  <button onClick={usdtClick} className="checkout--btn3 font-bold m-2 drop-shadow-xl border">USDT</button>
                </div>
              </>
              : null
            }
            
            {correctNetwork ?
              <Button onClick={handleMint} isLoading={loading || mintLoading} className="btn  drop-shadow-xl border">Mint NFT</Button>
              : <Text color="red.400">Please switch to Göerli Testnet</Text>
            }
           
          </div>
      </div>
    </div>
  );
};