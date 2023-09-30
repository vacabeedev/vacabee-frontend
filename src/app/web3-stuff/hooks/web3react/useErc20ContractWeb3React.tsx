"use client";
import { Contract } from "ethers";
import { useMemo } from "react";
import ABI from "./../../abis/Erc20.json";
import type { Web3Provider } from "@ethersproject/providers";
import { useWeb3React } from "@web3-react/core";

const daiAddress = process.env["NEXT_PUBLIC_DAI_ADDRESS"] as string;
const usdtAddress = process.env["NEXT_PUBLIC_USDT_ADDRESS"] as string;

const useGetErc20Contract = (address: string) => {
  const { provider } = useWeb3React<Web3Provider>();

  return useMemo(() => {
    if (provider?.getSigner?.()) {
      return new Contract(
        address == "usdt" ? usdtAddress : daiAddress,
        ABI,
        provider.getSigner()
      );
    }
  }, [provider, address]);
};

export default useGetErc20Contract;
