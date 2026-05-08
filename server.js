const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// লাইসেন্স চেক
app.post('/api/license/check', (req, res) => {
    res.json({ valid: true, message: "License valid" });
});

// প্রসেসিং এন্ডপয়েন্ট
app.post('/api/process', (req, res) => {
    console.log("📥 Request:", req.body);
    res.json({ success: true, message: "Processing started" });
});

// হেলথ চেক
app.get('/', (req, res) => {
    res.json({ status: "Server is running" });
});

app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});