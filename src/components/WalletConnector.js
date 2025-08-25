import React, { useEffect } from 'react';
import { useAccount, useConnect, useDisconnect, useBalance, useSwitchChain } from 'wagmi';
import { injected } from 'wagmi/connectors';

// Polygon Mainnet details
const POLYGON_CHAIN_ID = 137;

// **NOTE**: The 'network' prop is now passed from App.js
function WalletConnector({ onConnect, network }) {
  const { address, isConnected, chain } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();

  // **CORRECTION**: The balance hook is now disabled if the selected network is Solana.
  const { data: balanceData, isLoading: isBalanceLoading } = useBalance({
    address: address,
    token: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359', // USDC on Polygon
    chainId: POLYGON_CHAIN_ID,
    // Only fetch if connected to Polygon and the selected network is NOT Solana.
    enabled: isConnected && chain?.id === POLYGON_CHAIN_ID && network !== 'solana',
  });

  const isWrongNetwork = isConnected && chain?.id !== POLYGON_CHAIN_ID;

  useEffect(() => {
    if (isConnected && address) {
      onConnect(address);
    } else {
      onConnect(null);
    }
  }, [isConnected, address, onConnect]);

  if (isConnected) {
    return (
      <div className="wallet-connector">
        <div className="wallet-info">
          <div>
            <p className="wallet-address-label">Connected Wallet:</p>
            <p className="wallet-address">
              <strong>{`${address.substring(0, 6)}...${address.substring(address.length - 4)}`}</strong>
            </p>
          </div>
          <div className="balance-display">
            <p className="balance-label">USDC Balance (Polygon)</p>
            <p className="balance-value">
              {/* Display N/A for Solana, as wagmi can't fetch its balance */}
              {network === 'solana' ? 'N/A' : (isWrongNetwork ? 'Wrong Network' : (isBalanceLoading ? 'Fetching...' : parseFloat(balanceData?.formatted || '0').toFixed(2)))}
            </p>
          </div>
        </div>
        <div className="connection-controls">
          {isWrongNetwork && (
            <button onClick={() => switchChain({ chainId: POLYGON_CHAIN_ID })} className="switch-network-button">
              Switch to Polygon
            </button>
          )}
          <button onClick={() => disconnect()} className="disconnect-button">
            Disconnect
          </button>
        </div>
      </div>
    );
  }

  return (
    <button onClick={() => connect({ connector: injected() })} className="connect-button">
      Connect Wallet
    </button>
  );
}

export default WalletConnector;
