import { useState } from "react";
import { deleteTransaction } from "../api/transactions";

export default function TransactionList({ transactions, onDelete, onEdit }) {
  const [deletingId, setDeletingId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const fmt = (n) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  const fmtDate = (iso) =>
    new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    setDeletingId(id);
    try {
      await deleteTransaction(id);
      onDelete(id);
    } catch (err) {
      alert(err.response?.data?.error || "Failed to delete. Try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = transactions.filter((t) => {
    const matchType = filter === "all" || t.type === filter;
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchDate = !dateFilter || t.created_at.startsWith(dateFilter);
    return matchType && matchSearch && matchDate;
  });

  return (
    <div className="card">
      <div className="list-header">
        <h2 className="card-title">Transactions</h2>
        <span className="tx-count">{filtered.length} entries</span>
      </div>

      {/* Filters */}
      <div className="filters">
        <div className="filter-tabs">
          {["all", "income", "expense"].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="filter-inputs">
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <input
            type="month"
            className="date-input"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            title="Filter by month"
          />
          {(search || dateFilter) && (
            <button className="clear-btn" onClick={() => { setSearch(""); setDateFilter(""); }}>✕</button>
          )}
        </div>
      </div>

      {/* Transaction List */}
      {transactions.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">◎</span>
          <p>No transactions yet.</p>
          <p className="empty-sub">Add your first income or expense above.</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">⊘</span>
          <p>No results found.</p>
          <p className="empty-sub">Try adjusting your filters.</p>
        </div>
      ) : (
        <ul className="tx-list">
          {filtered.map((t) => (
            <li key={t.id} className={`tx-item ${t.type}`}>
              <div className="tx-icon">{t.type === "income" ? "↑" : "↓"}</div>
              <div className="tx-info">
                <span className="tx-title">{t.title}</span>
                <span className="tx-date">{fmtDate(t.created_at)}</span>
              </div>
              <span className={`tx-amount ${t.type}`}>
                {t.type === "income" ? "+" : "−"}{fmt(t.amount)}
              </span>
              <div className="tx-actions">
                <button
                  className="action-btn edit-btn"
                  onClick={() => onEdit(t)}
                  title="Edit"
                >
                  ✎
                </button>
                <button
                  className="action-btn delete-btn"
                  onClick={() => handleDelete(t.id)}
                  disabled={deletingId === t.id}
                  title="Delete"
                >
                  {deletingId === t.id ? <span className="spinner small" /> : "✕"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
