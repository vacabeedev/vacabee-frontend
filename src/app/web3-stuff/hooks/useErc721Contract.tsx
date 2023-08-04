'use client'
import { Contract } from "ethers";
import { useMemo } from "react";
import { IWeb3Context, useWeb3Context } from "../context/Web3Context";
import ABI from "../abis/Erc721.json";

const erc721Address = "0x068e750729b8671235d866a8fd38C61BE3eb2C3e"; // dai

const useErc20Contract = () => { // TODO: Add address parameter here
  const { state } = useWeb3Context() as IWeb3Context;

  return useMemo(
    () => state.signer && new Contract(erc721Address, ABI, state.signer),
    [state.signer]
  );
};

export default useErc20Contract;
