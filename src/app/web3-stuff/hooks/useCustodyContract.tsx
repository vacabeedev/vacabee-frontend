'use client'
import { Contract } from "ethers";
import { useMemo } from "react";
import { IWeb3Context, useWeb3Context } from "../context/Web3Context";
import ABI from "../abis/NftCustody.json";

const nftCustodyAddress = "0x2b6B1055AE11b374A076bBeCf1A4468C5cEEeBE2"; // TODO: Config

const useNftCustodyContract = () => { // TODO: Add address parameter here
  const { state } = useWeb3Context() as IWeb3Context;

  return useMemo(
    () => state.signer && new Contract(nftCustodyAddress, ABI, state.signer),
    [state.signer]
  );
};

export default useNftCustodyContract;
