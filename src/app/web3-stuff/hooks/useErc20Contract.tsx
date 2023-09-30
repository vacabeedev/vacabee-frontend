"use client";
import { Contract } from "ethers";
import { useMemo } from "react";
import { IWeb3Context, useWeb3Context } from "../context/Web3Context";
import ABI from "./../abis/Erc20.json";

const daiAddress = process.env["NEXT_PUBLIC_DAI_ADDRESS"] as string; // dai
const usdtAddress = process.env["NEXT_PUBLIC_USDT_ADDRESS"] as string; // usdt

const useGetErc20Contract = (address: string) => {
  const { state } = useWeb3Context() as IWeb3Context;

  return useMemo(
    () =>
      state.signer &&
      new Contract(
        address == "usdt" ? usdtAddress : daiAddress,
        ABI,
        state.signer
      ),
    [state.signer, address]
  );
};

export default useGetErc20Contract;
