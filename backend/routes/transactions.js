const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

// POST /transactions — Add a new transaction
router.post("/", async (req, res) => {
  const { title, amount, type, user_id } = req.body;

  if (!title || !amount || !type || !user_id) {
    return res.status(400).json({ error: "All fields are required: title, amount, type, user_id" });
  }

  if (!["income", "expense"].includes(type)) {
    return res.status(400).json({ error: "Type must be 'income' or 'expense'" });
  }

  if (isNaN(amount) || Number(amount) <= 0) {
    return res.status(400).json({ error: "Amount must be a positive number" });
  }

  const { data, error } = await supabase
    .from("transactions")
    .insert([{ title, amount: Number(amount), type, user_id }])
    .select();

  if (error) {
    console.error("Supabase insert error:", error);
    return res.status(500).json({ error: error.message });
  }

  return res.status(201).json({ message: "Transaction added successfully", transaction: data[0] });
});

// GET /transactions/:user_id — Get all transactions for a user
router.get("/:user_id", async (req, res) => {
  const { user_id } = req.params;

  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user_id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase fetch error:", error);
    return res.status(500).json({ error: error.message });
  }

  return res.status(200).json({ transactions: data });
});

// DELETE /transactions/:id — Delete a transaction
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Supabase delete error:", error);
    return res.status(500).json({ error: error.message });
  }

  return res.status(200).json({ message: "Transaction deleted successfully" });
});

// PUT /transactions/:id — Edit a transaction
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, amount, type } = req.body;

  if (!title || !amount || !type) {
    return res.status(400).json({ error: "All fields required: title, amount, type" });
  }

  if (!["income", "expense"].includes(type)) {
    return res.status(400).json({ error: "Type must be 'income' or 'expense'" });
  }

  const { data, error } = await supabase
    .from("transactions")
    .update({ title, amount: Number(amount), type })
    .eq("id", id)
    .select();

  if (error) {
    console.error("Supabase update error:", error);
    return res.status(500).json({ error: error.message });
  }

  return res.status(200).json({ message: "Transaction updated successfully", transaction: data[0] });
});

module.exports = router;
