"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useWalletInfo } from "../hooks/useWalletInfo";
import CryptoTickers from "./CryptoTickers";
import WalletInfo from "./WalletInfo";

export function Dashboard() {
  const { isConnected } = useWalletInfo();
  return (
    <>
      {!isConnected ? (
        <ConnectButton />
      ) : (
        <>
          <WalletInfo />
          <CryptoTickers />
        </>
      )}
    </>
  );
}
