'use client'
import { Contract } from "ethers";
import { useMemo } from "react";
import ABI from "../../abis/Erc721.json";
import type { Web3Provider } from "@ethersproject/providers"
import { useWeb3React } from "@web3-react/core";

const erc721address = "0x068e750729b8671235d866a8fd38C61BE3eb2C3e"; // Minnies

const useErc20Contract = () => { // TODO: Add address parameter here
  const { provider } = useWeb3React<Web3Provider>();

  return useMemo(
    () => {
      if (provider?.getSigner?.()) {
        return new Contract(erc721address, ABI, provider.getSigner())
      }
    },
    [provider]
  );
};

export default useErc20Contract;
