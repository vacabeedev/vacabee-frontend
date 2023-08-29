import React from "react";
import { isMobile } from "react-device-detect";
import {
  ConnectionType,
  getHasMetaMaskExtensionInstalled,
} from "../connections";
import { METAMASK_URL } from "../constants";
import { Option } from "./Option";

type ConnectOptionsParams = {
  activeConnectionType: ConnectionType | null;
  isConnectionActive: boolean;
  onActivate: (connectionType: ConnectionType) => void;
  onDeactivate: (connectionType: null) => void;
  closeModal: (e: any) => void;
};

export const ConnectionOptions = ({
  activeConnectionType,
  isConnectionActive,
  onActivate,
  onDeactivate,
  closeModal,
}: ConnectOptionsParams) => {
  function getOptions(isActive: boolean) {
    const hasMetaMaskExtension = getHasMetaMaskExtensionInstalled();

    const isNoOptionActive =
      !isActive || (isActive && activeConnectionType === null);

    const metaMaskOption = hasMetaMaskExtension ? (
      <Option
        isEnabled={
          isNoOptionActive || activeConnectionType === ConnectionType.INJECTED
        }
        isConnected={
          !isNoOptionActive && activeConnectionType === ConnectionType.INJECTED
        }
        connectionType={ConnectionType.INJECTED}
        onActivate={onActivate}
        onDeactivate={onDeactivate}
        closeModal={closeModal}
      />
    ) : (
      <a target="_blank" href={METAMASK_URL}>
        <button className="btn background-white font-bold w-full  px-6 py-5 text-sm outline-none focus:outline-none mr-1 mb-1">
          Install Metamask
        </button>
      </a>
    );

    const coinbaseWalletOption = (
      <Option
        isEnabled={
          isNoOptionActive ||
          activeConnectionType === ConnectionType.COINBASE_WALLET
        }
        isConnected={
          !isNoOptionActive &&
          activeConnectionType === ConnectionType.COINBASE_WALLET
        }
        connectionType={ConnectionType.COINBASE_WALLET}
        onActivate={onActivate}
        onDeactivate={onDeactivate}
        closeModal={closeModal}
      />
    );

    const walletConnectOption = (
      <Option
        isEnabled={
          isNoOptionActive ||
          activeConnectionType === ConnectionType.WALLET_CONNECT
        }
        isConnected={
          !isNoOptionActive &&
          activeConnectionType === ConnectionType.WALLET_CONNECT
        }
        connectionType={ConnectionType.WALLET_CONNECT}
        onActivate={onActivate}
        onDeactivate={onDeactivate}
        closeModal={closeModal}
      />
    );

    return (
      <>
        {!isMobile && (
          <>
            {metaMaskOption}
            {coinbaseWalletOption}
            {walletConnectOption}
          </>
        )}
        {isMobile && walletConnectOption}
      </>
    );
  }

  return <div className="connectors">{getOptions(isConnectionActive)}</div>;
};
