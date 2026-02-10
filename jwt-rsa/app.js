const express = require("express");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const fs = require("fs");

const app = express();
const port = 3000;

// ใช้ body-parser เพื่อให้สามารถอ่านข้อมูล JSON ได้
app.use(bodyParser.json());

// อ่านไฟล์ private key และ public key
const privateKey = fs.readFileSync("private.key", "utf8");
const publicKey = fs.readFileSync("public.key", "utf8");

// Route สำหรับสร้าง JWT (Signed with private key)
app.post("/create", (req, res) => {
  const { username, email } = req.body;

  // แสดงข้อมูลที่ได้รับจาก client
  console.log("Received request to create JWT:");
  console.log("Username: ", username);
  console.log("Email: ", email);

  if (!username || !email) {
    return res.status(400).json({ message: "กรุณาระบุ username และ email" });
  }

  // สร้าง Payload
  const payload = {
    username,
    email,
  };
  console.log("Payload created: ", payload);

  // เซ็น JWT ด้วย private key (ใช้ RSA256)
  const token = jwt.sign(payload, privateKey, {
    algorithm: "RS256",
    expiresIn: "1h",
  });
  console.log("JWT Token generated: ", token);

  // ส่ง JWT token กลับไปให้ผู้ใช้
  res.json({ token: token });
});

// Route สำหรับตรวจสอบ JWT (Verifying with public key)
app.post("/verify", (req, res) => {
  const { token } = req.body;
  console.log("Received request to verify JWT:");
  console.log("Token received: ", token);

  if (!token) {
    return res.status(400).json({ message: "กรุณาระบุ token" });
  }

  // ตรวจสอบ JWT ว่าถูกต้องหรือไม่
  jwt.verify(token, publicKey, (err, decoded) => {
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
