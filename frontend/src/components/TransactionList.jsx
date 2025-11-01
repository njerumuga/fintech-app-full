export default function TransactionList({ transactions }) {
    return (
        <div className="mt-4 border p-4 rounded">
            <h3 className="font-bold mb-2">Transactions</h3>
            <ul>
                {transactions.map((t) => (
                    <li key={t.id} className="border-b py-2 flex justify-between">
                        <span>{t.type} — {t.category}</span>
                        <span>${t.amount}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
