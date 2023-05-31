'use client'
import { useState } from "react";
import useGetErc20Contract from "./useErc20Contract";
import useErc721Contract from "./useErc721Contract";
import { IWeb3Context, useWeb3Context } from "../context/Web3Context";
import { TransactionReceipt } from "ethers";

const TRANSACTION_SUCCESS_STATUS_CODE = 1;

const useMint = (tier: number) => {
  const { state } = useWeb3Context() as IWeb3Context;
  const erc20Contract = useGetErc20Contract();
  const erc721Contract = useErc721Contract();
  const [mintLoading, setMintLoading] = useState(false);
  const [mintStatus, setMintStatus] = useState(0);

  const calculateFinalPriceForDisplay = async (tier: number): Promise<bigint> => {
      if (!erc20Contract || !erc721Contract) {
        throw new Error("Contracts not set");
      };

      console.log("BALANCE OF NFTs", await erc721Contract.balanceOf(state.address));
      const tierPrice: bigint = await erc721Contract.tierPrices(BigInt(tier));
      const price: bigint = (tierPrice / (10n ** 18n));  

      return price;
  }

  const calculateFinalPrice = async (tier: number): Promise<bigint> => {
    if (!erc20Contract || !erc721Contract) {
      console.log(erc20Contract);
      console.log(erc721Contract);
      throw new Error("Contracts not set");
    };

      // Price calculation
      const decimals: bigint = await erc20Contract.decimals();
      console.log("Decimals:", decimals);

      console.log("TIER:", tier);
      console.log("BALANCE OF NFTs", await erc721Contract.balanceOf(state.address));

      const tierPrice: bigint = await erc721Contract.tierPrices(BigInt(tier));
      console.log("PRICE:", tierPrice);
      
      const price: bigint = (tierPrice / (10n ** 18n)) * (10n ** decimals);  
      console.log("Final PRICE:", price);

      return price;
  }

  const mint = async () => {
    if (!erc20Contract || !erc721Contract) {
      console.log(erc20Contract);
      console.log(erc721Contract);
      return
    };

    console.log("CONTRACTS SET");

    setMintLoading(true);

    try {
      const price = await calculateFinalPrice(tier);
      
      const approveTransaction = await erc20Contract.approve(await erc721Contract.getAddress(), price);
      const approveReceipt: TransactionReceipt = await approveTransaction.wait(); // TODO: Add checks for these
      if (approveReceipt.status != TRANSACTION_SUCCESS_STATUS_CODE) {
        // TODO: Handle failure
      }

      setMintStatus(approveReceipt.status || 0);
      
      const mintTransaction = await erc721Contract.mint(state.address, tier, await erc20Contract.symbol());
      const mintReceipt: TransactionReceipt = await mintTransaction.wait(); // TODO: Add checks for these
      if (mintReceipt.status != TRANSACTION_SUCCESS_STATUS_CODE) {
        // TODO: Handle failure
      }
      
      setMintStatus(approveReceipt.status || 0);

    } catch (error) {
      console.log("ERORCINA ZA NEKU TX", error);
    } finally {
      setMintLoading(false);
    }
  };

  return { mint, mintLoading, mintStatus, calculateFinalPriceForDisplay, erc20Contract, erc721Contract};
};

export default useMint;
