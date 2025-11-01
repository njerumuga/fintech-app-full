import { useState } from "react";
import axios from "axios";

export default function TransactionForm({ onAdded }) {
    const [type, setType] = useState("income");
    const [category, setCategory] = useState("");
    const [amount, setAmount] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post("http://localhost:8080/api/transactions", {
                type,
                category,
                amount,
            });

            onAdded(); // refresh list
            setCategory("");
            setAmount("");
        } catch (err) {
            alert("Failed to add transaction");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 border rounded mt-4">
            <select value={type} onChange={(e) => setType(e.target.value)} className="border p-2 mb-2">
                <option value="income">Income</option>
                <option value="expense">Expense</option>
            </select>

            <input
                className="border p-2 ml-2 mb-2"
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
            />

            <input
                className="border p-2 ml-2 mb-2"
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
            />

            <button className="bg-blue-600 text-white px-4 py-2 rounded ml-2">
                Add
            </button>
        </form>
    );
}
