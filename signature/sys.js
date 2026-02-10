const express = require("express");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");

const app = express();
const port = 3000;

// ใช้ body-parser เพื่อให้สามารถอ่านข้อมูล JSON ได้
app.use(bodyParser.json());

// คีย์ลับ (Secret Key) สำหรับการเซ็น JWT
const SECRET_KEY = "SECRET-K3Y-2@2P";

// Route สำหรับสร้าง Signature (JWT)
app.post("/create", (req, res) => {
  const { username, email } = req.body;

  // แสดงข้อมูลที่ได้รับจาก client
  console.log("Received request to create JWT:");
  console.log("Username: ", username);
  console.log("Email: ", email);

  if (!username || !email) {
    return res.status(400).json({ message: "กรุณาระบุ username และ email" });
  }

  // สร้าง JWT ด้วยข้อมูลที่ส่งมาจาก client
  const payload = {
    username,
    email,
  };
  console.log("Payload created: ", payload);

  // เซ็นข้อมูลด้วย SECRET_KEY
  const token = jwt.sign(payload, SECRET_KEY, { expiresIn: "1h" });
  console.log("JWT Token generated: ", token);

  // ส่งลายเซ็นกลับไปให้ผู้ใช้
  res.json({ token: token });
});

// Route สำหรับตรวจสอบ Signature
app.post("/verify", (req, res) => {
  const { token } = req.body;
  console.log("Received request to verify JWT:");
  console.log("Token received: ", token);

  if (!token) {
    return res.status(400).json({ message: "กรุณาระบุ signature" });
  }

  // ตรวจสอบลายเซ็น (JWT) ว่าถูกต้องหรือไม่
  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      console.log("Error verifying token: ", err);
      return res.status(400).json({ message: "ลายเซ็นไม่ถูกต้องหรือหมดอายุ" });
    }

    // ถ้าลายเซ็นถูกต้อง ให้ส่งข้อมูล decoded กลับไป
    console.log("Token successfully verified.");
    console.log("Decoded data: ", decoded);
    res.json({ message: "ลายเซ็นถูกต้อง", user: decoded });
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
