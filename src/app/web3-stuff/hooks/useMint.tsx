"use client";
import { useState } from "react";
import useGetErc20Contract from "./useErc20Contract";
import useErc721Contract from "./useErc721Contract";
import { IWeb3Context, useWeb3Context } from "../context/Web3Context";
import { BigNumber, ethers } from "ethers";

const TRANSACTION_SUCCESS_STATUS_CODE = 1;

const useMint = (tier: number) => {
  const { state } = useWeb3Context() as IWeb3Context;
  const erc20ContractUsdt = useGetErc20Contract("usdt");
  const erc20ContractDai = useGetErc20Contract("dai");
  const erc721Contract = useErc721Contract();
  const [mintLoading, setMintLoading] = useState(false);

  const calculateFinalPriceForDisplay = async (
    tier: number,
    payment_token_address: string
  ): Promise<BigNumber> => {
    if (
      !(payment_token_address == "usdt"
        ? erc20ContractUsdt
        : erc20ContractDai) ||
      !erc721Contract
    ) {
      throw new Error("Contracts not set");
    }

    console.log(
      "BALANCE OF NFTs",
      await erc721Contract.balanceOf(state.address)
    );
    const tierPrice: BigNumber = await erc721Contract.tierPrices(tier);
    const price: BigNumber = tierPrice.div(ethers.constants.WeiPerEther);

    return price;
  };

  const calculateFinalPrice = async (
    tier: number,
    payment_token_address: string
  ): Promise<BigNumber> => {
    if (
      !(payment_token_address == "usdt"
        ? erc20ContractUsdt
        : erc20ContractDai) ||
      !erc721Contract
    ) {
      //console.log(erc20Contract);
      console.log(erc721Contract);
      throw new Error("Contracts not set");
    }

    const erc20Contract =
      payment_token_address == "usdt" ? erc20ContractUsdt : erc20ContractDai;
    // Price calculation
    const decimals: BigNumber = await erc20Contract?.decimals();
    console.log("Decimals:", decimals);

    console.log("TIER:", tier);
    console.log(
      "BALANCE OF NFTs",
      await erc721Contract.balanceOf(state.address)
    );

    const tierPrice: BigNumber = await erc721Contract.tierPrices(tier);
    console.log("PRICE:", tierPrice);

    const price: BigNumber = tierPrice
      .div(ethers.constants.WeiPerEther)
      .mul(BigNumber.from(10).pow(decimals));
    console.log("Final PRICE:", price);

    return price;
  };

  const mint = async (payment_token_address: string) => {
    let mint_status_to_ret = 0;
    if (
      !(payment_token_address == "usdt"
        ? erc20ContractUsdt
        : erc20ContractDai) ||
      !erc721Contract
    ) {
      //console.log(erc20Contract);
      console.log(erc721Contract);
      return mint_status_to_ret;
    }

    console.log("CONTRACTS SET");

    setMintLoading(true);

    try {
      const price = await calculateFinalPrice(tier, payment_token_address);

      const erc20Contract =
        payment_token_address == "usdt" ? erc20ContractUsdt : erc20ContractDai;
      const approveTransaction = await erc20Contract?.approve(
        erc721Contract.address,
        price
      );
      const approveReceipt: ethers.providers.TransactionReceipt =
        await approveTransaction.wait(); // TODO: Add checks for these
      if (approveReceipt.status != TRANSACTION_SUCCESS_STATUS_CODE) {
        // TODO: Handle failure
      }

      const mintTransaction = await erc721Contract.mint(
        state.address,
        tier,
        await erc20Contract?.symbol()
      );
      const mintReceipt: ethers.providers.TransactionReceipt =
        await mintTransaction.wait(); // TODO: Add checks for these

      if (mintReceipt.status != TRANSACTION_SUCCESS_STATUS_CODE) {
        // TODO: Handle failure
        console.log("MINT STATUS IN MINT:" + mintReceipt.status);
      }

      mint_status_to_ret = mintReceipt.status ? mintReceipt.status : 0;
    } catch (error) {
      console.log("ERORCINA ZA NEKU TX", error);
    } finally {
      setMintLoading(false);
    }

    return mint_status_to_ret;
  };

  return {
    mint,
    mintLoading,
    calculateFinalPriceForDisplay,
    erc20ContractDai,
    erc20ContractUsdt,
    erc721Contract,
  };
};

export default useMint;
