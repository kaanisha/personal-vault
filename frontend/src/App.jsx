import { useState, useEffect } from "react";
import { useAuth } from "./context/AuthContext";
import SignIn from "./components/SignIn";
import Dashboard from "./components/Dashboard";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import { getTransactions } from "./api/transactions";

export default function App() {
  const { user, loading, signOut } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [fetching, setFetching] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [editingTx, setEditingTx] = useState(null);

  useEffect(() => {
    if (!user) return;
    setFetching(true);
    setFetchError("");
    getTransactions(user.id)
      .then(({ data }) => setTransactions(data.transactions || []))
      .catch(() => setFetchError("Could not load transactions. Is the backend running?"))
      .finally(() => setFetching(false));
  }, [user]);

  const handleAdd = (newTx, isEdit = false) => {
    if (isEdit) {
      setTransactions((prev) => prev.map((t) => (t.id === newTx.id ? newTx : t)));
    } else {
      setTransactions((prev) => [newTx, ...prev]);
    }
  };

  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <span className="logo-icon large">◈</span>
        <p>Loading Personal Vault…</p>
      </div>
    );
  }

  if (!user) return <SignIn />;

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-brand">
          <span className="logo-icon">◈</span>
          <span className="header-title">Personal Vault</span>
        </div>
        <div className="header-user">
          <span className="user-email">{user.email}</span>
          <button className="btn-logout" onClick={signOut}>Sign Out</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {fetching && (
          <div className="fetch-banner">
            <span className="spinner" /> Loading your transactions…
          </div>
        )}
        {fetchError && <div className="alert alert-error">{fetchError}</div>}

        <Dashboard transactions={transactions} />

        <div className="content-grid">
          <div className="sidebar">
            <AddTransaction
              userId={user.id}
              onAdd={handleAdd}
              editingTx={editingTx}
              onCancelEdit={() => setEditingTx(null)}
            />
          </div>
          <div className="main-content">
            <TransactionList
              transactions={transactions}
              onDelete={handleDelete}
              onEdit={(tx) => { setEditingTx(tx); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
