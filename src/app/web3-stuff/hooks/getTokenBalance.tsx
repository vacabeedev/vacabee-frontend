'use client'
import { useEffect, useState } from "react";
import useGetErc20Contract from "./useErc20Contract";
import { IWeb3Context, useWeb3Context } from "../context/Web3Context";
import { BigNumber } from "ethers";

const useGetTokenBalance = () => { // TODO: Fix hook dependencies
  const contract = useGetErc20Contract('dai');
  const { state } = useWeb3Context() as IWeb3Context;
  const [tokenBalance, setTokenBalance] = useState<string | null>(null);

  useEffect(() => {
    if (!contract) return;
    let mounted = true;

    const getTokenBalance = async () => {
      try {
        console.log("CALLED GET TOKEN BALANCE");
        console.log("CONTRACT", await contract.getAddress());
        console.log("user", state.address);
        const decimals: BigNumber = await contract.decimals();
        const response: BigNumber = await contract.balanceOf(state.address);
        
        const wholeToken = BigNumber.from(10).pow(decimals);
        const wholeUnits = response.div(wholeToken);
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
  }, [contract, state, tokenBalance]);

  return { tokenBalance };
};

export default useGetTokenBalance;
