const TransactionList = ({ transactions, deleteTransaction }) => {
  return (
    <div className="list">
      {transactions.map((t) => (
        <div className="row" key={t.id}>
          <span>{t.type}</span>
          <span>₹{t.amount}</span>
          <span>{t.description}</span>
          <span>{t.category}</span>
          <span>{t.date}</span>
          <button onClick={() => deleteTransaction(t.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;     