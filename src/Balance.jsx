const Balance = ({ transactions }) => {
  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((a, b) => a + Number(b.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((a, b) => a + Number(b.amount), 0);

  return (
    <div className="balance">
      <h2>Balance: ₹{income - expense}</h2>
      <p>Total Income: ₹{income}</p>
      <p>Total Expense: ₹{expense}</p>
    </div>
  );
};

export default Balance;