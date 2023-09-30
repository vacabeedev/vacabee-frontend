"use client";
import { useState } from "react";
import { IWeb3Context, useWeb3Context } from "../context/Web3Context";
import { ethers } from "ethers";

const useSignMessage = () => {
  const { state } = useWeb3Context() as IWeb3Context;
  const [loading, setLoading] = useState(false);

  const getSignature = async (message: string) => {
    console.log("GET SIGNATURE CALLED");
    if (!state || !state.signer) {
      console.log(state ? "STATE THERE" : "NO STATE");
      if (state) {
        console.log("SIGNER", state.signer);
      } else {
        console.log("NO FUCKING STATE");
      }
      return;
    }
    console.log("SIGNER PRESENT");
    setLoading(true);

    try {
      const signerNotNull =
        state.signer as any as ethers.providers.JsonRpcSigner;
      console.log("SIGNER ADDR", await signerNotNull.getAddress());
      console.log(message);
      const signature = await signerNotNull.signMessage(message);
      console.log(signature);
      return signature;
    } catch {
    } finally {
      setLoading(false);
    }
  };

  return { getSignature, loading };
};

export default useSignMessage;
