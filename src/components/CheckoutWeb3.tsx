'use client';

import Image from "next/image";
import tierStandard from "../public/images/vacabee-standard.png";
import tierPremium from "../public/images/vacabee-premium.png";
import tierFirst from "../public/images/vacabee-first.png";
import "../styles/components/_checkout-web3.scss";
import "../styles/_button.scss";

import { useMemo, useState } from "react";
import {
  Button,
  Text,
} from "@chakra-ui/react";
//import { IWeb3Context, useWeb3Context } from "../app/web3-stuff/context/Web3Context";
//import useSignMessage from '../app/web3-stuff/hooks/signMessage';
import useSignMessage from '../app/web3-stuff/hooks/web3react/signMessageWeb3React';
import useMint from '../app/web3-stuff/hooks/web3react/useMintWeb3React';
import { useRouter } from 'next/navigation'
import axios from "axios";
import { getToken } from '@/util/auth';
import { useWeb3React } from "@web3-react/core";

let priceCalculated = false;

export const CheckoutWeb3 = (objectIn: any) => {
  const tier = objectIn.obj1.tier; //TODO:
  const referralId = objectIn.obj1.referralId; //TODO:

  const chainIdNetwork = process.env.NEXT_PUBLIC_CHAIN_ID;

  const {
    isActive, account, chainId 
  } = useWeb3React();

  const router = useRouter();  

  const { getSignature, loading } = useSignMessage();
  const { mint, mintLoading, calculateFinalPriceForDisplay, 
    erc20ContractDai, erc20ContractUsdt, erc721Contract } = useMint(tier);

  const [chosenToken, setChosenToken] = useState('dai');

  if(!priceCalculated){
    try{ 
      if (erc20ContractDai && erc721Contract) {
        calculateFinalPriceForDisplay(tier, chosenToken).then((data)=>{
          setValueWithCurrency(data + ' DAI');
          priceCalculated = true;
        });
      }
    }
    catch{}
  }
  
  const correctNetwork = useMemo(() => {
    return chainId == chainIdNetwork;
  }, [chainId, chainIdNetwork]);

  // const handleSubmit = async (e: any) => {
  //   e.preventDefault();
  //   const email = await getTokenEmailOnBackend();
  //   if (email.trim() === "") return;
  //   await getSignature(email);
  // };

  const handleMint = async (e: any) => {
    e.preventDefault();

    if (!isActive) return;
    if((await mint(chosenToken)) != 1){

    }else{      
      try{
        if(referralId){
          const requestBody = {
            referral: referralId
          };
          const response = await axios.put(
              `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/add-referral`,
              requestBody,
              {
                  timeout: 5000,
                  headers:{"x-access-token":getToken()}
              }
          );
        }
      }
      catch{}
      
      router.push('/home');
    }
  }

	const [valueWithCurrency, setValueWithCurrency] = useState("");


	const daiClick = async (e:any) => {
		e.preventDefault();
    setChosenToken('dai');
    try{ 
      if (erc20ContractDai && erc721Contract) {
        calculateFinalPriceForDisplay(tier, chosenToken).then((data)=>{
          setValueWithCurrency(data + ' DAI');
        });
      }
    }
    catch{}
	};

  
	const usdtClick = async (e:any) => {
		e.preventDefault();
    
    setChosenToken('usdt');
    try{ 
      if (erc20ContractDai && erc721Contract) {
        calculateFinalPriceForDisplay(tier, chosenToken).then((data)=>{
          setValueWithCurrency(data + ' USDT');
        });
      }
    }
    catch{}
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
              : <Text color="red.400">Please switch to correct network.</Text>
            }
           
          </div>
      </div>
    </div>
  );
};