import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles.css";
import App from "./App.jsx";

// Mysten Dapp Kit
import { WalletProvider, SuiClientProvider, createNetworkConfig } from "@mysten/dapp-kit";

// React Query
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Auth
import { AuthProvider } from "./context/AuthContext";

// Wallet UI styles
import "@mysten/dapp-kit/dist/index.css";

// React Query client
const queryClient = new QueryClient();

// Sui network config
const { networkConfig } = createNetworkConfig({
    devnet: { url: "https://fullnode.devnet.sui.io:443" },
    mainnet: { url: "https://fullnode.mainnet.sui.io:443" },
});

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <SuiClientProvider networks={networkConfig} defaultNetwork="devnet">
                <WalletProvider autoConnect>
                    <AuthProvider>
                        <App />
                    </AuthProvider>
                </WalletProvider>
            </SuiClientProvider>
        </QueryClientProvider>
    </StrictMode>
);
