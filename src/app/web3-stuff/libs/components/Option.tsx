import React from "react";
import "../../../../styles/_button3.scss";
import Image from "next/image";

import metamaskIcon from "../../../../public/icons/metamaskW.png";
import coinbaseIcon from "../../../../public/icons/coinbaseW.png";
import trustwalletIcon from "../../../../public/icons/trust.png";
import walletconnectIcon from "../../../../public/icons/walletconnectW.png";

import {
  ConnectionType,
  getConnection,
  switchNetwork,
  tryActivateConnector,
  tryDeactivateConnector,
} from "../connections";
import { saveWalletConnectionType } from "@/util/auth";

export const Option = ({
  isEnabled,
  isConnected,
  connectionType,
  onActivate,
  onDeactivate,
  closeModal,
}: {
  isEnabled: boolean;
  isConnected: boolean;
  connectionType: ConnectionType;
  onActivate: (connectionType: ConnectionType) => void;
  onDeactivate: (connectionType: null) => void;
  closeModal: (e: any) => void;
}) => {

  const chainIdNetwork = Number(process.env.NEXT_PUBLIC_CHAIN_ID);

  const onClick = async (e: any) => {
    // if(connectionType === ConnectionType.WALLET_CONNECT){
    //   try{
    //     localStorage.clear();
    //   }catch{}
    // }

    if (isConnected) {
      //console.log("WALLET: is connected");
      const deactivation = await tryDeactivateConnector(
        getConnection(connectionType).connector
      );
      // undefined means the deactivation failed
      if (deactivation === undefined) {
        //console.log("WALLET: deactivation undefined");
        return;
      }
      onDeactivate(deactivation);
      //console.log("WALLET: deactivated");
      return;
    }

    //console.log("WALLET: is not connected");
    const activation = await tryActivateConnector(
      getConnection(connectionType).connector
    );
    //console.log(activation);
    if (!activation) {
      //console.log("WALLET: no activation");
      return;
    }
   
    // try{ 
    //   await switchNetwork(Number(chainIdNetwork), activation); 
    // }catch(error:any){console.log(error);}

    onActivate(activation);
    //console.log("WALLET: activation");
    
    saveWalletConnectionType(connectionType);
    return;
  };

  const waitForConnection = async (e: any) => {
    await onClick(e);
    closeModal(e);
  };

  return (
    <div>
      <button
        className="btn3 rounded-lg px-5 py-2.5 text-center inline-flex items-center mr-2 mb-2 disabled:text-white"
        style={
          connectionType === "WALLET_CONNECT" ? { marginBottom: "10px" } : {}
        }
        onClick={waitForConnection}
        disabled={!isEnabled}
      >
        <Image
          src={
            connectionType === "INJECTED"
              ? metamaskIcon
              : connectionType === "COINBASE_WALLET"
              ? coinbaseIcon
              : walletconnectIcon
          }
          width={25}
          height={25}
          className="ml-1 mr-2"
          alt="backtolanding"
        />
        {
          `${
            isConnected
              ? "Disconnect"
              : connectionType === "INJECTED"
              ? " Metamask"
              : connectionType === "COINBASE_WALLET"
              ? " Coinbase"
              : " WalletConnect"
          } `
          //isConnected ? 'Disconnect' : 'Connect'
        }
      </button>
    </div>
  );
};
