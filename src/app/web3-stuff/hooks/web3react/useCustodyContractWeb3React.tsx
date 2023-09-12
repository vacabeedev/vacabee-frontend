'use client'
import { Contract } from "ethers";
import { useMemo } from "react";
import ABI from "../../abis/NftCustody.json";
import { useWeb3React } from "@web3-react/core";
import type { Web3Provider } from "@ethersproject/providers"

const nftCustodyAddress = process.env["NEXT_PUBLIC_CUSTODY_CONTRACT_ADDRESS"] as string;

const useNftCustodyContract = () => {
  const { provider } = useWeb3React<Web3Provider>();

  return useMemo(
    () => {
      if(provider?.getSigner?.()) {
        return new Contract(nftCustodyAddress, ABI, provider.getSigner());
      }
    },[provider]
  );
};

export default useNftCustodyContract;
