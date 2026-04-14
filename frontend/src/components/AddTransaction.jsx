import { useState } from "react";
import { addTransaction, updateTransaction } from "../api/transactions";

export default function AddTransaction({ userId, onAdd, editingTx, onCancelEdit }) {
  const isEditing = !!editingTx;
  const [title, setTitle] = useState(editingTx?.title || "");
  const [amount, setAmount] = useState(editingTx?.amount || "");
  const [type, setType] = useState(editingTx?.type || "expense");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Keep form in sync when editingTx changes
  useState(() => {
    if (editingTx) {
      setTitle(editingTx.title);
      setAmount(editingTx.amount);
      setType(editingTx.type);
    }
  }, [editingTx]);

  const resetForm = () => {
    setTitle("");
    setAmount("");
    setType("expense");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) return setError("Please enter a title.");
    if (!amount || isNaN(amount) || Number(amount) <= 0)
      return setError("Please enter a valid positive amount.");

    setLoading(true);
    try {
      if (isEditing) {
        const { data } = await updateTransaction(editingTx.id, { title: title.trim(), amount: Number(amount), type });
        onAdd(data.transaction, true);
        onCancelEdit();
      } else {
        const { data } = await addTransaction({ title: title.trim(), amount: Number(amount), type, user_id: userId });
        onAdd(data.transaction);
      }
      resetForm();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save transaction. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">
        {isEditing ? "✏️ Edit Transaction" : "＋ New Transaction"}
      </h2>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit} className="tx-form">
        <div className="form-group">
          <label htmlFor="tx-title">Title</label>
          <input
            id="tx-title"
            type="text"
            placeholder="e.g. Salary, Rent, Groceries…"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="tx-amount">Amount (₹)</label>
            <input
              id="tx-amount"
              type="number"
              placeholder="0"
              min="1"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Type</label>
            <div className="type-toggle">
              <button
                type="button"
                className={`type-btn ${type === "income" ? "active-income" : ""}`}
                onClick={() => setType("income")}
              >
                ↑ Income
              </button>
              <button
                type="button"
                className={`type-btn ${type === "expense" ? "active-expense" : ""}`}
                onClick={() => setType("expense")}
              >
                ↓ Expense
              </button>
            </div>
          </div>
        </div>

        <div className="form-actions">
          {isEditing && (
            <button type="button" className="btn-secondary" onClick={() => { onCancelEdit(); resetForm(); }}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? <span className="spinner" /> : isEditing ? "Update" : "Add Transaction"}
          </button>
        </div>
      </form>
    </div>
  );
}
