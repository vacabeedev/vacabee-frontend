'use client'
import { Contract } from "ethers";
import { useMemo } from "react";
import ABI from "../../abis/NftCustody.json";
import { useWeb3React } from "@web3-react/core";
import type { Web3Provider } from "@ethersproject/providers"

const nftCustodyAddress = "0x2b6B1055AE11b374A076bBeCf1A4468C5cEEeBE2"; // TODO: Config

const useNftCustodyContract = () => { // TODO: Add address parameter here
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
