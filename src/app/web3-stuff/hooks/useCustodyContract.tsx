"use client";
import { Contract } from "ethers";
import { useMemo } from "react";
import { IWeb3Context, useWeb3Context } from "../context/Web3Context";
import ABI from "../abis/NftCustody.json";

const nftCustodyAddress = process.env[
  "NEXT_PUBLIC_CUSTODY_CONTRACT_ADDRESS"
] as string;

const useNftCustodyContract = () => {
  const { state } = useWeb3Context() as IWeb3Context;

  return useMemo(
    () => state.signer && new Contract(nftCustodyAddress, ABI, state.signer),
    [state.signer]
  );
};

export default useNftCustodyContract;
