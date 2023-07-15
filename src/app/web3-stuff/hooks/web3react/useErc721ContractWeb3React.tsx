'use client'
import { Contract } from "ethers";
import { useMemo } from "react";
import ABI from "../../abis/Erc721.json";
import { useWeb3React } from "@web3-react/core";

const erc721Address = "0x068e750729b8671235d866a8fd38C61BE3eb2C3e"; // dai

const useErc20Contract = () => { // TODO: Add address parameter here
  const { provider } = useWeb3React();

  return useMemo(
    () => provider?.getSigner?.() && new Contract(erc721Address, ABI, provider?.getSigner?.()),
    [provider?.getSigner?.()]
  );
};

export default useErc20Contract;
