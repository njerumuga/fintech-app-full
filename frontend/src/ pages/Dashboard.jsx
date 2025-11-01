import WalletConnect from "../components/WalletConnect";
import WalletInfo from "../components/WalletInfo";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div className="container">
            <h2>Dashboard</h2>
            <WalletConnect />
            <WalletInfo />
            <br />
            <Link to="/transactions">Go to Transactions</Link>
            <br /><br />
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}
