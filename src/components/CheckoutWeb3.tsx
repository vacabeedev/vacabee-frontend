'use client';

import Image from "next/image";
import tierFirst from "../public/images/firstPass-500.png";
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

// import { ethers, getDefaultProvider } from 'ethers'
// import { ERC721_ABI } from '../app/erc20-abi';

// const nftAddress = "0x068e750729b8671235d866a8fd38C61BE3eb2C3e";

// async function priceCalculation(tier: number) {
//   const erc20 = new ethers.Contract(erc20address, erc20, client.getProvider());
//   const erc721 = new ethers.Contract(nftAddress, ERC721_ABI, client.getProvider());

//   const decimals: BigNumber = await erc20.decimals();
//   const nftPrice: BigNumber = await erc721.tierPrices(tier);
//   const finalPrice = nftPrice.div(ethers.constants.WeiPerEther).mul(BigNumber.from(10).pow(decimals));
//   console.log(finalPrice.toString());
// }

// async function handleApprove(address: string) {
//   const provider = getDefaultProvider("goerli");
//   console.log(provider.network);
//   const erc721 = new ethers.Contract(nftAddress, ERC721_ABI, client.getProvider());
//   const erc20 = new ethers.Contract(erc20address, erc20ABI, client.getProvider());
//   await priceCalculation(0);
//   // console.log(await erc20.balanceOf(address));
//   // console.log(await erc20.approve(address, nftAddress, ));
// }


const GoerliChainId = 5;

export const CheckoutWeb3 = (params: any) => {
  const tier = (params && params.tier) ? params.tier : 0;

  const {
    state: { isAuthenticated, address, currentChain },
  } = useWeb3Context() as IWeb3Context;

  const router = useRouter();
  
	const [isWeb3, setIsWeb3] = useState(false);

  const validateTokenTemp = async () => {
    const validateTokenData = await validateToken();
    if(validateTokenData && validateTokenData.tokenValid && !validateTokenData.hasNft){
        setIsWeb3(validateTokenData.isWeb3);

        if(tier == 0){
          setValueWithCurrency('0.001 DAI');
        }
        else if(tier == 1){
          setValueWithCurrency('0.002 DAI');
        }
        else if(tier == 2){
          setValueWithCurrency('0.003 DAI');
        }
    }
    else if(validateTokenData && validateTokenData.tokenValid && validateTokenData.hasNft){
        router.push('/home');
    }else{
      router.push("/sign-in");
    }
  }
  validateTokenTemp();

  const { getSignature, loading } = useSignMessage();
  const { mint, mintLoading } = useMint(tier);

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
                className="mx-auto rotate-12 hover:scale-110"
                src={tierFirst}
                width={300}
                height={250}
                alt="Logo Vacabee"
              />
            </> : null }

            
            { tier == 1 ?   
            <>
              <h2 className="font-bold">Premium Boarding Pass</h2>

              <Image
                className="mx-auto rotate-12 hover:scale-110"
                src={tierFirst}
                width={300}
                height={250}
                alt="Logo Vacabee"
              />
            </> : null }

            
            { tier == 2 ?   
            <>
              <h2 className="font-bold">First Boarding Pass</h2>

              <Image
                className="mx-auto rotate-12 hover:scale-110"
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