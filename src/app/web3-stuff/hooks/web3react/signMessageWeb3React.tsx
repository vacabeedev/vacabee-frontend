"use client";
import { useState } from "react";
import { useWeb3React } from "@web3-react/core";

const useSignMessage = () => {
  const { provider } = useWeb3React();
  const [loading, setLoading] = useState(false);

  const getSignature = async (message: string) => {
    console.log("GET SIGNATURE CALLED");
    if (!provider || !provider?.getSigner?.()) {
      console.log(provider ? "STATE THERE" : "NO STATE");
      if (provider) {
        console.log("SIGNER", !provider?.getSigner?.());
      } else {
        console.log("NO FUCKING STATE");
      }
      return;
    }
    console.log("SIGNER PRESENT");
    setLoading(true);

    try {
      const signerNotNull = provider?.getSigner?.();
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

  async function getSignatureTimeoutable(dataToSign: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
      const operation = async () => {
          const signature = await getSignature(dataToSign); // potential memory leak
          resolve(signature as string);
      };
  
      const timeoutId = setTimeout(() => {
        try{
          reject(new Error('Operation took too long. Please try again.'));
        }catch{}
      }, 30000); // 30 seconds
  
      operation();
    });
  }

  return { getSignature, getSignatureTimeoutable, loading };
};

export default useSignMessage;
