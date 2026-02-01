require("dotenv").config();
const express = require("express");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const { publisher } = require("../shared");

const app = express();
app.use(express.json());

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    console.error("RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET not set in .env");
}

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});
0
app.post("/create", async (req, res) => {
    try {
        const { amount, currency = "INR", receipt } = req.body;

        if (!amount || amount <= 0) {
            return res.json({ error: "Invalid amount" });
        }

        const order = await razorpay.orders.create({
            amount: amount * 100,
            currency,
            receipt: receipt || "receipt_" + Date.now(),
        });

        res.json({ order });
    } catch (err) {
        console.error("Payment /create error:", err);
        res.json({ error: "Payment service error" });
    }
});

app.post("/verify", async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            appOrderId,
            userId,
        } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.json({ success: false, msg: "Missing payment fields" });
        }

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest("hex");

        const isValid = expectedSignature === razorpay_signature;

        if (!isValid) {
            return res.json({ success: false });
        }

        // Publish payment success event to Redis
        try {
            await publisher.publish(
                "order_updates",
                JSON.stringify({
                    type: "PAYMENT_SUCCESS",
                    razorpayOrderId: razorpay_order_id,
                    razorpayPaymentId: razorpay_payment_id,
                    appOrderId: appOrderId || null,
                    userId: userId || null,
                })
            );
        } catch (pubErr) {
            console.error("Redis publish error in payment service:", pubErr);
        }

        res.json({ success: true });
    } catch (err) {
        console.error("Payment /verify error:", err);
        res.json({ success: false });
    }
});

const PORT = 6002;
app.listen(PORT, () =>
    console.log(`Payment Service running on http://localhost:${PORT}`)
);
