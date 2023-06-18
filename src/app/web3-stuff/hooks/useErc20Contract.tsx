'use client'
import { Contract } from "ethers";
import { useMemo } from "react";
import { IWeb3Context, useWeb3Context } from "../context/Web3Context";
import ABI from "./../abis/Erc20.json";

const daiAddress = "0x91660a15238A26645DD1a8e23441f32472856d65"; // dai
const usdtAddress = "0xb7160af4f3ea46478f62b088cc411f47df1c9915"; // usdt

const useGetErc20Contract = (address:string) => { // TODO: Add address parameter here
  const { state } = useWeb3Context() as IWeb3Context;

  return useMemo(
    () => state.signer && new Contract(address == 'usdt' ? usdtAddress : daiAddress, ABI, state.signer),
    [state.signer, address]
  );
};

export default useGetErc20Contract;
