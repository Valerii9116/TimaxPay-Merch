import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

import { WagmiProvider, createConfig, http } from 'wagmi';
// **CORRECTION**: Removed solana as it is not an EVM chain and not supported by wagmi/chains.
import { polygon, mainnet, arbitrum, linea } from 'wagmi/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// This configuration sets up wagmi to connect to various EVM chains.
const config = createConfig({
  chains: [polygon, mainnet, arbitrum, linea],
  transports: {
    [polygon.id]: http(),
    [mainnet.id]: http(),
    [arbitrum.id]: http(),
    [linea.id]: http(),
  },
});

const queryClient = new QueryClient();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>
);
