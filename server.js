const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

/* =====================
   STATIC FILES
===================== */
app.use(express.static(path.join(__dirname, "public")));

/* =====================
   ROUTING HTML
===================== */
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/products", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "product.html"));
});

app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "about.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "contact.html"));
});

/* =====================
   API SIMULASI CHECKOUT
===================== */
// app.post("/api/checkout", (req, res) => {
//   setTimeout(() => {
//     res.json({
//       success: true,
//       message: "Checkout berhasil (simulasi server)"
//     });
//   }, 1200);
// });

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
app.post("/api/checkout", async (req, res) => {
  const { productId, qty } = req.body;

  // 1. VALIDASI
  if (!productId || qty < 1) {
    return res.status(400).json({ error: "Invalid order" });
  }

  // 2. SIMPAN ORDER (BELUM DIBAYAR)
  const order = {
    id: Date.now(),
    productId,
    qty,
    status: "PENDING"
  };

  // 3. KIRIM KE PAYMENT GATEWAY
  // midtrans.createTransaction(order)

  res.json({
    orderId: order.id,
    paymentUrl: "https://payment-gateway.com/pay/xxx"
  });
});
