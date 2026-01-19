import React, { useState } from "react";

const TransactionForm = ({ addTransaction }) => {
  const [form, setForm] = useState({
    amount: "",
    description: "",
    category: "",
    type: "",
    date: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.amount ||
         !form.description || 
         !form.category || 
         !form.type || 
         !form.date){
      alert("All fields are required");
      return;
    }

    addTransaction({
      ...form,
      id: Date.now()
    });

    setForm({ amount: "", description: "", category: "", type: "", date: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      <input
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <select
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option value="">Category</option>
        <option value="Food">Food</option>
        <option value="Rent">Rent</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Salary">Salary</option>
      </select>

      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="">Transaction Type</option>
        <option value="Income">Income</option>
        <option value="Expense">Expense</option>
      </select>

      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <button>Add Transaction</button>
    </form>
  );
};

export default TransactionForm;