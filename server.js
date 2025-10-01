const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
	res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/api/auth", async (req, res) => {
	try {
		const response = await fetch(
			"https://democpay.payple.kr/php/auth.php",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Referer: "http://localhost:3000",
				},
				body: JSON.stringify(req.body),
			}
		);
		const result = await response.json();
		console.log("🔹 [AUTH RESULT]", result); // 콘솔 출력
		res.json(result);
	} catch (err) {
		console.error("❌ [AUTH ERROR]", err);
		res.status(500).json({ error: "Auth request failed" });
	}
});

app.post("/api/pay", async (req, res) => {
	try {
		const response = await fetch(
			"https://democpay.payple.kr/php/SimplePayCardAct.php?ACT_=PAYM",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Referer: "http://localhost:3000",
				},
				body: JSON.stringify(req.body),
			}
		);
		const result = await response.json();
		console.log("🔹 [PAY RESULT]", result); // 콘솔 출력
		res.json(result);
	} catch (err) {
		console.error("❌ [PAY ERROR]", err);
		res.status(500).json({ error: "Payment request failed" });
	}
});

app.listen(3000, () => {
	console.log("✅ Server running at http://localhost:3000");
});
