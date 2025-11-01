import { useCurrentAccount } from "@mysten/dapp-kit";

export default function WalletInfo() {
    const account = useCurrentAccount();

    if (!account) return <p>No wallet connected</p>;

    return (
        <div>
            <p><strong>Wallet Address:</strong> {account.address}</p>
        </div>
    );
}
