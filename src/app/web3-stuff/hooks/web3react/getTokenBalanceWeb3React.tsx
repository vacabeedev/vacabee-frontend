'use client'
import { useEffect, useState } from "react";
import useGetErc20Contract from "./useErc20ContractWeb3React";
import { useWeb3React } from "@web3-react/core";

const useGetTokenBalance = () => { // TODO: Fix hook dependencies
  const contract = useGetErc20Contract('dai');
  const { provider, account } = useWeb3React();
  const [tokenBalance, setTokenBalance] = useState<string | null>(null);

  useEffect(() => {
    if (!contract) return;
    let mounted = true;

    const getTokenBalance = async () => {
      try {
        console.log("CALLED GET TOKEN BALANCE");
        console.log("CONTRACT", await contract.getAddress());
        console.log("user", account);
        const decimals: bigint = await contract.decimals();
        const response: bigint = await contract.balanceOf(account);
        
        const wholeToken = 10n ** decimals;
        const wholeUnits = response / (wholeToken);
        // TODO: Set the 2 decimals as well
        setTokenBalance(wholeUnits.toString());
        console.log(tokenBalance);
      } catch (error) {
        console.log("ERORCINA", error);
      }
    };

    if (mounted) {
      getTokenBalance();
    }

    return () => {
      mounted = false;
    };
  }, [contract, account, tokenBalance]);

  return { tokenBalance };
};

export default useGetTokenBalance;
