import { useState, useEffect } from "react";
import api from "../api";
import TransactionForm from "../components/ TransactionForm.jsx";
import TransactionList from "../components/TransactionList.jsx";

export default function Transactions() {
    const [transactions, setTransactions] = useState([]);

    const load = async () => {
        const res = await api.get("/transactions");
        setTransactions(res.data);
    };

    useEffect(() => {
        load();
    }, []);

    return (
        <div className="container">
            <h2>Transactions</h2>
            <TransactionForm onAdded={load} />
            <TransactionList transactions={transactions} />
        </div>
    );
}
